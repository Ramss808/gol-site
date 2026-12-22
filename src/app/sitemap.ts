import { listArticles } from "@/lib/articles";
import type { MetadataRoute } from "next";
import { productCategories } from "@/lib/categories";
import { getParts } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [parts, articles] = await Promise.all([getParts(), listArticles()]);
  const fixed = ["", "/articles", "/about", "/parts", "/machines", "/contact","/services", "/materials"];

  return [
    ...fixed.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...productCategories.map((c) => ({
      url: `${SITE_URL}/categories/${c.slug}`,
    })),
    ...articles.map(a => ({ url: SITE_URL + "/articles/" + a.slug, lastModified: a.updatedAt })),
    ...parts.map((p) => ({ url: `${SITE_URL}/parts/${p.slug}`, lastModified: p.updatedAt })),
  ];
}