export const metadata = { alternates: { canonical: "/" } };
import Image from "next/image";
import { SITE_URL } from "@/lib/site";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import VideoHero from "@/components/VideoHero";
import { parts, imageUrl } from "@/lib/catalog";
import WordReveal from "@/components/WordReveal";
import CategoryGrid from "@/components/CategoryGrid";
import ClientLogos from "@/components/ClientLogos";
import ServicesTeaser from "@/components/ServicesTeaser";
import TrustStrip from "@/components/TrustStrip";
import WhyUs from "@/components/WhyUs";


const processSteps = [
  "جوشکاری تخصصی",
  "ماشینکاری دقیق",
  "سنگ‌زنی و لپینگ",
  "آبکاری الکترولس نیکل",
  "کنترل ابعادی",
  "کنترل کیفیت نهایی",
];

export default async function Home() {
  const latestParts = parts.slice(0, 6);

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "گیتی صنعت بزرگمهر",
    url: SITE_URL,
    logo: SITE_URL + "/images/logo.jpg",
    telephone: "+985135411062",
    email: "gitisanat.bozorgmehr@gmail.com",
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      {/* بخش بالای صفحه با ویدیو */}
                  <VideoHero>
        <span
          className="animate-word inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur motion-reduce:animate-none"
          style={{ animationDelay: "800ms" }}
        >
          <span className="h-2 w-2 rounded-full bg-brand-300" />
          عضو فهرست بلند سازندگان و تأمین‌کنندگان مجاز نفت و گاز (AVL)        </span>

        <h1 className="mt-15 max-w-4xl text-4xl font-extrabold leading-[1.4] text-shadow-lg md:text-6xl">       
             <WordReveal
            text="ساخت و بازسازی قطعات حساس"
            start={1300}
            step={110}
          />
          <span className="mt-2 block text-brand-300">
            <WordReveal
              text="صنایع نفت، گاز و پتروشیمی"
              start={1300 + 5 * 110}
              step={110}
            />
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-white/90 text-shadow-lg md:text-lg">
          <WordReveal
            text="از طراحی و مهندسی معکوس تا ماشین‌کاری دقیق؛ ساخت قطعات حساس از فولادهای آلیاژی و سوپرآلیاژها، برای کاهش وابستگی صنایع کشور به واردات."
            start={2400}
            step={45}
          />
        </p>

        <div
          className="animate-word mt-10 flex flex-wrap gap-4 motion-reduce:animate-none"
          style={{ animationDelay: "3400ms" }}
        >
          <Link
            href="/parts"
            className="group inline-flex items-center gap-3 rounded bg-brand-300 px-8 py-4 font-bold text-brand-900 transition hover:bg-white"
          >
            مشاهده قطعات
            <span className="transition group-hover:-translate-x-1">←</span>
          </Link>
          <Link
            href="/contact"
            className="rounded border border-white/40 bg-white/10 px-8 py-4 text-white backdrop-blur transition hover:bg-white/20"
          >
            درخواست استعلام
          </Link>
        </div>
      </VideoHero>
      <TrustStrip />

     <CategoryGrid />
     <ServicesTeaser />

      {/* قطعات */}
      {latestParts.length > 0 && (
        <section className="bg-gray-50 px-6 py-24">
          <div className="mx-auto max-w-6xl">
                        <Reveal>
              <div className="flex justify-end">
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
                      <div className="relative aspect-[4/3] bg-gray-100">
                        {src && (
                          <Image
                            src={src}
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
              خط تخصصی اورهال و بازسازی توپی شیر توپی تا سایز ۵۶ اینچ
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
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
      <WhyUs />
      <ClientLogos />
      {/* دعوت به استعلام */}
      <section className="px-6 py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-brand-900">
            قطعه‌ی مورد نیاز خود را برایمان بفرستید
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