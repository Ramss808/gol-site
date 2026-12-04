import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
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
    <header className="sticky top-0 z-40 bg-white shadow">
      <nav className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 md:gap-6 md:px-6 md:py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-base font-bold text-brand-900 sm:text-xl"
        >
          <Image
            src="/images/logo.jpg"
            alt="لوگوی گیتی صنعت بزرگمهر"
            width={56}
            height={50}
            className="h-auto w-11 md:w-14"
          />
          گیتی صنعت بزرگمهر
        </Link>

        <SearchBox className="hidden flex-1 md:block" />

        <ul className="hidden shrink-0 gap-6 md:flex">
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