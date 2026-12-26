import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { connection } from "next/server";

// Only finite, public lists belong here. Never read the CI database during prerender.
export function publicList<T>(name: string, load: () => Promise<T>) {
  const read = unstable_cache(load, [name, process.env.CATALOG_SOURCE ?? "defaults"], {
    tags: ["public-catalog"], revalidate: 300,
  });
  return cache(async () => {
    await connection();
    return read();
  });
}
