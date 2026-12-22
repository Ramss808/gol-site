import Link from "next/link";
import { SITE_URL } from "@/lib/site";

type Step = { name: string; href: string };

export default function CatalogTrail({ steps }: { steps: Step[] }) {
  const trail = [{ name: "قطعات صنعتی", href: "/parts" }, ...steps];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, href }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: SITE_URL + href,
    })),
  };
  return (
    <nav aria-label="مسیر صفحه">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\u003c") }} />
      <ol className="flex flex-wrap gap-2 text-sm leading-7 text-gray-600">
        {trail.map(({ name, href }, i) => (
          <li key={href}>
            {i > 0 && <span className="ml-2" aria-hidden>/</span>}
            {i === trail.length - 1 ? <span aria-current="page">{name}</span> :
              <Link className="text-brand-700 hover:underline" href={href}>{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
