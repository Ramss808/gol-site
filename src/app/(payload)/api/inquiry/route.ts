import { submitInquiry } from "@/lib/submit-inquiry";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const maxBytes = 12 * 1024 * 1024;
  if (Number(request.headers.get("content-length")) > maxBytes) {
    return Response.json({ ok: false, message: "حجم درخواست بیش از حد مجاز است." }, { status: 413 });
  }
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) {
    return Response.json({ ok: false, message: "قالب درخواست معتبر نیست." }, { status: 415 });
  }
  const proxySecret = process.env.INQUIRY_PROXY_SECRET;
  const isProduction = process.env.NODE_ENV === "production";
  if (isProduction && (!proxySecret || request.headers.get("x-inquiry-proxy-secret") !== proxySecret)) {
    return new Response(null, { status: 403 });
  }
  const form = await request.formData().catch(() => null);
  if (!form) return Response.json({ ok: false, message: "فرم معتبر نیست." }, { status: 400 });
  const result = await submitInquiry(form, request.headers.get("x-inquiry-client-ip") ?? "local");
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
