import Link from "next/link";

const stats = [
  { value: "۱۴۰۰", label: "سال تأسیس" },
  { value: "۷", label: "دستگاه تراش CNC" },
  { value: "۳", label: "دستگاه فرز CNC" },
  { value: "۵۶", label: "اینچ، بزرگ‌ترین توپی بازسازی‌شده" },
];

export default function Home() {
  return (
    <main>
      <section className="bg-brand-900 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold">گیتی صنعت بزرگمهر</h1>
          <p className="mt-4 max-w-2xl text-xl text-brand-300">
            طراحی، ساخت و بازسازی قطعات صنعتی نفت، گاز، پتروشیمی و فولاد
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/parts"
              className="rounded bg-brand-300 px-6 py-3 font-bold text-brand-900 hover:bg-white"
            >
              مشاهده قطعات
            </Link>
            <Link
              href="/contact"
              className="rounded border border-brand-300 px-6 py-3 hover:bg-brand-700"
            >
              درخواست استعلام
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded border p-6 text-center">
              <p className="text-4xl font-bold text-brand-700">{item.value}</p>
              <p className="mt-2 text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-brand-900">پروژه شاخص</h2>
          <p className="mt-4 max-w-3xl leading-8 text-gray-700">
            راه‌اندازی خط تخصصی ساخت، اورهال و بازسازی توپی شیرهای توپی تا
            سایز ۵۶ اینچ. این فرآیند شامل جوشکاری تخصصی، ماشینکاری دقیق،
            سنگ‌زنی، لپینگ، آبکاری الکترولس نیکل و کنترل کیفیت نهایی است. تا
            امروز بیش از ۱۷ توپی در سایزهای ۴۸ و ۵۶ اینچ بازسازی، تست و تحویل
            شده است.
          </p>
        </div>
      </section>
    </main>
  );
}