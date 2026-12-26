import CatalogTrail from "@/components/CatalogTrail";
import OrderGuide from "@/components/OrderGuide";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, productCategories } from "@/lib/categories";
import { getParts, imageUrl } from "@/lib/catalog";


export function generateStaticParams() {
  return productCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const item = getCategory(category);
  if (!item) return {};
  return { title: item.title, description: item.description, alternates: { canonical: `/categories/${item.slug}` } };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category || !productCategories.some((item) => item.slug === slug)) notFound();

  const categoryParts = (await getParts()).filter((part) => part.category === slug);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <CatalogTrail steps={[{ name: category.title, href: "/categories/" + slug }]} />
      <h1 className="mt-4 text-3xl font-bold text-brand-900">
        {category.title}
      </h1>
      <p className="mt-1 text-right text-gray-500" dir="ltr">
        {category.englishTitle}
      </p>

      <p className="mt-5 max-w-3xl leading-8 text-gray-700">{category.description}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {category.items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 rounded-lg border border-brand-300/60 bg-brand-300/25 p-4"
          >
            <span className="text-brand-700">✓</span>
            <span className="flex-1">{item}</span>
            <Link
              href={`/contact?part=${encodeURIComponent(item)}`}
              className="shrink-0 py-2 font-bold text-brand-700 underline underline-offset-4"
              aria-label={`استعلام ${item}`}
            >استعلام</Link>
          </li>
        ))}
      </ul>

      <OrderGuide topic={slug} name={category.title} />

      {categoryParts.length > 0 && (
        <>
          <h2 className="mt-16 text-2xl font-bold text-brand-900">
            نمونه قطعات این دسته
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categoryParts.map((part) => {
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
                    <h3 className="font-bold text-brand-900">{part.name}</h3>
                    <p className="mt-1 text-sm text-gray-600">{part.summary}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}

      {categoryParts.length > 0 || !["pump-parts", "precision-parts"].includes(slug) ? <Link
        href={`/contact?part=${encodeURIComponent(category.title)}`}
        className="mt-12 inline-block rounded bg-brand-700 px-6 py-3 text-white hover:bg-brand-900"
      >
        استعلام این گروه از قطعات ←
      </Link> : null}
    </main>
  );
}
