import "server-only";
import { parts } from "@/data/parts";
import { machines } from "@/data/machines";
import { cache } from "react";
import { publicList } from "./public-list";

import { SITE_URL } from "./site";
import type { ClientDoc, MachineDoc, PartDoc } from "./catalog-types";

export const getParts = publicList("parts", async () => {
  const payload = await (await import("./payload")).getPayloadClient();
  const docs = (await payload.find({ collection: "parts", select: { name: true, slug: true, updatedAt: true, category: true, summary: true, description: true, image: true }, limit: 0, depth: 1, sort: "-updatedAt" })).docs as PartDoc[];
  if (process.env.CATALOG_SOURCE === "cms") return docs;
  const published = new Set(docs.map((part) => part.slug));
  const defaults = parts.filter((part) => !published.has(part.slug));
  return [...docs, ...defaults.map<PartDoc>((part) => ({ ...part, id: part.slug }))];
});

export const getHomeParts = publicList("home-parts", async () => {
  const { getPayloadClient } = await import("./payload");
  const payload = await getPayloadClient();
  const docs = (await payload.find({
    collection: "parts", limit: 6, depth: 1, sort: "-updatedAt",
    select: { name: true, slug: true, summary: true, image: true },
  })).docs as PartDoc[];
  if (docs.length === 6 || process.env.CATALOG_SOURCE === "cms") return docs;
  const defaults = parts.filter(p => !docs.some(d => d.slug === p.slug)).slice(0, 6 - docs.length);
  return [...docs, ...defaults.map<PartDoc>(p => ({ ...p, id: p.slug }))];
});

export const getPart = cache(async (slug: string) => {
  const { getPayloadClient } = await import("./payload");
  const payload = await getPayloadClient();
  const result = await payload.find({ collection: "parts", limit: 1, depth: 1, where: { slug: { equals: slug } } });
  if (result.docs.length) return result.docs[0] as PartDoc;
  const fallback = parts.find(p => p.slug === slug);
  if (fallback && process.env.CATALOG_SOURCE !== "cms") return { ...fallback, id: slug } as PartDoc;
});

export const hasBallValve = publicList("valve-link", async () =>
  Boolean(await getPart("ball-valve-ball"))
);

export const getMachines = publicList("machines", async () => {
  const payload = await (await import("./payload")).getPayloadClient();
  const docs = (await payload.find({ collection: "machines", limit: 0, depth: 1 })).docs as MachineDoc[];
  if (docs.length || process.env.CATALOG_SOURCE === "cms") return docs;
  return machines.map<MachineDoc>(({ name, summary }) => ({ id: name, name, summary }));
});

export const getClients = publicList("clients", async () => {
  const payload = await (await import("./payload")).getPayloadClient();
  const docs = (await payload.find({ collection: "clients", limit: 0, depth: 1, sort: "order" })).docs as ClientDoc[];
  return docs;
});

export function imageUrl(image: PartDoc["image"]) {
  if (typeof image !== "object" || !image?.url) return null;
  const url = new URL(image.url, SITE_URL);
  return url.origin === new URL(SITE_URL).origin ? url.pathname + url.search : image.url;
}
