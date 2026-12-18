import Link from "next/link";
import { productCategories } from "@/lib/categories";

function Drawing({ slug }: { slug: string }) {
  const spokes = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="-54 -54 108 108" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M-54 0H54M0 -54V54" strokeDasharray="5 3" opacity=".45" />
      {slug === "pump-parts" && <>
        <circle r="42" /><circle r="38" /><circle r="12" /><circle r="6" />
        {spokes.map(a => <path key={a} transform={`rotate(${a})`} d="M12 0Q35 2 27 27Q30 9 10 6Z" />)}
      </>}
      {slug === "valves" && <>
        <path d="M-38 -19L38 19V-19L-38 19ZM-43 -22V22M43 -22V22M0 -9V-34M-23 -34H23M-14 -20H14V-12H-14Z"/>
        <circle r="10" />
      </>}
      {slug === "coupling" && <>
        <circle r="41"/><circle r="36"/><circle r="21"/><path d="M-4 -14A15 15 0 1 0 4 -14V-18H-4Z"/>
        {spokes.map(a => <circle key={a} transform={`rotate(${a})`} cy="28" r="4"/>)}
      </>}
      {slug === "precision-parts" && <path d="M-44 -9H-27V-16H-7V-27H5V-17H27V-10H44V10H27V17H5V27H-7V16H-27V9H-44ZM-27 -9V9M-7 -16V16M5 -17V17M27 -10V10M-44 -34V-23M44 -34V-23M-44 -30H44M-39 -33L-44 -30L-39 -27M39 -33L44 -30L39 -27"/>}
      {slug === "sealing" && [0,12,24].map(y => <g key={y} transform={`translate(0 ${y-12})`}>
        <ellipse rx="39" ry="15"/><ellipse rx="28" ry="10"/>
      </g>)}
      {slug === "springs" && Array.from({length:7},(_,i) =>
        <ellipse key={i} transform={`translate(0 ${i*10-30}) rotate(-12)`} rx="24" ry="9"/>)}
    </svg>
  );
}

export default function CategoryGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className={heading ? "catalog-wrap" : ""}>
      {heading && <div className="catalog-title">
        <h2>گروه‌های قطعات صنعتی</h2><Link href="/parts">همه قطعات ←</Link>
      </div>}
      <div className="catalog">
        {productCategories.map(item => (
          <Link href={`/categories/${item.slug}`} key={item.slug}>
            <Drawing slug={item.slug} />
            <div><strong>{item.title}</strong><small dir="ltr" lang="en">{item.englishTitle}</small></div>
            <span aria-hidden>←</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
