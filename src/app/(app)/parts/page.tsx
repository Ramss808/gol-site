import Image from "next/image";
import Link from "next/link";
import { getPayloadClient, imageUrl, type PartDoc } from "@/lib/payload";
import { productCategories } from "@/lib/categories";
export const metadata = { title: "قطعات" };
export const dynamic = "force-dynamic";

export default async function PartsPage() {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "parts",
    limit: 200,
    sort: "name",
  });
  const parts = docs as unknown as PartDoc[];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">قطعات</h1>
      <p className="mt-2 text-gray-600">
        نمونه‌ای از قطعاتی که طراحی، ساخت و بازسازی می‌کنیم.
      </p>
            <div className="mt-6 flex flex-wrap gap-2">
        {productCategories.map((c) => (
          <Link
            key={c.slug}
            href={`/categories/${c.slug}`}
            className="rounded-full border border-brand-300/60 bg-brand-300/25 px-4 py-1.5 text-sm text-brand-900 transition hover:bg-brand-300/60"
          >
            {c.title}
          </Link>
        ))}
      </div>
      {parts.length === 0 && (
        <p className="mt-10 text-gray-500">هنوز قطعه‌ای ثبت نشده است.</p>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {parts.map((part) => {
          const src = imageUrl(part.image);
          return (
            <Link
              key={part.slug}
              href={`/parts/${part.slug}`}
              className="overflow-hidden rounded border hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] bg-gray-100">
                {src && (
                  <Image
                    src={src}
                    alt={part.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div className="p-4">
                <h2 className="font-bold text-brand-900">{part.name}</h2>
                <p className="mt-1 text-sm text-gray-600">{part.summary}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}