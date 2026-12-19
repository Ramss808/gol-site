import "server-only";
import { cache } from "react";
import { getPayloadClient } from "./payload";
import { SITE_URL } from "./site";
import type { ClientDoc, MachineDoc, PartDoc } from "./catalog-types";

export const getParts = cache(async () => {
  const payload = await getPayloadClient();
  return (await payload.find({ collection: "parts", limit: 0, depth: 1, sort: "-updatedAt" })).docs as PartDoc[];
});

export const getMachines = cache(async () => {
  const payload = await getPayloadClient();
  return (await payload.find({ collection: "machines", limit: 0, depth: 1 })).docs as MachineDoc[];
});

export const getClients = cache(async () => {
  const payload = await getPayloadClient();
  return (await payload.find({ collection: "clients", limit: 0, depth: 1, sort: "order" })).docs as ClientDoc[];
});

export function imageUrl(image: PartDoc["image"]) {
  if (typeof image !== "object" || !image?.url) return null;
  const url = new URL(image.url, SITE_URL);
  return url.origin === new URL(SITE_URL).origin ? url.pathname + url.search : image.url;
}
