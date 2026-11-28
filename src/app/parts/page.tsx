import Image from "next/image";
import Link from "next/link";
import { parts } from "@/data/parts";
export const metadata = { title: "تماس با ما" };
export default function PartsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">قطعات</h1>
      <p className="mt-2 text-gray-600">
        نمونه‌ای از قطعاتی که طراحی، ساخت و بازسازی می‌کنیم.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {parts.map((part) => (
          <Link
            key={part.slug}
            href={`/parts/${part.slug}`}
            className="overflow-hidden rounded border hover:shadow-lg"
          >
            <div className="relative aspect-[4/3] bg-gray-100">
              {part.image && (
                <Image
                  src={part.image}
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
        ))}
      </div>
    </main>
  );
}