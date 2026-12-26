import Image from "next/image";
import Link from "next/link";
import { getParts, imageUrl } from "@/lib/catalog";
import CategoryGrid from "@/components/CategoryGrid";
export const metadata = { description: "قطعات پمپ، شیرآلات، کوپلینگ، سیستم‌های آب‌بندی، فنر و ساخت سفارشی بر اساس نقشه و نمونه.", alternates: { canonical: "/parts" }, title: "قطعات" };

export default async function PartsPage() {
  const parts = await getParts();
  const sortedParts = [...parts].sort((a, b) => a.name.localeCompare(b.name, "fa"));

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">قطعات</h1>
      <p className="mt-2 text-gray-600">
        نمونه‌ای از قطعاتی که طراحی، ساخت و بازسازی می‌کنیم.
      </p>
      <CategoryGrid heading={false} />
      {sortedParts.length > 0 && <h2 className="mt-12 text-2xl font-bold">نمونه قطعات</h2>}
      <Link href="/contact" className="mt-8 inline-block rounded-lg bg-brand-700 px-5 py-3 text-white">استعلام ساخت قطعه سفارشی ←</Link>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedParts.map((part) => {
          const src = imageUrl(part.image);
          return (
            <Link
              key={part.slug}
              href={`/parts/${part.slug}`}
              className="overflow-hidden rounded border hover:shadow-lg"
            >
              <div className={src ? "relative aspect-[4/3] bg-gray-100" : "hidden"}>
                {src && (
                  <Image
                    src={src}
                    alt={part.name}
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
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
