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
      const first = statusRef.current?.closest("form")?.querySelector<HTMLElement>('[aria-invalid="true"]');
      if (first) first.focus();
      else statusRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [result]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    if (pending) return;
    const field = (name: string) => String(formData.get(name) ?? "").trim();
    const invalid: NonNullable<FormState["errors"]> = {};
    if (field("name").length < 3) invalid.name = "نام و نام خانوادگی را وارد کنید.";
    if (field("phone").replace(/[^0-9۰-۹٠-٩]/g, "").length < 8)
      invalid.phone = "شماره تماس را با پیش‌شماره وارد کنید.";
    if (field("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field("email")))
      invalid.email = "نشانی ایمیل را بررسی کنید.";
    if (field("message").length < 10) invalid.message = "شرح درخواست باید حداقل ۱۰ نویسه باشد.";
    const file = formData.get("drawing");
    if (file instanceof File && file.name) {
      if (file.size > MAX_FILE_BYTES) invalid.drawing = "حداکثر حجم مجاز ۱۰ مگابایت است.";
      else if (!/\.(pdf|jpe?g|png|zip|dwg|dxf|step|stp)$/i.test(file.name))
        invalid.drawing = "فرمت فایل مجاز نیست. نقشه، تصویر یا فایل فشرده ارسال کنید.";
    }
    if (Object.keys(invalid).length) {
      setResult({ ok: false, message: "لطفاً موارد مشخص‌شده را اصلاح کنید.", errors: invalid });
      return;
    }
    setResult(null);
    startTransition(async () => {
      try {
        const response = await fetch("/api/inquiry", { method: "POST", body: formData });
        const res: FormState = await response.json();
        if (res.ok && !response.ok) throw new Error("Inquiry failed");
        setResult(res);
        if (res.ok) form.reset();
      } catch {
        setResult({
          ok: false,
          message:
            "ثبت درخواست تأیید نشد. دوباره تلاش کنید یا با واحد فروش تماس بگیرید.",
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
          name="name" autoComplete="name" maxLength={100} required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "err-name" : undefined}
          className={inputClass(errors.name)}
        />
        <FieldError id="err-name" text={errors.name} />
      </label>

      <label className="block">
        نام شرکت (اختیاری)
        <input type="text" name="company" autoComplete="organization" maxLength={150} className={inputClass()} />
      </label>

      <label className="block">
        شماره تماس
        <input
          type="tel"
          name="phone" dir="ltr" autoComplete="tel" maxLength={30} required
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
          name="email" dir="ltr" maxLength={150} autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "err-email" : undefined}
          className={inputClass(errors.email)}
        />
        <FieldError id="err-email" text={errors.email} />
      </label>

      <label className="block">
        شرح درخواست
                <textarea
          name="message" maxLength={3000} required
          rows={5}
          placeholder="نام قطعه، تعداد، ابعاد و جنس موردنیاز را بنویسید."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          className={`${inputClass(errors.message)} leading-7 placeholder:text-gray-400`}
        />
        <FieldError id="err-message" text={errors.message} />
      </label>

      <details>
        <summary>برای بررسی فنی چه اطلاعاتی لازم است؟</summary>
        <p className="mt-2 whitespace-pre-line text-sm leading-7">{messageHint}</p>
      </details>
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
            {!result.ok && !result.errors && <a className="block underline" href="tel:+985135411062">تماس با فروش ۰۵۱۳۵۴۱۱۰۶۲</a>}
          </p>
        )}
      </div>
    </form>
  );
}
