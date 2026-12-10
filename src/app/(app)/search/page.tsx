import { Suspense } from "react";
import SearchResults from "./SearchResults";

export const metadata = { title: "جستجو", robots: { index: false, follow: true } };

export default function SearchPage() {
  return <Suspense fallback={<p className="p-6">در حال بارگذاری جستجو…</p>}><SearchResults /></Suspense>;
}
