import type { MetadataRoute } from "next";
import { productCategories } from "@/lib/categories";
import { getPayloadClient } from "@/lib/payload";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "parts",
    limit: 1000,
    depth: 0,
  });
  const parts = docs as unknown as { slug: string }[];

  const fixed = ["", "/about", "/parts", "/machines", "/contact","/services", "/materials"];

  return [
    ...fixed.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...productCategories.map((c) => ({
      url: `${SITE_URL}/categories/${c.slug}`,
    })),
    ...parts.map((p) => ({ url: `${SITE_URL}/parts/${p.slug}` })),
  ];
}