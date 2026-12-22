import Certificates from "@/components/Certificates";
export const metadata = { alternates: { canonical: "/" } };
import Image from "next/image";
import { SITE_URL } from "@/lib/site";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import VideoHero from "@/components/VideoHero";
import { getParts, imageUrl } from "@/lib/catalog";

import CategoryGrid from "@/components/CategoryGrid";
import ClientLogos from "@/components/ClientLogos";
import ServicesTeaser from "@/components/ServicesTeaser";
import TrustStrip from "@/components/TrustStrip";
import WhyUs from "@/components/WhyUs";


const processSteps = [
  "جوشکاری تخصصی",
  "ماشین‌کاری دقیق",
  "سنگ‌زنی و لپینگ",
  "آبکاری الکترولس نیکل",
  "کنترل ابعادی",
  "کنترل کیفیت نهایی",
];

export default async function Home() {
  const parts = await getParts();
  const latestParts = parts.slice(0, 6);

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "گیتی صنعت بزرگمهر",
    url: SITE_URL,
    logo: SITE_URL + "/images/logo.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "شهرک صنعتی توس، فاز ۳، کارگاهی ۳۱۲",
      addressLocality: "مشهد",
      addressCountry: "IR",
    },
    telephone: "+985135411062",
    email: "gitisanat.bozorgmehr@gmail.com",
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      {/* بخش بالای صفحه با ویدیو */}
      <VideoHero>
        <Link className="credential" href="/about#avl">
          <bdi dir="ltr">AVL</bdi>
          <span>عضو فهرست بلند سازندگان صنعت نفت و گاز</span>
        </Link>
        <h1>ساخت و بازسازی قطعات حساس<br /><span>صنایع نفت، گاز و پتروشیمی</span></h1>
        <p className="intro">در کارگاه گیتی صنعت بزرگمهر در مشهد، قطعات پمپ و شیرآلات صنعتی را بر اساس نقشه یا نمونه شما می‌سازیم.</p>
        <div className="actions">
          <Link href="/contact">درخواست استعلام <span aria-hidden>←</span></Link>
          <Link href="/parts">مشاهده قطعات</Link>
        </div>
      </VideoHero>
      <TrustStrip />
      <Certificates />

      <CategoryGrid />
      <ServicesTeaser />

      {/* قطعات */}
      {latestParts.length > 0 && (
        <section className="bg-gray-50 px-6 py-24">
          <div className="mx-auto max-w-6xl">
                        <Reveal>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">نمونه قطعات</h2>
                <Link href="/parts" className="text-brand-700 hover:underline">
                  همه‌ی قطعات ←
                </Link>
              </div>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {latestParts.map((part) => {
                const src = imageUrl(part.image);
                return (
                  <Reveal key={part.slug}>
                    <Link
                      href={`/parts/${part.slug}`}
                      className="group block overflow-hidden rounded-lg border bg-white transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className={src ? "relative aspect-[4/3] bg-gray-100" : "hidden"}>
                        {src && (
                          <Image
                            src={src}
                            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
                            alt={part.name}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-105"
                          />
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-brand-900">
                          {part.name}
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                          {part.summary}
                        </p>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* پروژه‌ی شاخص */}
      <section className="relative overflow-hidden bg-brand-900 px-6 py-24 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-0 select-none text-[22rem] font-bold leading-none text-white/5"
        >
          ۵۶
        </div>
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <p className="text-brand-300">پروژه‌ی شاخص</p>
            <h2 className="mt-2 max-w-2xl text-3xl font-bold leading-[1.5]">
              خط تخصصی بازسازی توپی شیرهای صنعتی تا سایز ۵۶ اینچ
            </h2>
            <p className="mt-6 max-w-3xl leading-8 text-brand-300">
              این خط با هدف افزایش عمر مفید تجهیزات و کاهش هزینه‌ی تعمیرات و
              تأمین قطعات راه‌اندازی شده است. تا امروز بیش از ۱۷ توپی در
              سایزهای ۴۸ و ۵۶ اینچ بازسازی، تست و تحویل شده است.
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-center gap-4 rounded border border-white/15 p-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-300 font-bold text-brand-900">
                    {(i + 1).toLocaleString("fa")}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            {parts.some((part) => part.slug === "ball-valve-ball") && (
              <Link className="mt-6 inline-block text-brand-300 underline underline-offset-4" href="/parts/ball-valve-ball">
                راهنمای استعلام بازسازی توپی بال ولو ←
              </Link>
            )}
          </Reveal>
        </div>
      </section>
      <WhyUs />
      <ClientLogos />
      {/* دعوت به استعلام */}
      <section className="px-6 py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-brand-900">
            برای ساخت قطعه استعلام بگیرید
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            نقشه، نمونه یا مشخصات فنی قطعه را ارسال کنید تا کارشناسان ما بررسی
            و پاسخ دهند.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded bg-brand-700 px-8 py-3 font-bold text-white transition hover:bg-brand-900"
          >
            درخواست استعلام
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
