import { services } from "./services";
import type { MachineDoc, PartDoc } from "./catalog-types";

type SearchIndex = {
  parts: Pick<PartDoc, "id" | "slug" | "name" | "summary" | "description">[];
  machines: Pick<MachineDoc, "id" | "name" | "summary">[];
};

export function findServices(query: string) {
  return services.filter(service => normalize(service).includes(query));
}

let index: Promise<SearchIndex | null> | undefined;
export function searchIndex() {
  index ??= fetch("/api/catalog-search").then((response) => {
    if (!response.ok) throw new Error("Search index unavailable");
    return response.json() as Promise<SearchIndex>;
  }).catch(() => null);
  return index;
}

export function normalize(text: string) {
  return text.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))
    .replace(/[\s\u200c\u064b-\u065fـ-]+/g, "").toLowerCase();
}
