import Link from "next/link";
import Image from "next/image";
import { getMachines, imageUrl } from "@/lib/catalog";

export const metadata = { description: "توانمندی‌های کارگاه گیتی صنعت بزرگمهر در مشهد برای تراش، فرز، سنگ‌زنی و بازسازی قطعات حساس صنعتی.", alternates: { canonical: "/machines" }, title: "ماشین‌آلات" };

export default async function MachinesPage() {
  const machines = await getMachines();


  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">ماشین‌آلات</h1>
      <p className="mt-2 text-gray-600">
        برای <Link href="/categories/precision-parts" className="text-brand-700 underline">استعلام ماشین‌کاری دقیق در مشهد</Link>، نقشه قطعه و تعداد مورد نیاز را ارسال کنید.
      </p>

      {machines.length === 0 && (
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <Image alt="نمای کارگاه گیتی صنعت بزرگمهر" src="/images/hero-mobile.jpg" width={960} height={540} className="h-full rounded-xl object-cover" />
          <div className="rounded-xl bg-brand-900 p-7 leading-8 text-white">
            <h2 className="text-xl font-bold text-brand-300">توانمندی‌های کارگاه</h2>
            <ul className="my-4 list-inside list-disc">
              <li>تراش و فرز CNC برای ساخت قطعات دقیق</li>
              <li>سنگ‌زنی و لپینگ برای پرداخت سطوح</li>
              <li>بازسازی توپی شیرهای صنعتی تا ۵۶ اینچ</li>
            </ul>
            <Link href="/services" className="underline">مراحل ساخت و کنترل کیفیت ←</Link>
          </div>
        </section>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {machines.map((machine) => {
          const src = imageUrl(machine.image);
          return (
            <div key={machine.id} className="overflow-hidden rounded border">
              <div className={src ? "relative aspect-[4/3] bg-gray-100" : machine.count ? "relative h-10" : "hidden"}>
                {src && (
                  <Image
                    src={src}
                    alt={machine.name}
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                    fill
                    className="object-cover"
                  />
                )}
                {machine.count && (
                  <span className="absolute right-3 top-3 rounded bg-brand-700 px-3 py-1 text-sm text-white">
                    {machine.count} دستگاه
                  </span>
                )}
              </div>
              <div className="p-4">
                <h2 className="font-bold text-brand-900">{machine.name}</h2>
                <p className="mt-1 text-sm text-gray-600">{machine.summary}</p>
              </div>
            </div>
          );
        })}
      </div>
      <Link className="inline-block rounded-lg bg-brand-700 px-5 py-3 text-white" href="/contact">ارسال نقشه برای بررسی فنی ←</Link>
    </main>
  );
}
