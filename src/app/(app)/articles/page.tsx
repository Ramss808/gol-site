import Link from "next/link";
import { listArticles } from "@/lib/articles";
import ArticleCover from "@/components/ArticleCover";

export const metadata = {
  title: "مقالات تخصصی ساخت و بازسازی قطعات صنعتی",
  description: "راهنمای فنی انتخاب متریال پمپ، بازسازی شیرآلات، استعلام قیمت ماشین‌کاری، پرداخت سطوح و مهندسی معکوس قطعات صنعتی.",
  alternates: { canonical: "/articles" },
};

export default async function ArticlesPage() {
  const articles = await listArticles();
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="text-3xl font-bold text-brand-900">مقالات تخصصی</h1>
      <p className="mt-4 leading-8 text-gray-700">راهنمای انتخاب، سفارش و بازسازی قطعات صنعتی برای تیم‌های فنی و خرید</p>
      {!articles.length && <p className="my-10">هنوز مقاله‌ای منتشر نشده است.</p>}
      <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map(article => (
          <Link key={article.id} href={`/articles/${article.slug}`} className="group flex flex-col rounded-2xl border border-gray-200 p-3 transition hover:shadow-lg">
            <ArticleCover article={article} />
            <div className="flex flex-1 flex-col px-2 py-4">
              <span className="text-sm text-brand-700">{article.topic}</span>
              <h2 className="mt-2 text-lg font-bold leading-8 text-brand-900">{article.title}</h2>
              <p className="mb-5 mt-2 text-sm leading-7 text-gray-600">{article.summary}</p>
              <span className="mt-auto font-bold text-brand-700 group-hover:underline">مطالعه مقاله ←</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
