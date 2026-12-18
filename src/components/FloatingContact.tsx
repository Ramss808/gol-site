"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const phones = [
  { href: "tel:05135411062", label: "۰۵۱۳۵۴۱۱۰۶۲", note: "تلفن ثابت" },
  { href: "tel:09151025540", label: "۰۹۱۵۱۰۲۵۵۴۰", note: "تلفن همراه" },
  { href: "tel:09927464164", label: "۰۹۹۲۷۴۶۴۱۶۴", note: "تلفن همراه" },
];
const email = "gitisanat.bozorgmehr@gmail.com";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

const itemClass =
  "flex items-center gap-3 rounded-lg px-3 py-3 text-brand-900 transition hover:bg-brand-300/20";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-30 hidden lg:block">
      {open && (
        <div
          id="contact-panel"
          className="absolute bottom-16 right-0 w-72 rounded-xl border bg-white p-3 shadow-2xl"
        >
          <p className="px-3 pb-2 pt-1 font-bold text-brand-900">
            با ما در تماس باشید
          </p>

          {phones.map((p) => (
            <a key={p.href} href={p.href} className={itemClass}>
              <Icon>
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </Icon>
              <span>
                <span className="block text-xs text-gray-500">تماس تلفنی</span>
                {p.label}
              </span>
            </a>
          ))}

          <a href={`mailto:${email}`} className={itemClass}>
            <Icon>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </Icon>
            <span>
              <span className="block text-xs text-gray-500">ایمیل</span>
              <span dir="ltr" className="text-sm">
                {email}
              </span>
            </span>
          </a>

          <Link
            href="/contact"
            className="mt-2 block rounded-lg bg-brand-700 px-4 py-3 text-center font-bold text-white transition hover:bg-brand-900"
          >
            درخواست استعلام
          </Link>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? "بستن راه‌های تماس" : "راه‌های تماس با ما"}
        aria-expanded={open}
        aria-controls="contact-panel"
        onClick={() => setOpen((o) => !o)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-700 text-white shadow-lg transition hover:bg-brand-900"
      >
        {!open && (
          <span
            aria-hidden
            className="absolute inset-0 -z-10  rounded-full bg-brand-700/40 motion-reduce:hidden"
          />
        )}
        <svg
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          {open ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </>
          ) : (
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          )}
        </svg>
      </button>
    </div>
  );
}
