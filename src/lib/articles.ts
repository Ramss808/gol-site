import "server-only";
import { cache } from "react";
import { publicList } from "./public-list";

export const listArticles = publicList("articles", async () => {
  const { getPayload } = await import("payload");
  const cms = await getPayload({ config: (await import("@payload-config")).default });
  return (await cms.find({
    collection: "articles", overrideAccess: false, depth: 1, limit: 0, sort: "-id",
    select: { slug: true, title: true, topic: true, summary: true, image: true, updatedAt: true },
  })).docs;
});

export const readArticle = cache(async (slug: string) => {
  const { getPayload } = await import("payload");
  const cms = await getPayload({ config: (await import("@payload-config")).default });
  return (await cms.find({
    collection: "articles", overrideAccess: false, depth: 1, limit: 1, where: { slug: { equals: slug } },
  })).docs[0];
});
