"use server";

import { categories } from "./categories";
import { getPayloadClient } from "./payload";
import type { Suggestion } from "./suggestTypes";

function normalize(text: string) {
  return text.replace(/ي/g, "ی").replace(/ك/g, "ک").trim().toLowerCase();
}

// امتیاز کمتر یعنی نتیجه بالاتر: ابتدای عنوان، ابتدای یک کلمه، یا هر جای دیگر
function score(label: string, q: string) {
  const text = normalize(label);
  if (text.startsWith(q)) return 0;
  if (text.split(/[\s\-‌()]+/).some((word) => word.startsWith(q))) return 1;
  return 2;
}

type Ranked = Suggestion & { rank: number };

export async function getSuggestions(input: string): Promise<Suggestion[]> {
  const q = normalize(String(input ?? "")).slice(0, 60);
  if (q.length < 1) return [];

  const payload = await getPayloadClient();
  const [parts, machines] = await Promise.all([
    payload.find({
      collection: "parts",
      limit: 20,
      depth: 0,
      where: { name: { like: q } },
    }),
    payload.find({
      collection: "machines",
      limit: 20,
      depth: 0,
      where: { name: { like: q } },
    }),
  ]);

  const results: Ranked[] = [];

  for (const c of categories) {
    const haystack = normalize([c.title, c.englishTitle, ...c.items].join(" "));
    if (haystack.includes(q)) {
      results.push({
        type: "category",
        label: c.title,
        href: `/categories/${c.slug}`,
        rank: score(c.title, q),
      });
    }
  }

  for (const doc of parts.docs as unknown as { name: string; slug: string }[]) {
    results.push({
      type: "part",
      label: doc.name,
      href: `/parts/${doc.slug}`,
      rank: score(doc.name, q),
    });
  }

  for (const doc of machines.docs as unknown as { name: string }[]) {
    results.push({
      type: "machine",
      label: doc.name,
      href: "/machines",
      rank: score(doc.name, q),
    });
  }

  results.sort((a, b) => a.rank - b.rank);

  return results.slice(0, 8).map((r) => ({
    type: r.type,
    label: r.label,
    href: r.href,
  }));
}