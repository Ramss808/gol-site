import Image from "next/image";
import Link from "next/link";
import { productCategories } from "@/lib/categories";

export default function CategoryGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className={heading ? "catalog-wrap" : ""}>
      {heading && <div className="catalog-title">
        <h2>گروه‌های قطعات صنعتی</h2><Link href="/parts">همه قطعات ←</Link>
      </div>}
      <div className="catalog">
        {productCategories.map(item => (
          <Link href={`/categories/${item.slug}`} key={item.slug}>
            <div className="catalog-cover">
              <Image
                src={item.slug === "precision-parts" ? "/images/catalog-machined-parts.jpg" : `/images/${item.slug}.jpg`}
                alt="" fill unoptimized
              />
            </div>
            <div className="catalog-caption"><strong>{item.title}</strong><small dir="ltr" lang="en">{item.englishTitle}</small></div>
            <span aria-hidden>←</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
