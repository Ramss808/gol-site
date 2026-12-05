"use server";

import { headers } from "next/headers";
import { getPayloadClient } from "@/lib/payload";

export type FieldName = "name" | "phone" | "email" | "message" | "drawing";

export type FormState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<FieldName, string>>;
};

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [
  "pdf",
  "jpg",
  "jpeg",
  "png",
  "zip",
  "dwg",
  "dxf",
  "step",
  "stp",
];

// محدودیت ساده: حداکثر ۵ درخواست در ساعت برای هر نشانی
const WINDOW_MS = 60 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function toLatinDigits(text: string) {
  return text
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

function field(formData: FormData, name: string, max: number) {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

export async function submitInquiry(formData: FormData): Promise<FormState> {
  // کادر مخفی برای شناسایی ربات‌ها
  if (String(formData.get("website") ?? "") !== "") {
    return { ok: true, message: "درخواست شما ارسال شد." };
  }

  const forwarded = (await headers()).get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0].trim() || "unknown";
  if (isLimited(ip)) {
    return {
      ok: false,
      message:
        "تعداد درخواست‌ها زیاد بود. لطفاً کمی بعد دوباره تلاش کنید یا تماس بگیرید.",
    };
  }

  const name = field(formData, "name", 100);
  const company = field(formData, "company", 150);
  const phone = toLatinDigits(field(formData, "phone", 30));
  const email = field(formData, "email", 150);
  const partName = field(formData, "partName", 150);
  const message = field(formData, "message", 3000);

  const errors: Partial<Record<FieldName, string>> = {};

  if (name.length < 3) {
    errors.name = "نام خود را وارد کنید (حداقل ۳ حرف).";
  }
  if (phone.replace(/\D/g, "").length < 8) {
    errors.phone = "شماره تماس معتبر وارد کنید.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "نشانی ایمیل معتبر نیست.";
  }
  if (message.length < 10) {
    errors.message = "شرح درخواست را کامل‌تر بنویسید (حداقل ۱۰ حرف).";
  }

  const upload = formData.get("drawing");
  if (upload instanceof File && upload.size > 0) {
    const ext = (upload.name.split(".").pop() ?? "").toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      errors.drawing =
        "نوع فایل مجاز نیست. فایل‌های مجاز: PDF، عکس، ZIP، DWG، DXF و STEP.";
    } else if (upload.size > MAX_FILE_BYTES) {
      errors.drawing = "حجم فایل نباید بیشتر از ۱۰ مگابایت باشد.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "لطفاً موارد مشخص‌شده را اصلاح کنید.",
      errors,
    };
  }

  try {
    const payload = await getPayloadClient();

    let drawingId: number | string | undefined;
    if (upload instanceof File && upload.size > 0) {
      const ext = (upload.name.split(".").pop() ?? "").toLowerCase();
      const saved = await payload.create({
        collection: "inquiry-files",
        data: {},
        file: {
          data: Buffer.from(await upload.arrayBuffer()),
          mimetype: upload.type || "application/octet-stream",
          name: `inquiry-${Date.now()}.${ext}`,
          size: upload.size,
        },
      });
      drawingId = saved.id;
    }

    await payload.create({
      collection: "inquiries",
      data: {
        name,
        company,
        phone,
        email,
        partName,
        message,
        drawing: drawingId,
        status: "new",
      },
    });

    // اینجا بعداً اعلان ایتا را وصل می‌کنیم

    return {
      ok: true,
      message: "درخواست شما با موفقیت ارسال شد. به‌زودی با شما تماس می‌گیریم.",
    };
  } catch (error) {
    console.error("inquiry save failed", error);
    return {
      ok: false,
      message:
        "ثبت درخواست با مشکل روبه‌رو شد. لطفاً دوباره تلاش کنید یا تماس بگیرید.",
    };
  }
}