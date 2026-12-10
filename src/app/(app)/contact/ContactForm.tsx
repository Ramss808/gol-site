"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import type { FormState } from "@/lib/inquiry-types";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const messageHint = [
  "برای بررسی دقیق‌تر، در صورت وجود این موارد را بنویسید:",
  "• نام قطعه و تجهیز مربوطه",
  "• تعداد موردنیاز و محدوده سایز",
  "• نقشه، کاتالوگ، عکس یا نمونه قطعه",
  "• متریال درخواستی یا شرایط کاری قطعه",
  "• استاندارد، برند یا سازنده تجهیز",
  "• الزامات بازرسی، آزمون و مدارک همراه کالا",
  "• محل تحویل و زمان‌بندی مورد انتظار",
].join("\n");
function inputClass(error?: string) {
  return `mt-1 w-full rounded border px-3 py-2 focus:outline-none ${
    error
      ? "border-red-500 focus:border-red-600"
      : "border-gray-300 focus:border-brand-700"
  }`;
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-red-600">
      {text}
    </p>
  );
}

export default function ContactForm() {
  const partName = (useSearchParams().get("part") ?? "").slice(0, 150);
  const [result, setResult] = useState<FormState | null>(null);
  const [pending, startTransition] = useTransition();
  const statusRef = useRef<HTMLDivElement>(null);
  const errors = result?.errors ?? {};

  // بعد از هر نتیجه، کادر پیام را به دید کاربر می‌آورد
  useEffect(() => {
    if (result) {
      statusRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [result]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // بررسی سریع حجم فایل پیش از ارسال
    const file = formData.get("drawing");
    if (file instanceof File && file.size > MAX_FILE_BYTES) {
      setResult({
        ok: false,
        message: "لطفاً موارد مشخص‌شده را اصلاح کنید.",
        errors: { drawing: "حجم فایل نباید بیشتر از ۱۰ مگابایت باشد." },
      });
      return;
    }

    setResult(null);
    startTransition(async () => {
      try {
        const response = await fetch("/api/inquiry", { method: "POST", body: formData });
        const res: FormState = await response.json();
        setResult(res);
        if (res.ok) form.reset();
      } catch (error) {
        console.error(error);
        setResult({
          ok: false,
          message:
            "ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.",
        });
      }
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {partName && (
        <p className="rounded bg-brand-300/20 px-4 py-3 text-brand-900">
          درخواست برای: <span className="font-bold">{partName}</span>
        </p>
      )}
      <input type="hidden" name="partName" value={partName} />
      <p className="text-sm text-gray-700">درخواست و پیوست شما به واحد فروش گیتی صنعت بزرگمهر می‌رسد. برای پاسخ با شماره‌ای که وارد می‌کنید تماس می‌گیریم.</p>

      <label className="block">
        نام و نام خانوادگی
        <input
          type="text"
          name="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "err-name" : undefined}
          className={inputClass(errors.name)}
        />
        <FieldError id="err-name" text={errors.name} />
      </label>

      <label className="block">
        نام شرکت
        <input type="text" name="company" className={inputClass()} />
      </label>

      <label className="block">
        شماره تماس
        <input
          type="tel"
          name="phone"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "err-phone" : undefined}
          className={inputClass(errors.phone)}
        />
        <FieldError id="err-phone" text={errors.phone} />
      </label>

      <label className="block">
        ایمیل (اختیاری)
        <input
          type="email"
          name="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "err-email" : undefined}
          className={inputClass(errors.email)}
        />
        <FieldError id="err-email" text={errors.email} />
      </label>

      <label className="block">
        شرح درخواست
                <textarea
          name="message"
          rows={9}
          placeholder={messageHint}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          className={`${inputClass(errors.message)} leading-7 placeholder:text-gray-400`}
        />
        <FieldError id="err-message" text={errors.message} />
      </label>

      <label className="block">
        پیوست نقشه یا عکس (اختیاری، حداکثر ۱۰ مگابایت)
        <input
          type="file"
          name="drawing"
          accept=".pdf,.jpg,.jpeg,.png,.zip,.dwg,.dxf,.step,.stp"
          aria-invalid={Boolean(errors.drawing)}
          aria-describedby={errors.drawing ? "err-drawing" : undefined}
          className="mt-1 block w-full text-sm file:ml-3 file:rounded file:border-0 file:bg-brand-700 file:px-4 file:py-2 file:text-white hover:file:bg-brand-900"
        />
        <FieldError id="err-drawing" text={errors.drawing} />
      </label>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-brand-700 px-6 py-3 text-white hover:bg-brand-900 disabled:opacity-50"
      >
        {pending ? "در حال ارسال..." : "ارسال درخواست"}
      </button>

      <div ref={statusRef} aria-live="polite">
        {result && (
          <p
            className={`rounded border px-4 py-3 ${
              result.ok
                ? "border-green-600 bg-green-50 text-green-800"
                : "border-red-500 bg-red-50 text-red-700"
            }`}
          >
            {result.ok && <span className="ml-2 font-bold">✓</span>}
            {result.message}
          </p>
        )}
      </div>
    </form>
  );
}