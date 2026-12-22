import { categories } from "./categories";
import { searchIndex, normalize, findServices } from "./search-index";
import type { Suggestion } from "./suggestTypes";

// امتیاز کمتر یعنی نتیجه بالاتر: ابتدای عنوان، ابتدای یک کلمه، یا هر جای دیگر
function score(label: string, q: string) {
  const text = normalize(label);
  if (text.startsWith(q)) return 0;
  if (label.split(/[\s\-‌()]+/).some((word) => normalize(word).startsWith(q))) return 1;
  return 2;
}

type Ranked = Suggestion & { rank: number };

export async function getSuggestions(input: string): Promise<Suggestion[]> {
  const q = normalize(String(input ?? "")).slice(0, 60);
  if (q.length < 1) return [];

  const index = await searchIndex();
  const { parts, machines } = index ?? { parts: [], machines: [] };

  const results: Ranked[] = [];

  for (const c of categories) {
    const haystack = normalize([c.title, c.englishTitle, ...c.items].join(" "));
    if (haystack.includes(q)) {
      results.push({
        type: "category",
        label: c.title,
        href: c.slug === "materials" ? "/materials" : c.slug === "coating" ? "/services" : `/categories/${c.slug}`,
        rank: score(c.title, q),
      });
    }
  }

  for (const label of findServices(q)) {
    results.push({ type: "service", label, href: "/services", rank: score(label, q) });
  }

  for (const doc of parts.filter((part) => normalize([part.name, part.summary, part.description].join(" ")).includes(q))) {
    results.push({
      type: "part",
      label: doc.name,
      href: `/parts/${doc.slug}`,
      rank: score(doc.name, q),
    });
  }

  for (const doc of machines.filter((machine) => normalize([machine.name, machine.summary].join(" ")).includes(q))) {
    results.push({
      type: "machine",
      label: doc.name,
      href: "/machines",
      rank: score(doc.name, q),
    });
  }

  for (const a of index?.articles ?? []) {
    if (normalize([a.name, a.summary, a.description].join(" ")).includes(q)) {
      results.push({ type: "article", label: a.name, href: "/articles/" + a.slug, rank: score(a.name, q) });
    }
  }

  results.sort((a, b) => a.rank - b.rank);

  return results.slice(0, 8).map((r) => ({
    type: r.type,
    label: r.label,
    href: r.href,
  }));
}
