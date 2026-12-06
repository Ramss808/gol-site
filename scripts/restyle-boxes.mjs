import { promises as fs } from "node:fs";

const write = process.argv.includes("--write");
const soft = "border border-brand-300/60 bg-brand-300/25";

const rules = [
  ["rounded-lg border bg-white p-5", `rounded-lg ${soft} p-5`],
  ["rounded border bg-white p-4", `rounded-lg ${soft} p-4`],
  ["rounded-lg border bg-white p-6", `rounded-lg ${soft} p-6`],
  ["rounded-lg bg-gray-50 p-8", `rounded-lg ${soft} p-8`],
  ["rounded-lg border bg-gray-50 p-5", `rounded-lg ${soft} p-5`],
  [
    "rounded-full border border-brand-700/30 px-4 py-1 text-sm text-brand-900 hover:bg-brand-300/20",
    "rounded-full border border-brand-300/60 bg-brand-300/25 px-4 py-1.5 text-sm text-brand-900 transition hover:bg-brand-300/60",
  ],
  [
    "block rounded border p-4 hover:shadow",
    `block rounded-lg ${soft} p-4 transition hover:bg-brand-300/50`,
  ],
];

const files = [
  "src/app/(app)/services/page.tsx",
  "src/app/(app)/materials/page.tsx",
  "src/app/(app)/about/page.tsx",
  "src/app/(app)/contact/page.tsx",
  "src/app/(app)/parts/page.tsx",
  "src/app/(app)/categories/[category]/page.tsx",
  "src/app/(app)/search/page.tsx",
];

let total = 0;
for (const file of files) {
  let text;
  try {
    text = await fs.readFile(file, "utf8");
  } catch {
    console.log("-- not found:", file);
    continue;
  }
  let count = 0;
  for (const [from, to] of rules) {
    const parts = text.split(from);
    if (parts.length > 1) {
      count += parts.length - 1;
      text = parts.join(to);
    }
  }
  console.log(`${count} change(s): ${file}`);
  total += count;
  if (write && count > 0) await fs.writeFile(file, text, "utf8");
}
console.log(write ? `DONE: ${total} written` : `DRY RUN: ${total} would change (nothing written)`);