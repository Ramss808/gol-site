import Link from "next/link";
import Reveal from "@/components/Reveal";

const cards = [
  {
    href: "/services",
    title: "خدمات و توانمندی‌ها",
    text: "ساخت بر اساس نقشه یا نمونه، مهندسی معکوس، ماشین‌کاری، بازسازی و تأمین قطعات یدکی.",
  },
  {
    href: "/materials",
    title: "متریال و آلیاژها",
    text: "فولادهای کربنی، آلیاژی و زنگ‌نزن، آلیاژهای پایه نیکل، چدن، برنز، PTFE و الاستومرها.",
  },
  {
    href: "/services#surface",
    title: "عملیات سطحی و پوشش‌دهی",
    text: "الکترولس نیکل (ENP)، تنگستن کارباید، لپینگ و سنگ‌زنی دقیق.",
  },
];

export default function ServicesTeaser() {
  return (
    <section className="bg-gray-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-3xl font-bold text-brand-900">
            فراتر از ساخت قطعه
          </h2>
          <p className="mt-2 text-gray-600">
            از انتخاب متریال تا پوشش‌دهی و کنترل نهایی، کنار شما هستیم.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Reveal key={card.href}>
              <Link
                href={card.href}
                className="group block h-full rounded-xl bg-brand-900 p-7 text-white transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="mt-3 leading-8 text-brand-300">{card.text}</p>
                <span className="mt-5 inline-block text-sm text-white/80 transition group-hover:-translate-x-1">
                  بیشتر بدانید ←
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}