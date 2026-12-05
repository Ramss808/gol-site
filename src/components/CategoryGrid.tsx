import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { productCategories } from "@/lib/categories";
export default function CategoryGrid() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-3xl font-bold text-brand-900">
            دسته‌بندی محصولات
          </h2>
          <p className="mt-2 text-gray-600">
            برای دیدن اجزای هر دسته و درخواست استعلام، روی آن کلیک کنید.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((c, i) => (
            <Reveal key={c.slug}>
              <Link
                href={`/categories/${c.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-linear-to-br from-brand-700 to-brand-900 text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="absolute right-4 top-2 select-none text-8xl font-extrabold text-white/10"
                  >
                    {(i + 1).toLocaleString("fa-IR")}
                  </span>
                )}

                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-bold leading-7">{c.title}</h3>
                  <p dir="ltr" className="mt-1 text-right text-xs text-white/60">
                    {c.englishTitle}
                  </p>
                  <span className="mt-3 inline-block text-sm text-brand-300 opacity-0 transition duration-300 group-hover:opacity-100">
                    مشاهده ←
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}