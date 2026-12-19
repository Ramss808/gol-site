import { SITE_URL } from "@/lib/site";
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
  if (process.env.NODE_ENV === "production" && request.headers.get("origin") !== new URL(SITE_URL).origin) {
    return new Response(null, { status: 403 });
  }
  const form = await request.formData().catch(() => null);
  if (!form) return Response.json({ ok: false, message: "فرم معتبر نیست." }, { status: 400 });
  const result = await submitInquiry(form, request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "local");
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
