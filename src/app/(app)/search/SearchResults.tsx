"use client";

import Link from "next/link";
import { categories } from "@/lib/categories";
import { use } from "react";
import { useSearchParams } from "next/navigation";
import { searchIndex, normalize, findServices } from "@/lib/search-index";

export default function SearchResults() {
  const q = (useSearchParams().get("q") ?? "").slice(0, 100);
  const query = normalize(q);
  const ready = query.length >= 2;

  const index = ready ? use(searchIndex()) : null;
  const matches = (item: { name: string; summary: string; description?: string | null }) =>
    normalize([item.name, item.summary, item.description].join(" ")).includes(query);
  const articles = index?.articles?.filter(matches).slice(0, 50) ?? [];
  const parts = index?.parts.filter(matches).slice(0, 50) ?? [];
  const machines = index?.machines.filter(matches).slice(0, 50) ?? [];

  const matchedCategories = ready
    ? categories.filter((c) =>
        normalize([c.title, c.englishTitle, ...c.items].join(" ")).includes(
          query
        )
      )
    : [];

  const services = ready ? findServices(query) : [];
  const total = articles.length + services.length + parts.length + machines.length + matchedCategories.length;

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">جستجو</h1>

      <form action="/search" method="get" role="search" className="mt-6">
        <input
          type="search"
          name="q" aria-label="جستجو در سایت"
          defaultValue={q}
          placeholder="جستجوی قطعه، دستگاه، خدمات یا مقاله..."
          className="w-full rounded-full border border-gray-300 px-5 py-3 focus:border-brand-700 focus:outline-none"
        />
      </form>

      {!ready && (
        <p className="mt-8 text-gray-500">
          حداقل دو حرف بنویسید و اینتر را بزنید.
        </p>
      )}

      {ready && !index && <p className="mt-8" role="status">جستجو در دسترس نیست. <Link href="/parts" className="underline">مشاهدهٔ قطعات</Link></p>}

      {ready && index && total === 0 && (
        <div className="mt-8 rounded border p-6">
          <p className="text-gray-700">
            نتیجه‌ای برای «{q}» پیدا نشد. اگر دنبال قطعه‌ی خاصی هستید، نقشه یا
            مشخصات آن را برای ما بفرستید.
          </p>
          <Link
            href={`/contact?part=${encodeURIComponent(q)}`}
            className="mt-4 inline-block rounded bg-brand-700 px-6 py-3 text-white hover:bg-brand-900"
          >
            درخواست استعلام
          </Link>
        </div>
      )}

      {matchedCategories.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-brand-900">دسته‌ها</h2>
          <ul className="mt-4 space-y-3">
            {matchedCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={c.slug === "materials" ? "/materials" : c.slug === "coating" ? "/services" : `/categories/${c.slug}`}
                  className="block rounded-lg border border-brand-300/60 bg-brand-300/25 p-4 transition hover:bg-brand-300/50"
                >
                  <span className="font-bold text-brand-900">{c.title}</span>
                  <span className="mt-1 block text-sm text-gray-500" dir="ltr">
                    {c.englishTitle}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {services.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold">خدمات</h2>
          <ul className="mt-4 space-y-3">
            {services.map(service => (
              <li key={service}>
                <Link href="/services" className="block rounded-lg border p-4 hover:bg-gray-50">{service} ←</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {articles.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold">مقالات تخصصی</h2>
          {articles.map(a => (
            <Link key={a.slug} href={"/articles/" + a.slug} className="mt-4 block rounded-lg border p-4 hover:bg-gray-50">
              <strong className="text-brand-900">{a.name}</strong>
              <p className="mt-2 text-sm leading-7">{a.summary}</p>
            </Link>
          ))}
        </section>
      )}

      {parts.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-brand-900">قطعات</h2>
          <ul className="mt-4 space-y-3">
            {parts.map((part) => (
              <li key={part.slug}>
                <Link
                  href={`/parts/${part.slug}`}
                  className="block rounded-lg border border-brand-300/60 bg-brand-300/25 p-4 transition hover:bg-brand-300/50"
                >
                  <span className="font-bold text-brand-900">{part.name}</span>
                  <span className="mt-1 block text-sm text-gray-600">
                    {part.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {machines.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-brand-900">ماشین‌آلات</h2>
          <ul className="mt-4 space-y-3">
            {machines.map((machine) => (
              <li key={machine.id}>
                <Link
                  href="/machines"
                  className="block rounded-lg border border-brand-300/60 bg-brand-300/25 p-4 transition hover:bg-brand-300/50"
                >
                  <span className="font-bold text-brand-900">
                    {machine.name}
                  </span>
                  <span className="mt-1 block text-sm text-gray-600">
                    {machine.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
