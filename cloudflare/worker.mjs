import { sendRecovery } from "./recovery-email.mjs";
import { adminSession, hasAdminSession, sameOrigin } from "./admin-session.mjs";

const kinds = new Set(["parts", "machines", "clients"]);
const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const extensions = new Set(["pdf", "jpg", "jpeg", "png", "zip", "dwg", "dxf", "step", "stp"]);
const maxFile = 10 * 1024 * 1024;
const json = (value, status = 200) => Response.json(value, { status, headers: { "Cache-Control": "no-store" } });
const field = (value, length) => typeof value === "string" ? value.trim().slice(0, length) : "";
const uuid = /^[0-9a-f-]{36}$/;
const photoPath = /^\/api\/media\/file\/[0-9a-f-]{36}$/;
const clampNumber = (value) => Number.isInteger(value) && value >= 0 && value <= 100000 ? value : null;

function record(kind, value) {
  const name = field(value.name, 150);
  const summary = field(value.summary, 1000);
  if (!name || (kind !== "clients" && !summary)) throw new Error("نام و توضیح کوتاه را وارد کنید.");
  const media = value.image ?? value.logo;
  const image = typeof media?.url === "string" && photoPath.test(media.url)
    ? { url: media.url, alt: field(media.alt, 150) || name }
    : null;
  if (kind === "clients") return { name, logo: image, showOnHome: value.showOnHome !== false, order: clampNumber(value.order) ?? 100 };
  if (kind === "machines") return { name, summary, count: clampNumber(value.count), image };
  const slug = field(value.slug, 100);
  if (!/^[a-z0-9][a-z0-9_-]*$/i.test(slug)) throw new Error("نشانی قطعه باید از حروف انگلیسی، عدد، خط تیره یا زیرخط تشکیل شود.");
  const specs = Array.isArray(value.specs) ? value.specs.slice(0, 60).map((spec) => ({
    label: field(spec?.label, 120), value: field(spec?.value, 500),
  })).filter((spec) => spec.label && spec.value) : [];
  return { name, summary, slug, category: field(value.category, 100), description: field(value.description, 12000), image, specs, updatedAt: new Date().toISOString() };
}

async function listCatalog(db, kind) {
  const order = kind === "parts" ? "created_at DESC, id" : "created_at, id";
  const { results } = await db.prepare("SELECT id, data FROM catalog WHERE kind = ? ORDER BY " + order).bind(kind).all();
  const docs = results.map(({ id, data }) => ({ ...JSON.parse(data), id }));
  return kind === "clients" ? docs.sort((a, b) => a.order - b.order) : docs;
}

async function publish(env) {
  if (!env.CATALOG_DISPATCH_TOKEN || !env.CATALOG_REPOSITORY) return false;
  const response = await fetch(`https://api.github.com/repos/${env.CATALOG_REPOSITORY}/dispatches`, {
    method: "POST",
    headers: { Authorization: "Bearer " + env.CATALOG_DISPATCH_TOKEN, "User-Agent": "gol-admin", "Content-Type": "application/json" },
    body: JSON.stringify({ event_type: "catalog-updated" }),
    signal: AbortSignal.timeout(5000),
  }).catch(() => null);
  return response?.ok ?? false;
}

async function serveFile(env, key, isPrivate) {
  const { value, metadata } = await env.FILES.getWithMetadata(key, { type: "stream", cacheTtl: 30 });
  if (!value) return new Response(null, { status: 404 });
  const headers = { "X-Content-Type-Options": "nosniff", "Content-Type": isPrivate ? "application/octet-stream" : metadata.type };
  headers["Cache-Control"] = isPrivate ? "private, no-store" : "public, max-age=31536000, immutable";
  if (isPrivate) headers["Content-Disposition"] = "attachment";
  return new Response(value, { headers });
}

