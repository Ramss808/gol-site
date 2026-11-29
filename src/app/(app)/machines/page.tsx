import Image from "next/image";
import { machines } from "@/data/machines";
export const metadata = { title: "ماشین‌آلات" };
export default function MachinesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">ماشین‌آلات</h1>
      <p className="mt-2 text-gray-600">
        مجموعه‌ای از ماشین‌آلات پیشرفته برای ساخت و بازسازی قطعات صنعتی.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {machines.map((machine) => (
          <div
            key={machine.name}
            className="overflow-hidden rounded border"
          >
            <div className="relative aspect-[4/3] bg-gray-100">
              {machine.image && (
                <Image
                  src={machine.image}
                  alt={machine.name}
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
        ))}
      </div>
    </main>
  );
}