import Link from "next/link";
import { productCategories } from "@/lib/categories";
import { services } from "@/lib/services";

export default function TrustStrip() {
  const links = [
    ["/parts", productCategories.length.toLocaleString("fa"), "گروه قطعات صنعتی"],
    ["/services", services.length.toLocaleString("fa"), "خدمت تخصصی"],
    ["/categories/valves", "۵۶", "اینچ، حداکثر سایز توپی شیر"],
    ["/about", "۱۴۰۰", "سال آغاز فعالیت"],
  ];
  return <nav className="facts" aria-label="توانمندی‌های شرکت">
    {links.map(([href, value, title]) => <Link key={href} href={href}>
      <strong dir="ltr">{value}</strong>{title}
    </Link>)}
  </nav>;
}
