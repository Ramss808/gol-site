import Link from "next/link";
import { getCategory } from "@/lib/categories";

export const metadata = { description: "انتخاب فولادهای آلیاژی، آلیاژهای پایه نیکل و مواد آب‌بندی برای ساخت قطعات صنعتی.", alternates: { canonical: "/materials" }, title: "متریال و آلیاژها" };

const groups = [
  {
    title: "فولادها",
    items: [
      "فولادهای کربنی و فولادهای آلیاژی",
      "فولادهای زنگ‌نزن (Stainless Steel) در گریدهای مختلف",
      "فولادهای مقاوم به سایش و خوردگی",
      "MO40 و سایر فولادهای مهندسی و عملیات‌پذیر",
      "فولاد فنر",
    ],
  },
  {
    title: "آلیاژهای ویژه",
    items: [
      "آلیاژهای پایه نیکل از جمله اینکونل (Inconel)",
      "فولادهای دوپلکس و سوپردوپلکس (Duplex / Super Duplex)",
      "مونل (Monel) و هستلوی (Hastelloy)",
    ],
  },
  {
    title: "چدن و آلیاژهای مس",
    items: ["چدن، برنز و برنج"],
  },
  {
    title: "پلیمرها، گرافیت و مواد آب‌بندی",
    items: [
      "PTFE و PTFE تقویت‌شده یا کربن‌دار",
      "گرافیت و مواد آب‌بندی",
      "الاستومرها از جمله NBR و سایر ترکیبات متناسب با سرویس",
    ],
  },
];

export default function MaterialsPage() {
  const category = getCategory("materials");

  return (
    <main>
      <section className="bg-brand-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            متریال و آلیاژهای قابل تأمین
          </h1>
          <p className="mt-4 max-w-3xl leading-8 text-brand-300">
            {category?.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title} className="rounded-lg border border-brand-300/60 bg-brand-300/25 p-6">
              <h2 className="text-xl font-bold text-brand-900">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 leading-7">
                    <span className="text-brand-700">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-brand-300/60 bg-brand-300/25 p-8 text-center">
          <p className="leading-8 text-gray-700">
            متریال مورد نظر شما در این فهرست نیست؟ نقشه یا مشخصات قطعه را برای
            ما بفرستید تا بررسی کنیم.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded bg-brand-700 px-8 py-3 font-bold text-white hover:bg-brand-900"
          >
            درخواست استعلام
          </Link>
        </div>
      </section>
    </main>
  );
}
