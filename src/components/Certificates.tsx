import Image from "next/image";

const certificates = [
  { code: "9001", edition: "2015", label: "سیستم مدیریت کیفیت", reference: "4797252" },
  { code: "45001", edition: "2018", label: "سیستم مدیریت ایمنی و بهداشت شغلی", reference: "4797263" },
];

const courses = [
  "آشنایی با پنوماتیک (P111)",
  "طراحی برای مونتاژ و ساخت (DFA/DFM)",
  "مدیریت پروژه، سطح یک",
  "برنامه‌نویسی ماشین‌های CNC، سطح یک",
  "طراحی و مدل‌سازی پیشرفته با Pro/Engineer",
  "طراحی و مدل‌سازی با SolidWorks",
  "روش‌های خطاناپذیری",
  "تجزیه و تحلیل سیستم‌های اندازه‌گیری (MSA)",
  "مهندسی معکوس",
  "طراحی گیج و فیکسچرهای کنترلی",
  "محاسبه نرخ ارزش افزوده",
  "مبانی و الزامات ISO/TS",
  "طراحی آزمایش (DOE)",
];

export default function Certificates() {
  return (
    <section id="certificates" aria-labelledby="iso-title" className="scroll-mt-24 bg-[#f1f6f3]">
      <div className="mx-auto grid max-w-[76rem] gap-6 px-5 py-10 md:px-8 xl:grid-cols-[17rem_1fr] xl:items-center">
        <div>
          <h2 id="iso-title" className="text-2xl font-black text-brand-900">گواهینامه‌های شرکت</h2>
          <p className="mt-2 text-sm leading-7 text-gray-600">دامنهٔ گواهینامه‌های ایزو شامل طراحی و ساخت قطعات صنایع نفت، گاز، پتروشیمی و فولاد است.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {certificates.map(({ code, edition, label, reference }) => (
            <a key={code} href={`/images/iso-${code}.jpg`} target="_blank" rel="noopener"
              aria-label={`مشاهده بخشی از گواهی ISO ${code} در زبانه جدید`}
              className="group flex items-center justify-between gap-2 rounded-2xl border border-[#d3e3d9] bg-white p-4 transition hover:border-brand-700 hover:shadow-md sm:p-5">
              <div>
                <h3 className="text-xl font-black text-brand-900"><bdi dir="ltr">ISO {code}<span className="text-base font-medium text-brand-700">:{edition}</span></bdi></h3>
                <p className="mt-1 text-sm font-bold leading-6">{label}</p>
                <p className="mt-2 text-xs leading-6 text-gray-600">شماره مرجع <bdi>{reference}</bdi><br/>تاریخ انقضا <time dateTime="2028-02-17">۱۷ فوریهٔ ۲۰۲۸</time></p>
                <span className="mt-3 inline-block text-sm font-bold text-brand-700 group-hover:underline">پیش‌نمایش گواهی ↗</span>
              </div>
              <Image src={`/images/iso-${code}.jpg`} width={1130} height={986} alt="" sizes="128px"
                className="h-auto w-[32%] max-w-32 -rotate-3 border border-gray-200 shadow-md motion-safe:transition-transform motion-safe:group-hover:rotate-0" />
            </a>
          ))}
        </div>
        <div className="grid items-start gap-4 md:grid-cols-2 xl:col-span-2">
          <a href="/images/mashhad-mold.jpg" target="_blank" rel="noopener"
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#d3e3d9] bg-white p-5 hover:border-brand-700">
            <div>
              <h3 className="font-black text-brand-900">عضویت در کانون قالب‌سازان مشهد</h3>
              <p className="my-2 text-sm text-gray-600">شماره عضویت ۱۰۸۷</p>
              <span className="text-sm font-bold text-brand-700">مشاهده گواهی ↗</span>
            </div>
            <Image src="/images/mashhad-mold.jpg" width={1250} height={884} alt="" sizes="128px"
              className="h-auto w-[32%] max-w-32 border border-gray-200 shadow-md" />
          </a>
          <details className="rounded-2xl border border-[#d3e3d9] bg-white p-5">
            <summary className="cursor-pointer font-black leading-8 text-brand-900">
              گواهی‌های آموزشی هادی نظریه ثانی
              <span className="block text-sm font-medium text-gray-600">۱۳ دوره در زمینه طراحی، ساخت و مدیریت کیفیت</span>
              <span className="text-sm text-brand-700">فهرست دوره‌ها</span>
            </summary>
            <ul className="mt-4 divide-y divide-gray-100 border-t border-gray-200">
              {courses.map((title, index) => (
                <li key={title}>
                  <a href={`/images/training-${String(index + 1).padStart(2, "0")}.jpg`} target="_blank" rel="noopener"
                    className="flex justify-between gap-3 py-3 text-sm font-bold text-brand-800 hover:underline">
                    {title}<span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <p className="text-xs leading-6 text-gray-600 md:col-span-2">برای حفظ حریم خصوصی، بخشی از مشخصات فردی در تصاویر گواهی‌ها پوشانده شده است.</p>
        </div>
      </div>
    </section>
  );
}
