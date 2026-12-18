"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = { href: string; label: string };

export default function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname();

  return (
    <ul className="hidden shrink-0 items-center gap-2 text-sm xl:flex">
      {links.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : (item.href === "/parts" && pathname.startsWith("/categories/")) || pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`block rounded-md px-3 py-2 font-medium text-brand-900 transition ${
                active
                  ? "bg-brand-300/35"
                  : "hover:bg-brand-300/25"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
