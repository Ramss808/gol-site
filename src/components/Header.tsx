import Link from "next/link";
import Image from "next/image";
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
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
  href="/"
  className="flex items-center gap-3 text-xl font-bold text-brand-900"
>
  <Image
    src="/images/logo.jpg"
    alt="لوگوی گیتی صنعت بزرگمهر"
    width={56}
    height={50}
  />
  گیتی صنعت بزرگمهر
</Link>
        <ul className="flex gap-6">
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