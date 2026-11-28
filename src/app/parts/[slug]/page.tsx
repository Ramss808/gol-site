import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { parts } from "@/data/parts";
export const instant = false;
export function generateStaticParams() {
  return parts.map((part) => ({ slug: part.slug }));
}
export default async function PartPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const part = parts.find((p) => p.slug === slug);

  if (!part) notFound();

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link href="/parts" className="text-brand-700 hover:underline">
        ← بازگشت به قطعات
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-brand-900">{part.name}</h1>
      <div className="relative mt-6 aspect-[4/3] bg-gray-100">
        {part.image && (
          <Image
            src={part.image}
            alt={part.name}
            fill
            className="object-cover"
          />
        )}
      </div>
      <p className="mt-6 leading-8 text-gray-700">{part.summary}</p>
      <Link
        href="/contact"
        className="mt-8 inline-block rounded bg-brand-700 px-6 py-3 text-white hover:bg-brand-900"
      >
        درخواست استعلام این قطعه
      </Link>
    </main>
  );
}