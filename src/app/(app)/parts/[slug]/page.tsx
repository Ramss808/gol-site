import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Flame from "@/components/Flame";
import { getCategory } from "@/lib/categories";
import { getPayloadClient, imageUrl, type PartDoc } from "@/lib/payload";

export const dynamic = "force-dynamic";

async function loadPart(slug: string) {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "parts",
    where: { slug: { equals: slug } },
    limit: 1,
  });
  return (docs[0] as PartDoc | undefined) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const part = await loadPart(slug);
  if (!part) return {};
  return { title: part.name, description: part.summary };
}

export default async function PartPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const part = await loadPart(slug);
  if (!part) notFound();

  const category = part.category ? getCategory(part.category) : undefined;
  const src = imageUrl(part.image);
  const inquiryHref = `/contact?part=${encodeURIComponent(part.name)}`;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12 md:py-16">
      <nav aria-label="مسیر صفحه" className="text-sm text-gray-500">
        <Link href="/parts" className="hover:text-brand-700">
          قطعات
        </Link>
        {category && (
          <>
            <span className="mx-2">/</span>
            <Link
              href={`/categories/${category.slug}`}
              className="hover:text-brand-700"
            >
              {category.title}
            </Link>
          </>
        )}
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-linear-to-br from-brand-700 to-brand-900">
          {src ? (
            <Image
              src={src}
              alt={part.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <Flame className="h-2/3 w-auto text-brand-300/30" />
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold leading-snug text-brand-900">
            {part.name}
          </h1>
          <p className="mt-4 leading-8 text-gray-700">{part.summary}</p>
          {part.description && (
            <p className="mt-4 whitespace-pre-line leading-8 text-gray-700">
              {part.description}
            </p>
          )}

          <div className="mt-8 rounded-xl border border-brand-300/60 bg-brand-300/25 p-6">
            <p className="font-bold leading-8 text-brand-900">
              برای دریافت قیمت و زمان تحویل، نقشه یا مشخصات قطعه را برای ما
              بفرستید.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={inquiryHref}
                className="rounded bg-brand-700 px-6 py-3 font-bold text-white transition hover:bg-brand-900"
              >
                درخواست استعلام این قطعه
              </Link>
              <a
                href="tel:05135411062"
                className="rounded border border-brand-700 px-6 py-3 text-brand-700 transition hover:bg-white"
              >
                تماس: ۰۵۱۳۵۴۱۱۰۶۲
              </a>
            </div>
          </div>
        </div>
      </div>

      {part.specs && part.specs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-brand-900">مشخصات فنی</h2>
          <table className="mt-4 w-full overflow-hidden rounded-lg border border-brand-300/60 text-right">
            <tbody>
              {part.specs.map((spec, i) => (
                <tr
                  key={spec.id ?? i}
                  className="border-b border-brand-300/40 last:border-b-0"
                >
                  <th className="w-1/3 bg-brand-300/25 p-3 font-bold text-brand-900">
                    {spec.label}
                  </th>
                  <td className="p-3">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </main>
  );
}