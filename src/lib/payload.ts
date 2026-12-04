import { getPayload } from "payload";
import config from "@payload-config";

type FindArgs = {
  collection: string;
  where?: Record<string, unknown>;
  limit?: number;
  sort?: string;
  depth?: number;
};

type FindResult = { docs: unknown[]; totalDocs: number };

export async function getPayloadClient() {
  const payload = await getPayload({ config });
  const find = payload.find.bind(payload) as unknown as (
    args: FindArgs
  ) => Promise<FindResult>;
  return { find };
}

export type MediaDoc = { url?: string | null; alt?: string | null };

export type PartDoc = {
  id: number | string;
  name: string;
  slug: string;
  summary: string;
  category?: string | null;
  description?: string | null;
  image?: MediaDoc | number | string | null;
  specs?: { id?: string | null; label: string; value: string }[] | null;
};

export type MachineDoc = {
  id: number | string;
  name: string;
  count?: number | null;
  summary: string;
  image?: MediaDoc | number | string | null;
};

export function imageUrl(image: PartDoc["image"]): string | null {
  if (image && typeof image === "object" && image.url) return image.url;
  return null;
}