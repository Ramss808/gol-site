import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

type Card = { href: string; title: string; text: string; image?: string };

const cards: Card[] = [
  {
    href: "/services",
    title: "خدمات و توانمندی‌ها",
    text: "ساخت بر اساس نقشه یا نمونه، مهندسی معکوس، ماشین‌کاری، بازسازی و تأمین قطعات یدکی.",
    image: undefined, // بعد از گذاشتن عکس: "/images/teaser/services.jpg"
  },
  {
    href: "/materials",
    title: "متریال و آلیاژها",
    text: "فولادهای کربنی، آلیاژی و زنگ‌نزن، آلیاژهای پایه نیکل، چدن، برنز، PTFE و الاستومرها.",
    image: undefined, // "/images/teaser/materials.jpg"
  },
  {
    href: "/services#surface",
    title: "عملیات سطحی و پوشش‌دهی",
    text: "الکترولس نیکل (ENP)، تنگستن کارباید، لپینگ و سنگ‌زنی دقیق.",
    image: undefined, // "/images/teaser/coating.jpg"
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
                className="group relative block min-h-72 overflow-hidden rounded-xl bg-brand-900 text-white transition hover:-translate-y-1 hover:shadow-2xl"
              >
                {card.image && (
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                )}
                {card.image && (
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-brand-900 via-brand-900/70 to-brand-900/20"
                  />
                )}
                <div className="relative flex min-h-72 flex-col justify-end p-7">
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="mt-3 leading-8 text-white/80">{card.text}</p>
                  <span className="mt-5 inline-block text-sm text-brand-300 transition group-hover:-translate-x-1">
                    بیشتر بدانید ←
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}