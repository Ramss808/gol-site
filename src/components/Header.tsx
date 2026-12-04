import Image from "next/image";
import Link from "next/link";
import SearchBox from "@/components/SearchBox";
const links = [
  { href: "/", label: "خانه" },
  { href: "/about", label: "درباره ما" },
  { href: "/parts", label: "قطعات" },
  { href: "/machines", label: "ماشین‌آلات" },
  { href: "/contact", label: "تماس با ما" },
];

export default function Header() {
  return (
    <header className="bg-white shadow">
      <nav className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-xl font-bold text-brand-900"
        >
          <Image
            src="/images/logo.jpg"
            alt="لوگوی گیتی صنعت بزرگمهر"
            width={56}
            height={50}
          />
          گیتی صنعت بزرگمهر
        </Link>

        <SearchBox className="hidden flex-1 md:block" />

        <ul className="flex shrink-0 gap-6">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-brand-700 hover:text-brand-900"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}