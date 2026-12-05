import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import SearchBox from "@/components/SearchBox";

const links = [
  { href: "/", label: "خانه" },
  { href: "/parts", label: "قطعات" },
  { href: "/services", label: "خدمات" },
  { href: "/materials", label: "متریال" },
  { href: "/machines", label: "ماشین‌آلات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow">
      <nav className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 lg:gap-6 lg:px-6 lg:py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-base font-bold text-brand-900 sm:text-xl"
        >
          <Image
            src="/images/logo.jpg"
            alt="لوگوی گیتی صنعت بزرگمهر"
            width={56}
            height={50}
            className="h-auto w-11 lg:w-14"
          />
          گیتی صنعت بزرگمهر
        </Link>

        <SearchBox className="hidden flex-1 lg:block" />

        <ul className="hidden shrink-0 gap-5 text-sm lg:flex">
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

        <MobileMenu links={links} />
      </nav>
    </header>
  );
}