async function submit(request, env) {
  const size = Number(request.headers.get("content-length"));
  if (size > maxFile + 1024 * 1024) return json({ ok: false, message: "حجم درخواست بیش از حد مجاز است." }, 413);
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) return json({ ok: false, message: "فرم معتبر نیست." }, 415);
  const form = await request.formData().catch(() => null);
  if (!form) return json({ ok: false, message: "فرم معتبر نیست." }, 400);
  if (form.get("website")) return json({ ok: true, message: "درخواست شما ثبت شد." });
  const data = Object.fromEntries(Object.entries({ name: 100, company: 150, phone: 30, email: 150, partName: 150, message: 3000 })
    .map(([key, size]) => [key, field(form.get(key), size)]));
  data.phone = data.phone.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776)).replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
  const errors = {};
  if (data.name.length < 3) errors.name = "نام و نام خانوادگی را وارد کنید.";
  if (data.phone.replace(/\D/g, "").length < 8) errors.phone = "شمارهٔ تماس معتبر وارد کنید.";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "ایمیل معتبر وارد کنید.";
  if (data.message.length < 10) errors.message = "شرح درخواست را کامل‌تر بنویسید.";
  const uploaded = form.get("drawing");
  const file = uploaded instanceof File && uploaded.size ? uploaded : null;
  if (file && (file.size > maxFile || !extensions.has(file.name.split(".").at(-1).toLowerCase()))) errors.drawing = "نوع فایل یا حجم آن مجاز نیست. حداکثر حجم ۱۰ مگابایت است.";
  if (Object.keys(errors).length) return json({ ok: false, message: "موارد مشخص‌شده را اصلاح کنید.", errors }, 400);

  const now = Math.floor(Date.now() / 1000);
  const ip = request.headers.get("x-inquiry-client-ip") || "unknown";
  const allowance = await env.DB.prepare(`INSERT INTO limits VALUES (?, ?, 1)
    ON CONFLICT(ip) DO UPDATE SET hits=CASE WHEN since < ? THEN 1 ELSE hits+1 END,
    since=CASE WHEN since < ? THEN excluded.since ELSE since END RETURNING hits`)
    .bind(ip, now, now - 3600, now - 3600).first();
  if (allowance.hits > 5) return json({ ok: false, message: "بعداً دوباره تلاش کنید یا تماس بگیرید." }, 429);
  const id = crypto.randomUUID();
  const key = file ? "inquiry:" + id : null;
  if (key) await env.FILES.put(key, await file.arrayBuffer(), { metadata: { type: "application/octet-stream" } });
  try {
    await env.DB.prepare("INSERT INTO inquiries (id,data,file) VALUES (?,?,?)").bind(id, JSON.stringify(data), file ? field(file.name, 200) : null).run();
  } catch (error) {
    if (key) await env.FILES.delete(key).catch(console.error);
    throw error;
  }
  return json({ ok: true, message: "درخواست شما در پنل واحد فروش ثبت شد." });
}

