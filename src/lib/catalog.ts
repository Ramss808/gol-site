import "server-only";
import { parts } from "@/data/parts";
import { machines } from "@/data/machines";
import { cache } from "react";
import { getPayloadClient } from "./payload";
import { SITE_URL } from "./site";
import type { ClientDoc, MachineDoc, PartDoc } from "./catalog-types";

export const getParts = cache(async () => {
  const payload = await getPayloadClient();
  const docs = (await payload.find({ collection: "parts", limit: 0, depth: 1, sort: "-updatedAt" })).docs as PartDoc[];
  if (process.env.CATALOG_SOURCE === "cms") return docs;
  const published = new Set(docs.map((part) => part.slug));
  const defaults = parts.filter((part) => !published.has(part.slug));
  return [...docs, ...defaults.map<PartDoc>((part) => ({ ...part, id: part.slug }))];
});

export const getMachines = cache(async () => {
  const payload = await getPayloadClient();
  const docs = (await payload.find({ collection: "machines", limit: 0, depth: 1 })).docs as MachineDoc[];
  if (docs.length || process.env.CATALOG_SOURCE === "cms") return docs;
  return machines.map<MachineDoc>(({ name, summary }) => ({ id: name, name, summary }));
});

export const getClients = cache(async () => {
  const payload = await getPayloadClient();
  const docs = (await payload.find({ collection: "clients", limit: 0, depth: 1, sort: "order" })).docs as ClientDoc[];
  return docs;
});

export function imageUrl(image: PartDoc["image"]) {
  if (typeof image !== "object" || !image?.url) return null;
  const url = new URL(image.url, SITE_URL);
  return url.origin === new URL(SITE_URL).origin ? url.pathname + url.search : image.url;
}
