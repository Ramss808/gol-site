import Link from "next/link";
import Reveal from "@/components/Reveal";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="40"
      height="40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

const features = [
  {
    title: "اعتبار فنی",
    text: "عضویت در فهرست بلند سازندگان صنعت نفت، گاز و پتروشیمی و سابقه‌ی همکاری با پالایشگاه‌ها و صنایع بزرگ کشور.",
    icon: (
      <>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "ماشین‌آلات پیشرفته",
    text: "تراش و فرز سی‌ان‌سی، سنگ‌زنی، لپینگ و خط تخصصی بازسازی توپی شیر تا سایز ۵۶ اینچ.",
    icon: (
      <>
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M17 18h1" />
        <path d="M12 18h1" />
        <path d="M7 18h1" />
      </>
    ),
  },
  {
    title: "کنترل کیفیت",
    text: "کنترل ابعادی و بازرسی در تمام مراحل، از انتخاب مواد اولیه تا آزمون نهایی.",
    icon: (
      <>
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </>
    ),
  },
  {
    title: "راهکار مهندسی و تحویل به‌موقع",
    text: "مشاوره‌ی فنی در انتخاب متریال و فرایند ساخت، با تعهد به تحویل در زمان مقرر.",
    icon: (
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    ),
  },
];

export default function WhyUs() {
  return (
    <section className="bg-brand-900 px-6 py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
        <Reveal className="rounded-2xl bg-brand-300 p-8 text-brand-900">
          <h2 className="text-2xl font-bold leading-9">
            چرا گیتی صنعت بزرگمهر؟
          </h2>
          <div className="mt-4 h-1 w-16 rounded bg-brand-900" />
          <p className="mt-6 leading-8">
            از سال ۱۴۰۰ با هدف بومی‌سازی و تأمین قطعات تخصصی صنایع نفت، گاز،
            پتروشیمی، فولاد و نیروگاهی کار می‌کنیم. تمام مراحل، از طراحی و
            انتخاب مواد اولیه تا ماشین‌کاری، عملیات تکمیلی، کنترل کیفیت و
            تحویل، با دقت و نظارت کامل انجام می‌شود.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block rounded bg-brand-900 px-6 py-3 font-bold text-white transition hover:bg-brand-700"
          >
            درباره‌ی ما
          </Link>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-2">
          {features.map((f) => (
            <Reveal key={f.title}>
              <div className="flex gap-5">
                <span className="shrink-0 text-brand-300">
                  <Icon>{f.icon}</Icon>
                </span>
                <div>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <div className="mt-2 h-px w-full bg-white/20" />
                  <p className="mt-3 leading-8 text-white/75">{f.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}