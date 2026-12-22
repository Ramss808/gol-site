import { services } from "./services";
import type { MachineDoc, PartDoc } from "./catalog-types";

type SearchIndex = {
  articles: { name: string; slug: string; description: string; summary: string }[];
  parts: Pick<PartDoc, "id" | "slug" | "name" | "summary" | "description">[];
  machines: Pick<MachineDoc, "id" | "name" | "summary">[];
};

export function findServices(query: string) {
  return services.filter(service => normalize(service).includes(query));
}

let index: Promise<SearchIndex | null> | undefined;
let expires = 0;
export function searchIndex() {
  if (index && Date.now() < expires) return index;
  expires = Date.now() + 60_000;
  index = fetch("/api/catalog-search", { signal: AbortSignal.timeout(8000) }).then((response) => {
    if (!response.ok) throw new Error("Search index unavailable");
    return response.json() as Promise<SearchIndex>;
  }).catch(() => {
    index = undefined;
    return null;
  });
  return index;
}

export function normalize(text: string) {
  return text.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))
    .replace(/[\s\u200c\u064b-\u065fـ-]+/g, "").toLowerCase().replace(/سیانسی/g, "cnc");
}
