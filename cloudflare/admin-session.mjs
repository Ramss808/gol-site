const cookieName = "__Host-gol_session";
const lifetime = 8 * 60 * 60;
const encoder = new TextEncoder();
const encode = (buffer) => btoa(String.fromCharCode(...new Uint8Array(buffer))).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
const decode = (value) => Uint8Array.from(atob(value.replaceAll("-", "+").replaceAll("_", "/")), (char) => char.charCodeAt(0));
const now = () => Math.floor(Date.now() / 1000);
const attrs = "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=";
const clearCookie = cookieName + "=" + attrs + "0";
const validPassword = (value) => typeof value === "string" && value.length >= 12 && value.length <= 200;
const recoveryAddress = "gitisanatbozorgmehr@gmail.com";

function reply(body, status = 200, cookie) {
  const headers = { "Cache-Control": "no-store" };
  if (cookie) headers["Set-Cookie"] = cookie;
  return Response.json(body, { status, headers });
}

function key(secret) {
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

async function hashPassword(env, password, salt) {
  const bytes = await crypto.subtle.sign("HMAC", await key(env.ADMIN_TOKEN), encoder.encode("password:" + salt + ":" + password));
  return salt + "." + encode(bytes);
}

async function auth(env) {
  return env.DB.prepare("SELECT password_hash FROM admin_auth WHERE id=1").first();
}

async function passwordMatches(env, config, candidate) {
  if (!validPassword(candidate)) return false;
  const stored = config?.password_hash;
  const expected = stored ?? await hashPassword(env, env.ADMIN_PASSWORD, "initial");
  const actual = await hashPassword(env, candidate, expected.split(".")[0]);
  let difference = 0;
  for (let i = 0; i < expected.length; i++) difference |= expected.charCodeAt(i) ^ actual.charCodeAt(i);
  return difference === 0;
}

async function signingKey(env, config) {
  return key(env.ADMIN_TOKEN + "\nsession\n" + (config?.password_hash ?? env.ADMIN_PASSWORD));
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
  return crypto.subtle.verify("HMAC", await signingKey(env, await auth(env)), decode(signature), encoder.encode(expires + "." + nonce));
}

async function attemptAllowed(request, env, action, stamp) {
  const ip = action + ":" + (request.headers.get("cf-connecting-ip") ?? "unknown");
  const limit = await env.DB.prepare(`INSERT INTO limits VALUES (?, ?, 1)
    ON CONFLICT(ip) DO UPDATE SET hits=CASE WHEN since < ? THEN 1 ELSE hits+1 END,
    since=CASE WHEN since < ? THEN excluded.since ELSE since END RETURNING hits`)
    .bind(ip, stamp, stamp - 900, stamp - 900).first();
  return limit.hits <= 12;
}

async function resetDigest(value) {
  return encode(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

async function requestReset(request, env, sendRecovery, stamp) {
  if (!env.RECOVERY_MAIL || !env.RECOVERY_FROM) return reply({ error: "ایمیل بازیابی هنوز فعال نشده است." }, 503);
  const token = encode(crypto.getRandomValues(new Uint8Array(32)));
  const digest = await resetDigest(token);
  const saved = await env.DB.prepare(`UPDATE admin_auth SET reset_digest=?, reset_expires=?, reset_sent=?
    WHERE id=1 AND reset_sent<=? RETURNING id`).bind(digest, stamp + 900, stamp, stamp - 90).first();
  if (!saved) return reply({ error: "برای درخواست دوباره، کمی صبر کنید." }, 429);
  const link = new URL(request.url);
  link.pathname = "/";
  link.search = "";
  link.hash = "reset=" + token;
  try {
    await sendRecovery(env, recoveryAddress, link.href);
  } catch (error) {
    const providerCode = String(error?.code ?? error?.message).match(/\bE_[A-Z_]+\b/)?.[0];
    console.warn("Recovery email rejected", providerCode ?? "unknown provider code");
    await env.DB.prepare("UPDATE admin_auth SET reset_digest=NULL,reset_expires=0 WHERE id=1 AND reset_digest=?").bind(digest).run();
    return reply({ error: "ارسال ایمیل انجام نشد. کمی بعد دوباره امتحان کنید." }, 503);
  }
  return reply({ ok: true });
}

export async function adminSession(request, env, action, sendRecovery) {
  if (request.method === "GET" && action === "session") {
    return reply({ authenticated: await hasAdminSession(request, env) });
  }
  if (request.method !== "POST" || !sameOrigin(request)) return reply({ error: "درخواست معتبر نیست." }, 403);
  if (action === "logout") return reply({ ok: true }, 200, clearCookie);
  if (!env.ADMIN_TOKEN || !env.ADMIN_PASSWORD) return reply({ error: "رمز پنل هنوز تنظیم نشده است." }, 503);
  if (Number(request.headers.get("content-length")) > 2048) return reply({ error: "درخواست معتبر نیست." }, 413);
  const stamp = now();
  if (!(await attemptAllowed(request, env, action, stamp))) return reply({ error: "تعداد تلاش‌ها زیاد است. چند دقیقهٔ دیگر امتحان کنید." }, 429);
  if (action === "forgot") return requestReset(request, env, sendRecovery, stamp);

  const credentials = await request.json().catch(() => null);
  const config = await auth(env);
  if (action === "reset" || action === "change") {
    if (!validPassword(credentials?.newPassword)) return reply({ error: "رمز جدید باید دست‌کم ۱۲ نویسه داشته باشد." }, 400);
    const fresh = await hashPassword(env, credentials.newPassword, crypto.randomUUID());
    let saved;
    if (action === "reset") {
      if (typeof credentials.token !== "string" || !/^[\w-]{43}$/.test(credentials.token)) return reply({ error: "لینک بازیابی معتبر نیست." }, 400);
      saved = await env.DB.prepare(`UPDATE admin_auth SET password_hash=?,reset_digest=NULL,reset_expires=0
        WHERE id=1 AND reset_digest=? AND reset_expires>? RETURNING id`).bind(fresh, await resetDigest(credentials.token), stamp).first();
    } else {
      if (!(await hasAdminSession(request, env))) return reply({ error: "برای تغییر رمز وارد پنل شوید." }, 401);
      if (!(await passwordMatches(env, config, credentials.password))) return reply({ error: "رمز فعلی درست نیست." }, 400);
      saved = await env.DB.prepare(`UPDATE admin_auth SET password_hash=?,reset_digest=NULL,reset_expires=0
        WHERE id=1 AND password_hash IS ? RETURNING id`).bind(fresh, config?.password_hash ?? null).first();
    }
    if (!saved) return reply({ error: "درخواست منقضی شده است. دوباره اقدام کنید." }, 400);
    return reply({ ok: true }, 200, clearCookie);
  }
  if (action !== "login") return reply({ error: "درخواست معتبر نیست." }, 404);
  if (!(await passwordMatches(env, config, credentials?.password))) return reply({ error: "رمز ورود درست نیست." }, 401);
  const payload = (stamp + lifetime) + "." + crypto.randomUUID();
  const signature = encode(await crypto.subtle.sign("HMAC", await signingKey(env, config), encoder.encode(payload)));
  return reply({ ok: true }, 200, cookieName + "=" + payload + "." + signature + attrs + lifetime);
}
