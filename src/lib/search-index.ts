import type { MachineDoc, PartDoc } from "./catalog-types";

type SearchIndex = {
  parts: Pick<PartDoc, "id" | "slug" | "name" | "summary" | "description">[];
  machines: Pick<MachineDoc, "id" | "name" | "summary">[];
};

let index: Promise<SearchIndex | null> | undefined;
export function searchIndex() {
  index ??= fetch("/search-index.json").then((response) => {
    if (!response.ok) throw new Error("Search index unavailable");
    return response.json() as Promise<SearchIndex>;
  }).catch(() => null);
  return index;
}

export function normalize(text: string) {
  return text.replace(/ي/g, "ی").replace(/ك/g, "ک").trim().toLowerCase();
}
