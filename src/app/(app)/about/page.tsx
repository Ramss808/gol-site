import { getClients } from "@/lib/catalog";
import { services } from "@/lib/services";

const clients = [
  "پالایشگاه گاز شهید هاشمی‌نژاد",
  "شرکت بهره‌برداری نفت و گاز شرق",
  "صنایع معدنی خلیج فارس",
  "پالایشگاه گاز ایلام",
  "پالایشگاه گاز بیدبلند خلیج فارس",
  "شرکت نفت و گاز پارس",
  "پالایشگاه‌های چهارم، پنجم و ششم پارس جنوبی",
  "پالایشگاه گاز فجر جم",
  "پالایشگاه شازند اراک",
  "پایانه‌های نفتی ایران",
  "شرکت نفت فلات قاره ایران",
  "فولاد آذربایجان",
  "فولاد قائنات",
  "فولاد خراسان",
  "شرکت آلومینای ایران",
];
export const metadata = { description: "آشنایی با گیتی صنعت بزرگمهر، سوابق همکاری در صنعت نفت، گاز و فولاد و فرایند کنترل کیفیت قطعات.", alternates: { canonical: "/about" }, title: "درباره ما" };
export default async function AboutPage() {
  const catalogClients = await getClients();
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-3xl font-bold text-brand-900">درباره ما</h1>
        <p className="mt-6 max-w-3xl leading-8 text-gray-700">
          شرکت گیتی صنعت بزرگمهر فعالیت خود را از سال ۱۴۰۰ با هدف بومی‌سازی و
          تأمین قطعات تخصصی صنایع نفت، گاز، پتروشیمی، فولاد و نیروگاهی آغاز کرد.
          هدف ما کاهش وابستگی صنایع کشور به واردات قطعات حساس و افزایش قابلیت
          اطمینان تجهیزات صنعتی است. این شرکت عضو فهرست بلند سازندگان صنعت
          نفت، گاز و پتروشیمی (AVL) است.
        </p>
      </section>

      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-brand-900">حوزه فعالیت</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {services.map((item) => (
              <li key={item} className="rounded-lg border border-brand-300/60 bg-brand-300/25 p-4">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold text-brand-900">کنترل کیفیت</h2>
        <p className="mt-4 max-w-3xl leading-8 text-gray-700">
          تمام مراحل تولید، از انتخاب مواد اولیه تا ماشینکاری، عملیات تکمیلی،
          بازرسی حین ساخت، کنترل ابعادی و آزمون نهایی، مطابق با الزامات فنی و
          استانداردهای صنعتی انجام می‌شود.
        </p>
      </section>

      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-brand-900">سوابق همکاری</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(catalogClients.length ? catalogClients.map(client => client.name) : clients).map((name) => (
              <li key={name} className="rounded-lg border border-brand-300/60 bg-brand-300/25 p-4 text-sm">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
