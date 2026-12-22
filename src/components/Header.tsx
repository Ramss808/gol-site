import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";
import SearchBox from "@/components/SearchBox";

const links = [
  { href: "/", label: "خانه" },
  { href: "/parts", label: "قطعات" },
  { href: "/services", label: "خدمات" },
  { href: "/materials", label: "متریال" },
  { href: "/machines", label: "ماشین‌آلات" },
  { href: "/articles", label: "مقالات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-[92rem] items-center gap-4 px-4 py-3 xl:gap-6 xl:px-8 xl:py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-base font-bold text-brand-900 sm:text-xl"
        >
          <Image
            src="/images/logo.jpg"
            alt="لوگوی گیتی صنعت بزرگمهر"
            width={56}
            height={50}
            className="h-auto w-11 xl:w-14"
          />
          گیتی صنعت بزرگمهر
        </Link>

        <SearchBox className="hidden min-w-0 flex-1 xl:block" />

        <NavLinks links={links} />

        <Link className="quick-quote xl:hidden" href="/contact">استعلام</Link>
        <MobileMenu links={links} />
      </nav>
    </header>
  );
}
