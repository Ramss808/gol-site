import Link from "next/link";
import { categories } from "@/lib/categories";
import {
  getPayloadClient,
  type MachineDoc,
  type PartDoc,
} from "@/lib/payload";

export const dynamic = "force-dynamic";
export const metadata = { title: "جستجو" };

function normalize(text: string) {
  return text.replace(/ي/g, "ی").replace(/ك/g, "ک").trim().toLowerCase();
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = normalize(q);
  const ready = query.length >= 2;

  let parts: PartDoc[] = [];
  let machines: MachineDoc[] = [];

  if (ready) {
    const payload = await getPayloadClient();
    const [p, m] = await Promise.all([
      payload.find({
        collection: "parts",
        limit: 50,
        where: {
          or: [
            { name: { like: query } },
            { summary: { like: query } },
            { description: { like: query } },
          ],
        },
      }),
      payload.find({
        collection: "machines",
        limit: 50,
        where: {
          or: [{ name: { like: query } }, { summary: { like: query } }],
        },
      }),
    ]);
    parts = p.docs as unknown as PartDoc[];
    machines = m.docs as unknown as MachineDoc[];
  }

  const matchedCategories = ready
    ? categories.filter((c) =>
        normalize([c.title, c.englishTitle, ...c.items].join(" ")).includes(
          query
        )
      )
    : [];

  const total = parts.length + machines.length + matchedCategories.length;

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">جستجو</h1>

      <form action="/search" method="get" role="search" className="mt-6">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="جستجوی قطعه، دستگاه یا خدمات..."
          className="w-full rounded-full border border-gray-300 px-5 py-3 focus:border-brand-700 focus:outline-none"
        />
      </form>

      {!ready && (
        <p className="mt-8 text-gray-500">
          حداقل دو حرف بنویسید و اینتر را بزنید.
        </p>
      )}

      {ready && total === 0 && (
        <div className="mt-8 rounded border p-6">
          <p className="text-gray-700">
            نتیجه‌ای برای «{q}» پیدا نشد. اگر دنبال قطعه‌ی خاصی هستید، نقشه یا
            مشخصات آن را برای ما بفرستید.
          </p>
          <Link
            href="/contact"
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
                  href={`/categories/${c.slug}`}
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