async function manage(request, env, action, kind, id) {
  const method = request.method;
  if (action === "catalog" && kinds.has(kind)) {
    if (method === "GET") return json(await listCatalog(env.DB, kind));
    if (method === "POST" && (!id || uuid.test(id))) {
      const data = record(kind, await request.json());
      const key = id || crypto.randomUUID();
      await env.DB.prepare(`INSERT INTO catalog(id,kind,slug,data) VALUES (?,?,?,?)
        ON CONFLICT(id) DO UPDATE SET slug=excluded.slug,data=excluded.data WHERE catalog.kind=excluded.kind`)
        .bind(key, kind, data.slug ?? null, JSON.stringify(data)).run();
      return json({ id: key, published: request.headers.get("x-catalog-import") === "1" ? false : await publish(env) });
    }
    if (method === "DELETE" && uuid.test(id || "")) {
      await env.DB.prepare("DELETE FROM catalog WHERE id=? AND kind=?").bind(id, kind).run();
      return json({ ok: true, published: await publish(env) });
      return json({ ok: true });
    }
  }
  if (action === "image" && method === "POST") {
    const type = request.headers.get("content-type");
    const size = Number(request.headers.get("content-length"));
    if (!imageTypes.has(type) || size > 2 * 1024 * 1024) return json({ error: "عکس با فرمت معمول و حجم حداکثر ۲ مگابایت وارد کنید." }, 400);
    const bytes = await request.arrayBuffer();
    if (!bytes.byteLength || bytes.byteLength > 2 * 1024 * 1024) return json({ error: "حجم عکس مجاز نیست." }, 400);
    const id = crypto.randomUUID();
    await env.FILES.put("image:" + id, bytes, { metadata: { type } });
    return json({ url: "/api/media/file/" + id });
  }
  if (action === "publish" && method === "POST") {
    return await publish(env) ? json({ ok: true }) : json({ error: "گیت‌هاب انتشار را نپذیرفت. تنظیمات انتشار را بررسی کنید." }, 503);
  }
  if (action === "inquiries") {
    if (method === "GET" && !kind) {
      const url = new URL(request.url);
      const page = Math.max(0, Math.min(1000, Number.parseInt(url.searchParams.get("page"), 10) || 0));
      const { results } = await env.DB.prepare("SELECT * FROM inquiries ORDER BY created_at DESC,id LIMIT 51 OFFSET ?").bind(page * 50).all();
      return json({ entries: results.slice(0, 50).map((row) => ({ ...JSON.parse(row.data), id: row.id, file: row.file, status: row.status, createdAt: row.created_at })), more: results.length > 50 });
    }
    if (uuid.test(kind || "") && method === "GET" && id === "file") return serveFile(env, "inquiry:" + kind, true);
    if (uuid.test(kind || "") && method === "POST") {
      const { status } = await request.json();
      if (!["new", "review", "done"].includes(status)) return json({ error: "وضعیت معتبر نیست." }, 400);
      await env.DB.prepare("UPDATE inquiries SET status=? WHERE id=?").bind(status, kind).run();
      return json({ ok: true });
    }
  }
  return new Response(null, { status: 404 });
}

const worker = {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    try {
      if (["/api/admin/session", "/api/admin/login", "/api/admin/logout", "/api/admin/forgot", "/api/admin/reset", "/api/admin/change"].includes(pathname)) {
        return await adminSession(request, env, pathname.split("/").at(-1), sendRecovery);
      }
      if (pathname.startsWith("/api/manage/")) {
        const tool = env.ADMIN_TOKEN && request.headers.get("authorization") === "Bearer " + env.ADMIN_TOKEN;
        if (!tool && !(await hasAdminSession(request, env))) return json({ error: "برای ادامه دوباره وارد پنل شوید." }, 401);
        if (!tool && request.method !== "GET" && !sameOrigin(request)) return json({ error: "درخواست معتبر نیست." }, 403);
        const [, , , action, kind, id] = pathname.split("/");
        return await manage(request, env, action, kind, id);
      }
      if (pathname === "/api/inquiry" && request.method === "POST") {
        if (!env.INQUIRY_PROXY_SECRET || request.headers.get("x-inquiry-proxy-secret") !== env.INQUIRY_PROXY_SECRET) return json({ ok: false, message: "ثبت آنلاین در دسترس نیست." }, 403);
        return await submit(request, env);
      }
      if (request.method === "GET" && photoPath.test(pathname)) return serveFile(env, "image:" + pathname.split("/").at(-1), false);
      const kind = pathname.split("/")[2];
      if (request.method === "GET" && pathname === "/api/" + kind && kinds.has(kind)) {
        return json({ docs: await listCatalog(env.DB, kind), hasNextPage: false });
      }
      if (pathname.startsWith("/api/")) return new Response(null, { status: 404 });
      const response = await env.ASSETS.fetch(request);
      const headers = new Headers(response.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      headers.set("Content-Security-Policy", "default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
      return new Response(response.body, { status: response.status, headers });
    } catch (error) {
      if (pathname.startsWith("/api/manage/") && error instanceof Error && /[\u0600-\u06ff]/.test(error.message)) return json({ error: error.message }, 400);
      if (String(error).includes("UNIQUE constraint failed")) return json({ error: "این نشانی قبلاً برای قطعه‌ای ثبت شده است." }, 409);
      console.error("Gol operation failed", pathname);
      return json({ ok: false, message: "انجام درخواست ممکن نشد. دوباره تلاش کنید." }, 503);
    }
  },
};

export default worker;
