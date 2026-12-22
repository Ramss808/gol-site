import Link from "next/link";
import { getCategory } from "@/lib/categories";
import { services, technicalBasis } from "@/lib/services";

export const metadata = { description: "مهندسی معکوس، ماشین‌کاری، پوشش‌دهی و بازسازی قطعات صنعتی بر اساس مشخصات فنی و نقشه.", alternates: { canonical: "/services" }, title: "ساخت قطعات صنعتی نفت، گاز و پتروشیمی در مشهد" };

export default function ServicesPage() {
  const surface = getCategory("coating");

  return (
    <main>
      <section className="bg-brand-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            خدمات ساخت و بازسازی قطعات صنعتی در مشهد
          </h1>
          <p className="mt-4 max-w-3xl leading-8 text-brand-300">
            حوزه فعالیت مجموعه شامل طراحی مهندسی معکوس، ساخت، ماشین‌کاری،
            بازسازی و تأمین قطعات یدکی مورد استفاده در تجهیزات ثابت و دوار
            صنایع نفت، گاز، پالایشگاهی، پتروشیمی، فولاد و سایر صنایع فرایندی
            است. دامنه خدمات با توجه به نیاز پروژه، نقشه ساخت، نمونه ارسالی،
            مشخصات فنی و استاندارد مورد درخواست کارفرما تعریف می‌شود.
          </p>
          <div className="mt-6 flex flex-wrap gap-5 underline underline-offset-4">
            <Link href="/categories/pump-parts">ساخت قطعات یدکی پمپ</Link>
            <Link href="/categories/valves">قطعات شیرآلات صنعتی</Link>
            <Link href="/categories/precision-parts">تراش و فرز CNC در مشهد</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold text-brand-900">
          خدمات قابل ارائه
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item, i) => (
            <li
              key={item}
              className="flex gap-4 rounded-lg border border-brand-300/60 bg-brand-300/25 p-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 font-bold text-white">
                {(i + 1).toLocaleString("fa-IR")}
              </span>
              <span className="leading-7 text-gray-800">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {surface && (
        <section id="surface" className="scroll-mt-24 bg-gray-50 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold text-brand-900">
              {surface.title}
            </h2>
            <p className="mt-4 max-w-3xl leading-8 text-gray-700">
              {surface.description}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {surface.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-brand-300/60 bg-brand-300/25 p-4"
                >
                  <span className="text-brand-700">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold text-brand-900">
          مبانی فنی ساخت و تأمین
        </h2>
        <p className="mt-4 max-w-3xl leading-8 text-gray-700">
          برای اطمینان از انطباق قطعه با تجهیز و شرایط بهره‌برداری، اطلاعات فنی
          سفارش در مرحله بررسی مهندسی دریافت و کنترل می‌شود. حسب نوع قطعه،
          مدارک و کنترل‌های زیر می‌تواند مبنای ساخت یا تأمین قرار گیرد:
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {technicalBasis.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-lg border border-brand-300/60 bg-brand-300/25 p-4 leading-7"
            >
              <span className="text-brand-700">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-900 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold">
            پروژه یا قطعه‌ی خود را با ما در میان بگذارید
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded bg-brand-300 px-8 py-3 font-bold text-brand-900 hover:bg-white"
            >
              درخواست استعلام
            </Link>
            <Link
              href="/materials"
              className="rounded border border-brand-300 px-8 py-3 hover:bg-brand-700"
            >
              متریال و آلیاژها
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
