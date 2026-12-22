"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getSuggestions } from "@/lib/suggest";
import type { Suggestion } from "@/lib/suggestTypes";

const typeLabel: Record<Suggestion["type"], string> = {
  category: "دسته",
  service: "خدمت",
  part: "قطعه",
  article: "مقاله",
  machine: "دستگاه",
};

export default function SearchBox({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const id = useId();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const requestId = useRef(0);

  const [value, setValue] = useState("");
  const [items, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  // دریافت پیشنهادها، با کمی مکث تا با هر حرف درخواست جدا نرود
  useEffect(() => {
    const q = value.trim();
    const id = ++requestId.current;
    if (q.length < 2) return;
    const timer = setTimeout(async () => {
      try {
        const result = await getSuggestions(q);
        if (id !== requestId.current) return; // پاسخ قدیمی را نادیده بگیر
        setItems(result);
        setActive(-1);
        setOpen(formRef.current?.contains(document.activeElement) ?? false);
      } catch {
        if (id === requestId.current) setOpen(false);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [value]);

  // بستن فهرست با کلیک بیرون از کادر
  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (formRef.current && !formRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function go(href: string) {
    requestId.current++;
    setOpen(false);
    setItems([]);
    setValue("");
    onNavigate?.();
    router.push(href);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      requestId.current++;
      setOpen(false);
      return;
    }
    if (!open || items.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? items.length - 1 : i - 1));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      go(items[active].href);
    }
  }

  return (
    <form
      ref={formRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      action="/search"
      method="get"
      role="search"
      className={`relative ${className}`}
    >
      <label htmlFor={id} className="sr-only">
        جستجو در سایت
      </label>
      <input
        id={id}
        type="search"
        name="q"
        value={value}
        onChange={(e) => {
          requestId.current++;
          setOpen(false);
          setItems([]);
          setActive(-1);
          setValue(e.target.value);
        }}
        onKeyDown={onKeyDown}
        onFocus={() => items.length > 0 && setOpen(true)}
        placeholder="جستجوی قطعه، دستگاه، خدمات یا مقاله..."
        autoComplete="off"
        role="combobox"
        aria-expanded={open && items.length > 0}
        aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
        aria-controls={open && items.length ? `${id}-list` : undefined}
        className="w-full rounded-full border border-gray-300 bg-gray-50 px-5 py-2 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
      />

      {open && items.length > 0 && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute z-50 mt-2 w-full max-h-[45dvh] overflow-y-auto rounded-lg border bg-white shadow-xl"
        >
          {items.map((item, i) => (
            <li
              key={item.type + item.href + item.label}
              role="option" id={`${id}-${i}`}
              aria-selected={i === active}
            >
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => go(item.href)}
                onMouseEnter={() => setActive(i)}
                className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-right text-sm ${
                  i === active ? "bg-brand-300/20" : ""
                }`}
              >
                <span className="text-brand-900">{item.label}</span>
                <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                  {typeLabel[item.type]}
                </span>
              </button>
            </li>
          ))}
          <li className="border-t">
            <button
              type="submit"
              className="w-full px-4 py-2 text-right text-sm text-brand-700 hover:bg-gray-50"
            >
              مشاهده‌ی همه‌ی نتایج برای «{value.trim()}»
            </button>
          </li>
        </ul>
      )}
    </form>
  );
}
