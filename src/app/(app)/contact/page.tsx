import { companyAddress } from "@/lib/address";
import { Suspense } from "react";
import ContactForm from "./ContactForm";

export const metadata = { title: "تماس و استعلام ساخت قطعه", description: "ثبت استعلام ساخت و بازسازی قطعات صنعتی همراه با نقشه و مشخصات فنی.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">تماس و استعلام ساخت قطعه</h1>
      <div className="inquiry">
        <aside>
          <h2>ارتباط با واحد فروش</h2>
          <a href="tel:+985135411062">دفتر <bdi dir="ltr">۰۵۱ ۳۵۴۱ ۱۰۶۲</bdi></a>
          <a href="tel:+989151025540">همراه <bdi dir="ltr">۰۹۱۵ ۱۰۲ ۵۵۴۰</bdi></a>
          <a href="tel:+989927464164">همراه <bdi dir="ltr">۰۹۹۲ ۷۴۶ ۴۱۶۴</bdi></a>
          <a href="mailto:gitisanat.bozorgmehr@gmail.com" dir="ltr">gitisanat.bozorgmehr@gmail.com</a>
          <p>{companyAddress}</p>
        </aside>
        <Suspense fallback={<p>در حال بارگذاری فرم استعلام…</p>}><ContactForm /></Suspense>
      </div>
    </main>
  );
}
