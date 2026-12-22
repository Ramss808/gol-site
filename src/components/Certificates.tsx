import Image from "next/image";

const certificates = [
  { code: "9001", edition: "2015", label: "سیستم مدیریت کیفیت", reference: "4797252" },
  { code: "45001", edition: "2018", label: "سیستم مدیریت ایمنی و بهداشت شغلی", reference: "4797263" },
];

export default function Certificates() {
  return (
    <section id="certificates" aria-labelledby="iso-title" className="scroll-mt-24 bg-[#f1f6f3]">
      <div className="mx-auto grid max-w-[76rem] gap-6 px-5 py-10 md:px-8 xl:grid-cols-[17rem_1fr] xl:items-center">
        <div>
          <h2 id="iso-title" className="text-2xl font-black text-brand-900">گواهینامه‌های شرکت</h2>
          <p className="mt-2 text-sm leading-7 text-gray-600">دامنهٔ گواهینامه‌ها شامل طراحی و ساخت قطعات صنایع نفت، گاز، پتروشیمی و فولاد است.</p>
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
      </div>
    </section>
  );
}
