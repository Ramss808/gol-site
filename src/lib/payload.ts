import { getPayload } from "payload";
import config from "@payload-config";

type FindArgs = {
  collection: string;
  where?: Record<string, unknown>;
  limit?: number;
  select?: Record<string, boolean>;
  sort?: string;
  depth?: number;
};

type FindResult = { docs: unknown[]; totalDocs: number };

type CreateArgs = {
  collection: string;
  data: Record<string, unknown>;
  file?: { data: Buffer; mimetype: string; name: string; size: number };
};

type CreateResult = { id: number | string };

type UpdateArgs = {
  collection: string;
  id: number | string;
  data: Record<string, unknown>;
};

export async function getPayloadClient() {
  const payload = await getPayload({ config });
  const find = payload.find.bind(payload) as unknown as (
    args: FindArgs
  ) => Promise<FindResult>;
  const create = payload.create.bind(payload) as unknown as (
    args: CreateArgs
  ) => Promise<CreateResult>;
  const update = payload.update.bind(payload) as unknown as (
    args: UpdateArgs
  ) => Promise<unknown>;
  const remove = payload.delete.bind(payload) as unknown as (args: { collection: string; id: number | string }) => Promise<unknown>;
  return { find, create, update, remove };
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

export type ClientDoc = {
  id: number | string;
  name: string;
  logo?: MediaDoc | number | string | null;
  order?: number | null;
  showOnHome?: boolean | null;
};

export function imageUrl(image: PartDoc["image"]): string | null {
  if (image && typeof image === "object" && image.url) return image.url;
  return null;
}