import Image from "next/image";
import { getPayloadClient, imageUrl, type MachineDoc } from "@/lib/payload";

export const metadata = { title: "ماشین‌آلات" };
export const dynamic = "force-dynamic";

export default async function MachinesPage() {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "machines",
    limit: 200,
    sort: "createdAt",
  });
  const machines = docs as unknown as MachineDoc[];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">ماشین‌آلات</h1>
      <p className="mt-2 text-gray-600">
        مجموعه‌ای از ماشین‌آلات پیشرفته برای ساخت و بازسازی قطعات صنعتی.
      </p>

      {machines.length === 0 && (
        <p className="mt-10 text-gray-500">هنوز دستگاهی ثبت نشده است.</p>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {machines.map((machine) => {
          const src = imageUrl(machine.image);
          return (
            <div key={machine.id} className="overflow-hidden rounded border">
              <div className="relative aspect-[4/3] bg-gray-100">
                {src && (
                  <Image
                    src={src}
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
          );
        })}
      </div>
    </main>
  );
}