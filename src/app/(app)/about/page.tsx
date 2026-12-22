import Image from "next/image";
import Link from "next/link";
import Certificates from "@/components/Certificates";
import { getClients } from "@/lib/catalog";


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
      <section className="bg-brand-900 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-3 font-bold text-brand-300">مشهد · شهرک صنعتی توس</p>
            <h1 className="text-3xl font-black md:text-4xl">درباره گیتی صنعت بزرگمهر</h1>
            <p className="mt-5 leading-9">
              گیتی صنعت بزرگمهر از سال ۱۴۰۰ در مشهد فعالیت می‌کند. ما برای صنایع نفت، گاز، پالایش، پتروشیمی، فولاد و نیروگاه‌ها قطعات تجهیزات ثابت و دوار را طراحی، تولید و بازسازی می‌کنیم. هدف ما این است که واحدهای تعمیرات و تدارکات بتوانند قطعات حساس تجهیزات خود را در داخل کشور تأمین کنند.
            </p>
            <p id="avl" className="mt-5 scroll-mt-28 border-r-2 border-[#e1b86b] pr-4 font-bold leading-8 text-[#ffedbd]">
              گیتی صنعت بزرگمهر عضو فهرست بلند سازندگان صنعت نفت، گاز و پتروشیمی <bdi dir="ltr">(AVL)</bdi> است.
            </p>
          </div>
          <Image src="/images/catalog-machined-parts.jpg" alt="نمونه قطعات فلنجی، بوش و محور ماشین‌کاری‌شده در کاتالوگ شرکت"
            width={640} height={586} sizes="(min-width: 1024px) 420px, 90vw"
            className="aspect-[4/3] w-full rounded-2xl object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold text-brand-900">از قطعات پمپ تا بازسازی شیرآلات</h2>
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {[
            ["پمپ و تجهیزات دوار", "برای پمپ‌های صنعتی به‌ویژه پمپ‌های سانتریفیوژ، پروانه، دیفیوزر، بوش، اسلیو و هوزینگ می‌سازیم. امکان ساخت شافت پمپ تا طول ۴ متر را پس از بررسی نقشه و تلرانس‌ها ارزیابی می‌کنیم.", "/categories/pump-parts"],
            ["شیرآلات صنعتی", "خط تخصصی توپی شیر، سایزهای ۲ تا ۵۶ اینچ را پوشش می‌دهد. با توجه به وضعیت سطح، کلاس فشار و الزامات آب‌بندی، مراحل ماشین‌کاری، سنگ‌زنی، لپینگ و بازسازی را تعیین می‌کنیم.", "/categories/valves"],
            ["ساخت سفارشی", "با تراش و فرز CNC، قطعاتی مانند رینگ، فلنج و اجزای انتقال قدرت را بر اساس نقشه یا نمونه می‌سازیم. کوپلینگ، فنرهای صنعتی و قطعات آب‌بندی نیز در دامنهٔ ساخت و تأمین ما قرار دارند.", "/parts"],
          ].map(([title, text, href]) => (
            <div key={href} className="flex flex-col border-t-2 border-brand-700 pt-5">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="my-4 leading-8 text-gray-700">{text}</p>
              <Link className="mt-auto font-bold text-brand-700 hover:underline" href={href}>مشاهده قطعات ←</Link>
            </div>
          ))}
        </div>
      </section>

      <Certificates />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold text-brand-900">از بررسی نمونه تا کنترل کیفیت</h2>
        <div className="mt-6 grid gap-8 leading-8 text-gray-700 md:grid-cols-2">
          <p>بررسی سفارش را با نقشه، مدل تجهیز و شرایط کار قطعه آغاز می‌کنیم. اگر نقشه در دسترس نباشد، در مهندسی معکوس از روی نمونه، نواحی فرسوده و سطوح اتصال را بررسی می‌کنیم تا ابعاد ساخت با محل نصب قطعه تطبیق داشته باشد.</p>
          <p>برای انتخاب جنس قطعه، نوع سیال، دما، فشار و بار مکانیکی را در نظر می‌گیریم. با توجه به نیاز پروژه، پوشش‌دهی و عملیات تکمیلی را هماهنگ می‌کنیم. ابعاد و کیفیت سطح را طبق مشخصات توافق‌شده کنترل می‌کنیم و مدارک مورد درخواست، مانند گواهی متریال و گزارش بازرسی، را در برنامهٔ تحویل می‌گنجانیم.</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href="/contact" className="rounded-lg bg-brand-700 px-6 py-3 font-bold text-white">ارسال نقشه و استعلام</Link>
          <Link href="/materials" className="font-bold text-brand-700 underline">متریال و آلیاژهای قابل تأمین</Link>
        </div>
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
