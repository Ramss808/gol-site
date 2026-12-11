const cookieName = "__Host-gol_session";
const lifetime = 8 * 60 * 60;
const encoder = new TextEncoder();
const encode = (buffer) => btoa(String.fromCharCode(...new Uint8Array(buffer))).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
const decode = (value) => Uint8Array.from(atob(value.replaceAll("-", "+").replaceAll("_", "/")), (char) => char.charCodeAt(0));
const now = () => Math.floor(Date.now() / 1000);
const attrs = "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=";

function reply(body, status = 200, cookie) {
  const headers = { "Cache-Control": "no-store" };
  if (cookie) headers["Set-Cookie"] = cookie;
  return Response.json(body, { status, headers });
}

function key(env) {
  return crypto.subtle.importKey("raw", encoder.encode(env.ADMIN_TOKEN + "\n" + env.ADMIN_PASSWORD), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export function sameOrigin(request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}

export async function hasAdminSession(request, env) {
  if (!env.ADMIN_TOKEN || !env.ADMIN_PASSWORD) return false;
  const cookie = (request.headers.get("cookie") ?? "").split(/;\s*/).find((part) => part.startsWith(cookieName + "="));
  const value = cookie?.slice(cookieName.length + 1);
  if (!value || !/^\d{10}\.[0-9a-f-]{36}\.[\w-]{43}$/.test(value)) return false;
  const [expires, nonce, signature] = value.split(".");
  if (Number(expires) <= now()) return false;
  return crypto.subtle.verify("HMAC", await key(env), decode(signature), encoder.encode(expires + "." + nonce));
}

export async function adminSession(request, env, action) {
  if (request.method === "GET" && action === "session") {
    return reply({ authenticated: await hasAdminSession(request, env) });
  }
  if (request.method !== "POST" || !sameOrigin(request)) return reply({ error: "درخواست معتبر نیست." }, 403);
  if (action === "logout") return reply({ ok: true }, 200, cookieName + "=" + attrs + "0");
  if (action !== "login") return reply({ error: "درخواست معتبر نیست." }, 404);
  if (!env.ADMIN_TOKEN || !env.ADMIN_PASSWORD) return reply({ error: "رمز پنل هنوز تنظیم نشده است." }, 503);
  if (Number(request.headers.get("content-length")) > 2048) return reply({ error: "درخواست معتبر نیست." }, 413);
  const credentials = await request.json().catch(() => null);
  const password = credentials?.password;
  if (typeof password !== "string" || !password || password.length > 200) return reply({ error: "رمز ورود را وارد کنید." }, 400);

  const stamp = now();
  const ip = "login:" + (request.headers.get("cf-connecting-ip") ?? "unknown");
  const limit = await env.DB.prepare(`INSERT INTO limits VALUES (?, ?, 1)
    ON CONFLICT(ip) DO UPDATE SET hits=CASE WHEN since < ? THEN 1 ELSE hits+1 END,
    since=CASE WHEN since < ? THEN excluded.since ELSE since END RETURNING hits`)
    .bind(ip, stamp, stamp - 900, stamp - 900).first();
  if (limit.hits > 12) return reply({ error: "تعداد تلاش‌ها زیاد است. چند دقیقهٔ دیگر امتحان کنید." }, 429);

  const [expected, actual] = await Promise.all([env.ADMIN_PASSWORD, password].map((item) => crypto.subtle.digest("SHA-256", encoder.encode(item))));
  const left = new Uint8Array(expected);
  const right = new Uint8Array(actual);
  let difference = 0;
  for (let i = 0; i < left.length; i++) difference |= left[i] ^ right[i];
  if (difference) return reply({ error: "رمز ورود درست نیست." }, 401);
  const payload = (stamp + lifetime) + "." + crypto.randomUUID();
  const signature = encode(await crypto.subtle.sign("HMAC", await key(env), encoder.encode(payload)));
  return reply({ ok: true }, 200, cookieName + "=" + payload + "." + signature + attrs + lifetime);
}
