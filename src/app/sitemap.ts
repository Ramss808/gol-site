import type { MetadataRoute } from "next";
import { productCategories } from "@/lib/categories";
import { getParts } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const parts = await getParts();
  const fixed = ["", "/about", "/parts", "/machines", "/contact","/services", "/materials"];

  return [
    ...fixed.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...productCategories.map((c) => ({
      url: `${SITE_URL}/categories/${c.slug}`,
    })),
    ...parts.map((p) => ({ url: `${SITE_URL}/parts/${p.slug}`, lastModified: p.updatedAt })),
  ];
}