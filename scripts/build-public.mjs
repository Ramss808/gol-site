import { cp, mkdir, rename, rm, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const build = resolve(".public-build", randomUUID());
const live = process.env.SITE_STATE === "live";
const demo = process.env.CATALOG_DEMO === "1";
const admin = process.env.CMS_URL;
const site = process.env.NEXT_PUBLIC_SITE_URL;
if (!admin && !demo) throw new Error("CMS_URL is required");
if (live && (demo || !site?.startsWith("https://") || !admin?.startsWith("https://"))) {
  throw new Error("Production requires HTTPS CMS_URL and NEXT_PUBLIC_SITE_URL and real catalog data");
}
await mkdir(build, { recursive: true });
await cp("public", resolve(build, "public"), { recursive: true });
await cp("src", resolve(build, "src"), {
  recursive: true,
  filter: (path) => !["(payload)", "collections", "payload.config.ts", "payload-types.ts", "payload.ts", "submit-inquiry.ts", "publish-catalog.ts"].includes(basename(path)),
});
await cp("tsconfig.json", resolve(build, "tsconfig.json"));
await cp("package.json", resolve(build, "package.json"));
await writeFile(resolve(build, "next.config.mjs"), `export default {
  output: "export",
  images: { unoptimized: true },
  turbopack: { root: ${JSON.stringify(root)}, rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};`);

const media = new Map();
async function copyImage(doc) {
  if (!doc?.url) return null;
  const url = new URL(doc.url, admin);
  if (url.origin !== new URL(admin).origin || !url.pathname.startsWith("/api/media/file/")) {
    throw new Error("Unexpected catalog media URL: " + url);
  }
  if (!media.has(url.href)) {
    let response = await fetch(url);
    for (const delay of [5000, 15000, 40000]) {
      if (response.status !== 404) break;
      await response.body?.cancel();
      await new Promise((resume) => setTimeout(resume, delay));
      response = await fetch(url);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/") || bytes.length > 25 * 1024 * 1024) {
      throw new Error("Could not export catalog image: " + url);
    }
    const { default: sharp } = await import("sharp");
    const filename = createHash("sha256").update(url.pathname).update(bytes).digest("hex").slice(0, 24) + ".webp";
    await mkdir(resolve(build, "public/catalog"), { recursive: true });
    await sharp(bytes).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 82 })
      .toFile(resolve(build, "public/catalog", filename));
    media.set(url.href, "/catalog/" + filename);
  }
  return { url: media.get(url.href), alt: doc.alt };
}

async function list(collection, sort) {
  const docs = [];
  let page = 1;
  while (true) {
    const url = new URL("/api/" + collection, admin);
    url.search = new URLSearchParams({ page: String(page), limit: "100", depth: "1", sort });
    const response = await fetch(url);
    if (!response.ok) throw new Error("Catalog request failed: " + url);
    const result = await response.json();
    docs.push(...result.docs);
    if (!result.hasNextPage) return docs;
    page++;
  }
}

const parts = [];
const machines = [];
const clients = [];
if (!demo) {
  for (const { id, name, slug, summary, category, description, specs, image, updatedAt } of await list("parts", "-createdAt,id")) {
    if (!/^[a-z0-9][a-z0-9_-]*$/i.test(slug)) throw new Error("Invalid part slug: " + slug);
    parts.push({ id, name, slug, summary, category, description, specs, updatedAt, image: await copyImage(image) });
  }
  for (const { id, name, count, summary, image } of await list("machines", "createdAt,id")) {
    machines.push({ id, name, count, summary, image: await copyImage(image) });
  }
  for (const { id, name, order, showOnHome, logo } of await list("clients", "order,id")) {
    clients.push({ id, name, order, showOnHome, logo: await copyImage(logo) });
  }
} else {
  parts.push({ id: 1, slug: "sample-part", name: "قطعه نمونه", summary: "داده آزمایشی", category: "valves" });
}
if (parts.length === 0) {
  await rm(resolve(build, "src/app/(app)/parts/[slug]/page.tsx"));
}
await writeFile(resolve(build, "src/lib/catalog.json"), JSON.stringify({ parts, machines, clients }));
await writeFile(resolve(build, "public/search-index.json"), JSON.stringify({
  parts: parts.map(({ id, slug, name, summary, description }) => ({ id, slug, name, summary, description })),
  machines: machines.map(({ id, name, summary }) => ({ id, name, summary })),
}));
await cp("deploy/pages-redirects", resolve(build, "public/_redirects"));
await cp("deploy/pages-routes.json", resolve(build, "public/_routes.json"));
if (!live) await writeFile(resolve(build, "public/_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n");

const result = spawnSync(process.execPath, [resolve("node_modules/next/dist/bin/next"), "build", build], { stdio: "inherit" });
if (result.status !== 0) process.exit(result.status ?? 1);
await rm(resolve(root, "out"), { recursive: true, force: true });
await rename(resolve(build, "out"), resolve(root, "out"));
