import "server-only";
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";

export const listArticles = cache(async () => {
  const cms = await getPayload({ config });
  return (await cms.find({
    collection: "articles", overrideAccess: false, depth: 1, limit: 0, sort: "-id",
    select: { slug: true, title: true, topic: true, summary: true, image: true, updatedAt: true },
  })).docs;
});

export const readArticle = cache(async (slug: string) => {
  const cms = await getPayload({ config });
  return (await cms.find({
    collection: "articles", overrideAccess: false, depth: 1, limit: 1, where: { slug: { equals: slug } },
  })).docs[0];
});
