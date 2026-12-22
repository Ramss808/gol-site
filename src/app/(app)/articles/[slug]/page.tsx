import Link from "next/link";
import { notFound } from "next/navigation";
import { readArticle } from "@/lib/articles";
import { imageUrl } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";
import ArticleCover from "@/components/ArticleCover";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const a = await readArticle((await params).slug);
  if (!a) notFound();
  const image = imageUrl(a.image);
  return {
    title: a.title, description: a.summary, alternates: { canonical: "/articles/" + a.slug },
    openGraph: { type: "article", title: a.title, description: a.summary, locale: "fa_IR",
      url: "/articles/" + a.slug, images: image ? [image] : [], modifiedTime: a.updatedAt },
  };
}

const links = {
  services: ["/services", "خدمات ساخت و بازسازی"],
  materials: ["/materials", "متریال و آلیاژها"],
  "pump-parts": ["/categories/pump-parts", "قطعات پمپ"],
  "precision-parts": ["/categories/precision-parts", "خدمات تراش و فرز"],
  valves: ["/categories/valves", "قطعات شیرآلات"],
};

export default async function ArticlePage({ params }: Props) {
  const a = await readArticle((await params).slug);
  if (!a) notFound();
  const related = a.related && links[a.related];
  const image = imageUrl(a.image);
  const schema = {
    "@context": "https://schema.org", "@type": "Article", inLanguage: "fa-IR",
    headline: a.title, description: a.summary, dateModified: a.updatedAt,
    mainEntityOfPage: SITE_URL + "/articles/" + a.slug,
    author: { "@type": "Organization", name: "گیتی صنعت بزرگمهر", url: SITE_URL },
    image: image ? new URL(image, SITE_URL).href : undefined,
  };
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
      <Link className="text-brand-700 underline underline-offset-4" href="/articles">همه مقالات تخصصی</Link>
      <article>
        <header className="my-9 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm text-brand-700">{a.topic} · به‌روزرسانی <time dateTime={a.updatedAt}>{new Date(a.updatedAt).toLocaleDateString("fa-IR", { timeZone: "Asia/Tehran" })}</time></p>
            <h1 className="mt-4 text-3xl font-bold leading-relaxed text-brand-900">{a.title}</h1>
            <p className="mt-4 leading-8 text-gray-700">{a.summary}</p>
          </div>
          <ArticleCover article={a} />
        </header>
        <div className="grid items-start gap-9 border-t border-gray-200 pt-8 lg:grid-cols-[16rem_1fr]">
          <aside className="rounded-xl bg-gray-50 p-5 lg:sticky lg:top-28">
            <nav aria-label="فهرست مقاله">
              <strong className="text-brand-900">در این مقاله</strong>
              {a.sections.map((s,i) => <a key={i} href={`#section-${i+1}`} className="mt-3 block text-sm leading-6 text-brand-700 hover:underline">{s.heading}</a>)}
            </nav>
          </aside>
          <div className="min-w-0 [overflow-wrap:anywhere]">
            {a.sections.map((s,i) => (
              <section id={`section-${i+1}`} className="mb-9 scroll-mt-28" key={s.id || i}>
                <h2 className="text-xl font-bold leading-9 text-brand-900">{s.heading}</h2>
                <p className="mt-3 whitespace-pre-line leading-9 text-gray-800">{s.body}</p>
              </section>
            ))}
            {a.sourceUrl?.startsWith("https://") && <p className="mb-8 text-sm">منبع فنی · <a href={a.sourceUrl} className="text-brand-700 underline" dir="auto">{a.sourceLabel || a.sourceUrl}</a></p>}
            <div className="flex flex-wrap items-center gap-6 rounded-xl bg-brand-900 p-6 text-white">
              <Link className="rounded-lg bg-brand-300 px-5 py-3 font-bold text-brand-900" href={`/contact?part=${encodeURIComponent(a.topic)}`}>استعلام و ارسال نقشه</Link>
              {related && <Link className="underline" href={related[0]}>{related[1]} ←</Link>}
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
