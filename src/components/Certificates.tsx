"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const credentials: { id: string; title: string; description: string; reference?: string }[] = [
  { id: "iso-9001", title: "ISO 9001:2015", description: "سیستم مدیریت کیفیت", reference: "4797252" },
  { id: "iso-45001", title: "ISO 45001:2018", description: "سیستم مدیریت ایمنی و بهداشت شغلی", reference: "4797263" },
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

const number = new Intl.NumberFormat("fa-IR");

export default function Certificates() {
  const track = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ first: 0, last: 1 });

  useEffect(() => {
    const row = track.current!;
    const update = () => {
      const firstCard = row.children[0].getBoundingClientRect();
      const step = firstCard.right - row.children[1].getBoundingClientRect().right;
      if (step <= 0) return;
      const visible = Math.round((row.clientWidth - firstCard.width) / step) + 1;
      const first = Math.max(0, Math.min(credentials.length - visible, Math.round(-row.scrollLeft / step)));
      const last = first + visible;
      setRange(prev => prev.first === first && prev.last === last ? prev : { first, last });
    };
    const observer = new ResizeObserver(update);
    observer.observe(row);
    observer.observe(row.children[0]);
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  function move(delta: number) {
    const row = track.current!;
    const card = row.children[range.first + delta];
    if (!card) return;
    row.scrollBy({ left: card.getBoundingClientRect().right - row.getBoundingClientRect().right });
  }

  return (
    <section id="certificates" dir="rtl" aria-labelledby="cert-title" className="scroll-mt-24 bg-[#f1f6f3]">
      <div className="mx-auto max-w-[76rem] px-5 py-10 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="cert-title" className="text-xl font-black text-brand-900 sm:text-2xl">گواهینامه‌ها و عضویت‌ها</h2>
          <div className="flex items-center gap-2">
            <span aria-live="polite" aria-atomic="true" className="me-2 text-sm font-bold text-brand-700">
              {number.format(range.first + 1)}
              {range.last > range.first + 1 && ` تا ${number.format(range.last)}`}
              {" از "}{number.format(credentials.length)}
            </span>
            {[-1, 1].map(delta => (
              <button key={delta} type="button" aria-controls="cert-track"
                aria-label={delta === 1 ? "گواهی بعدی" : "گواهی قبلی"}
                disabled={delta === 1 ? range.last === credentials.length : range.first === 0}
                onClick={() => move(delta)}
                className="grid size-11 place-items-center rounded-full bg-[#092d28] text-white transition-colors enabled:hover:bg-[#14614b] disabled:cursor-default disabled:bg-[#dce8e1] disabled:text-[#648178]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={delta === 1 ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7"} />
                </svg>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-sm leading-7 text-gray-600">دامنهٔ گواهینامه‌های ایزو شامل طراحی و ساخت قطعات صنایع نفت، گاز، پتروشیمی و فولاد است.</p>
        <div id="cert-track" ref={track} aria-label="تصاویر گواهینامه‌ها" role="group"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-5 motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {credentials.map(({ id, title, description, reference }) => (
            <a key={id} href={`/images/${id}.jpg`} target="_blank" rel="noopener"
              className="group relative flex min-w-0 shrink-0 basis-full snap-start snap-always flex-col rounded-2xl border border-[#d3e3d9] bg-white p-3 transition hover:border-brand-700 hover:shadow-md sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]">
              <div className="relative h-48 rounded-xl bg-[#f6f8f6]">
                <Image src={`/images/${id}.jpg`} fill alt="" sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 350px"
                  className="object-contain p-3 drop-shadow-md motion-safe:transition-transform motion-safe:group-hover:scale-105" />
                <span className="absolute start-3 top-3 grid size-8 place-items-center rounded-full border border-[#d3e3d9] bg-white text-brand-700 group-hover:bg-[#bbeb91]" aria-hidden="true">↗</span>
              </div>
              <div className="px-2 pt-4 pb-2">
                <h3 className="font-black leading-7 text-brand-900"><bdi>{title}</bdi></h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">{description}</p>
                {reference && <p className="mt-1 text-xs leading-6 text-gray-600">مرجع <bdi>{reference}</bdi> · انقضا <time dateTime="2028-02-17">۱۷ فوریهٔ ۲۰۲۸</time></p>}
                <span className="sr-only">مشاهدهٔ تصویر گواهی در زبانهٔ جدید</span>
              </div>
            </a>
          ))}
        </div>
        <div aria-hidden="true" className="relative mx-auto h-1 w-full max-w-48 overflow-hidden rounded-full bg-[#d6e5dc]">
          <div className="absolute h-full rounded-full bg-[#14614b] motion-safe:transition-all"
            style={{ right: `${100 * range.first / credentials.length}%`, width: `${100 * (range.last - range.first) / credentials.length}%` }} />
        </div>
        <p className="mt-4 text-xs leading-6 text-gray-600">برای حفظ حریم خصوصی، بخشی از مشخصات فردی در تصاویر گواهی‌ها پوشانده شده است.</p>
      </div>
    </section>
  );
}
