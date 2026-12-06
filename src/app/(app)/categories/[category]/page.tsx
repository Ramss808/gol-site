import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory } from "@/lib/categories";
import { getPayloadClient, imageUrl, type PartDoc } from "@/lib/payload";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return { title: getCategory(category)?.title };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "parts",
    where: { category: { equals: slug } },
    limit: 100,
    sort: "name",
  });
  const parts = docs as unknown as PartDoc[];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <Link href="/parts" className="text-brand-700 hover:underline">
        ← همه‌ی قطعات
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-brand-900">
        {category.title}
      </h1>
      <p className="mt-1 text-gray-500" dir="ltr">
        {category.englishTitle}
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {category.items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 rounded-lg border border-brand-300/60 bg-brand-300/25 p-4"
          >
            <span className="text-brand-700">✓</span>
            {item}
          </li>
        ))}
      </ul>

      {parts.length > 0 && (
        <>
          <h2 className="mt-16 text-2xl font-bold text-brand-900">
            نمونه قطعات این دسته
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                    <h3 className="font-bold text-brand-900">{part.name}</h3>
                    <p className="mt-1 text-sm text-gray-600">{part.summary}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}

      <Link
        href="/contact"
        className="mt-12 inline-block rounded bg-brand-700 px-6 py-3 text-white hover:bg-brand-900"
      >
        درخواست استعلام
      </Link>
    </main>
  );
}