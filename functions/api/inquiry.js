const MAX_BYTES = 12 * 1024 * 1024;

async function readUpload(request) {
  const size = Number(request.headers.get("content-length"));
  if (size > MAX_BYTES || !request.body) return null;
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new Blob(chunks);
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  if (request.headers.get("origin") !== url.origin) {
    return new Response(null, { status: 403 });
  }
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.startsWith("multipart/form-data;")) {
    return Response.json({ ok: false, message: "قالب درخواست معتبر نیست." }, { status: 415 });
  }
  if (!env.CMS_URL || !env.INQUIRY_PROXY_SECRET) {
    return Response.json({ ok: false, message: "ثبت آنلاین در دسترس نیست. لطفاً تماس بگیرید." }, { status: 503 });
  }
  try {
    const body = await readUpload(request);
    if (!body?.size) {
      return Response.json({ ok: false, message: "حجم درخواست معتبر نیست." }, { status: 413 });
    }
    return await fetch(new URL("/api/inquiry", env.CMS_URL), {
      method: "POST",
      body,
      headers: {
        "Content-Type": contentType,
        "X-Inquiry-Proxy-Secret": env.INQUIRY_PROXY_SECRET,
        "X-Inquiry-Client-IP": request.headers.get("cf-connecting-ip") ?? "unknown",
      },
      redirect: "error",
    });
  } catch {
    return Response.json({ ok: false, message: "ارتباط برقرار نشد. لطفاً دوباره تلاش کنید یا تماس بگیرید." }, { status: 502 });
  }
}
