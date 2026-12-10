import { Suspense } from "react";
import ContactForm from "./ContactForm";

export const metadata = { title: "تماس و استعلام ساخت قطعه", description: "ثبت استعلام ساخت و بازسازی قطعات صنعتی همراه با نقشه و مشخصات فنی.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">تماس با ما</h1>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-4 text-gray-700">
          <p>
            <span className="font-bold text-brand-900">نشانی: </span>
            مشهد، شهرک صنعتی توس، فاز ۳، کارگاهی ۳۱۲
          </p>
          <p>
            <span className="font-bold text-brand-900">تلفن: </span>
            <a href="tel:09151025540" className="hover:underline">
              ۰۹۱۵۱۰۲۵۵۴۰
            </a>
            {" - "}
            <a href="tel:09927464164" className="hover:underline">
              ۰۹۹۲۷۴۶۴۱۶۴
            </a>
            {" - "}
            <a href="tel:05135411062" className="hover:underline">
              ۰۵۱۳۵۴۱۱۰۶۲
            </a>
          </p>
          <p>
            <span className="font-bold text-brand-900">ایمیل: </span>
            gitisanat.bozorgmehr@gmail.com
          </p>
        </div>

        <Suspense fallback={<p>در حال بارگذاری فرم استعلام…</p>}><ContactForm /></Suspense>
      </div>
    </main>
  );
}