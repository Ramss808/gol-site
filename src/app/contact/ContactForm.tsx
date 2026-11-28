"use client";

import { useActionState } from "react";
import { submitInquiry, type FormState } from "./actions";

const initialState: FormState = { ok: false, message: "" };

const inputClass =
  "mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-brand-700 focus:outline-none";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitInquiry,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <label className="block">
        نام و نام خانوادگی
        <input type="text" name="name" className={inputClass} />
      </label>
      <label className="block">
        نام شرکت
        <input type="text" name="company" className={inputClass} />
      </label>
      <label className="block">
        شماره تماس
        <input type="tel" name="phone" className={inputClass} />
      </label>
      <label className="block">
        ایمیل
        <input type="email" name="email" className={inputClass} />
      </label>
      <label className="block">
        شرح درخواست
        <textarea name="message" rows={5} className={inputClass} />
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

      {state.message && (
        <p className={state.ok ? "text-green-700" : "text-red-600"}>
          {state.message}
        </p>
      )}
    </form>
  );
}