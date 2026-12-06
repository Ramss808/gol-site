import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPayloadClient, imageUrl, type PartDoc } from "@/lib/payload";

export const dynamic = "force-dynamic";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "parts",
    where: { slug: { equals: slug } },
    limit: 1,
  });
  const part = docs[0] as PartDoc | undefined;
  if (!part) return {};
  return { title: part.name, description: part.summary };
}
export default async function PartPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "parts",
    where: { slug: { equals: slug } },
    limit: 1,
  });
  const part = docs[0] as unknown as PartDoc | undefined;

  if (!part) notFound();

  const src = imageUrl(part.image);

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link href="/parts" className="text-brand-700 hover:underline">
        ← بازگشت به قطعات
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-brand-900">{part.name}</h1>

      <div className="relative mt-6 aspect-[4/3] bg-gray-100">
        {src && (
          <Image src={src} alt={part.name} fill className="object-cover" />
        )}
      </div>

      <p className="mt-6 leading-8 text-gray-700">{part.summary}</p>

      {part.description && (
        <p className="mt-4 whitespace-pre-line leading-8 text-gray-700">
          {part.description}
        </p>
      )}

      {part.specs && part.specs.length > 0 && (
        <table className="mt-8 w-full border text-right">
          <tbody>
            {part.specs.map((spec, i) => (
              <tr key={spec.id ?? i} className="border-b">
                <th className="w-1/3 bg-gray-50 p-3 font-bold text-brand-900">
                  {spec.label}
                </th>
                <td className="p-3">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Link
        href={`/contact?part=${encodeURIComponent(part.name)}`}
      >
        درخواست استعلام این قطعه
      </Link>
    </main>
  );
}