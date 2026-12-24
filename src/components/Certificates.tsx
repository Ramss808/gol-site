import Image from "next/image";

const certificates = [
  { code: "9001", edition: "2015", label: "سیستم مدیریت کیفیت", reference: "4797252" },
  { code: "45001", edition: "2018", label: "سیستم مدیریت ایمنی و بهداشت شغلی", reference: "4797263" },
];

const credentials = [
  { id: "mashhad-mold", title: "عضویت در کانون قالب‌سازان مشهد", description: "عضویت اصلی گیتی صنعت بزرگمهر با شمارهٔ ۱۰۸۷" },
  { id: "training-01", title: "آشنایی با پنوماتیک (P111)", description: "کاربرد هوای فشرده در مدارهای صنعتی" },
  { id: "training-02", title: "طراحی برای ساخت و مونتاژ (DFM/DFA)", description: "ساده‌سازی ساخت قطعات و اتصال آن‌ها به یکدیگر" },
  { id: "training-03", title: "مدیریت پروژه، سطح یک", description: "برنامه‌ریزی و پیگیری مراحل اجرای پروژه" },
  { id: "training-04", title: "برنامه‌نویسی ماشین‌های CNC، سطح یک", description: "نوشتن دستورهای حرکت ابزار در ماشین‌کاری" },
  { id: "training-05", title: "مدل‌سازی پیشرفته با Pro/Engineer", description: "طراحی سه‌بعدی قطعات و مجموعه‌های مکانیکی" },
  { id: "training-06", title: "طراحی و مدل‌سازی با SolidWorks", description: "تبدیل طرح دوبعدی به مدل سه‌بعدی قطعه" },
  { id: "training-07", title: "روش‌های خطاناپذیری", description: "پیشگیری از اشتباه در ساخت و مونتاژ قطعات" },
  { id: "training-08", title: "تحلیل سیستم‌های اندازه‌گیری (MSA)", description: "بررسی تکرارپذیری و دقت نتایج اندازه‌گیری" },
  { id: "training-09", title: "مهندسی معکوس", description: "استخراج ابعاد و هندسهٔ قطعه از روی نمونه" },
  { id: "training-10", title: "طراحی گیج و فیکسچرهای کنترلی", description: "طراحی ابزار نگهداری و کنترل ابعاد قطعه" },
  { id: "training-11", title: "محاسبهٔ نرخ ارزش افزوده", description: "سنجش ارزش ایجادشده در فرایند تولید" },
  { id: "training-12", title: "مبانی و الزامات ISO/TS", description: "آشنایی با الزامات مدیریت کیفیت در صنعت خودرو" },
  { id: "training-13", title: "طراحی آزمایش (DOE)", description: "بررسی اثر متغیرهای فرایند بر کیفیت محصول" },
];

export default function Certificates() {
  return (
    <section id="certificates" aria-labelledby="iso-title" className="scroll-mt-24 bg-[#f1f6f3]">
      <div className="mx-auto grid max-w-[76rem] gap-6 px-5 py-10 md:px-8 xl:grid-cols-[17rem_1fr] xl:items-center">
        <div>
          <h2 id="iso-title" className="text-2xl font-black text-brand-900">گواهینامه‌ها و عضویت‌ها</h2>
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
        <div className="grid gap-4 md:grid-cols-2 xl:col-span-2">
          {credentials.map(({ id, title, description }) => (
            <a key={id} href={`/images/${id}.jpg`} target="_blank" rel="noopener"
              aria-label={`مشاهده گواهی ${title} در زبانه جدید`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#d3e3d9] bg-white p-4 transition hover:border-brand-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-brand-700 sm:p-5">
              <div>
                <h3 className="font-black leading-7 text-brand-900">{title}</h3>
                <p className="my-2 text-sm leading-6 text-gray-600">{description}</p>
                <span className="text-sm font-bold text-brand-700 group-hover:underline">مشاهده گواهی ↗</span>
              </div>
              <div className="relative h-28 w-[32%] max-w-32 shrink-0">
                <Image src={`/images/${id}.jpg`} fill alt="" sizes="(max-width: 480px) 28vw, 128px"
                  className="object-contain drop-shadow-sm motion-safe:transition-transform motion-safe:group-hover:scale-105" />
              </div>
            </a>
          ))}
          <p className="text-xs leading-6 text-gray-600 md:col-span-2">برای حفظ حریم خصوصی، بخشی از مشخصات فردی در تصاویر گواهی‌ها پوشانده شده است.</p>
        </div>
      </div>
    </section>
  );
}
