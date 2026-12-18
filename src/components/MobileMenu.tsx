"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchBox from "@/components/SearchBox";

type NavLink = { href: string; label: string };

export default function MobileMenu({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  // بستن با کلید Escape
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenPath(null);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={open ? "بستن منو" : "باز کردن منو"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpenPath(open ? null : pathname)}
        className="flex h-11 w-11 items-center justify-center rounded border border-gray-300 text-brand-900"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
        >
          {open ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t bg-white px-6 pb-8 pt-5 shadow-xl"
        >
          <SearchBox className="mb-4" onNavigate={() => setOpenPath(null)} />

          <ul>
            {links.map((item) => (
              <li key={item.href} className="border-b last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setOpenPath(null)}
                  className="block py-4 text-lg text-brand-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact" onClick={() => setOpenPath(null)}
            className="mt-6 block rounded bg-brand-700 px-6 py-4 text-center font-bold text-white hover:bg-brand-900"
          >
            درخواست استعلام
          </Link>

          <a
            href="tel:09151025540"
            className="mt-3 block rounded border border-brand-700 px-6 py-4 text-center text-brand-700"
          >
            تماس با فروش ۰۹۱۵۱۰۲۵۵۴۰
          </a>
        </div>
      )}
    </div>
  );
}
