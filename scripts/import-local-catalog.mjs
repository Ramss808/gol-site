import { createHash } from "node:crypto";
import sharp from "sharp";

const local = new URL(process.env.LOCAL_PAYLOAD_URL ?? "http://localhost:3000");
const remote = new URL(process.env.CMS_URL ?? "");
const token = process.env.ADMIN_TOKEN;
if (!["localhost", "127.0.0.1", "[::1]"].includes(local.hostname) || remote.protocol !== "https:" || !token) {
  throw new Error("Use a local Payload URL, HTTPS CMS_URL and ADMIN_TOKEN");
}
const authorization = "Bearer " + token;
const images = new Map();

async function checked(url, options) {
  const response = await fetch(url, { ...options, redirect: "error", signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${response.status} ${url.pathname}: ${await response.text()}`);
  return response;
}

async function imageFor(media) {
  if (!media?.url) return null;
  const url = new URL(media.url, local);
  if (url.origin !== local.origin || !url.pathname.startsWith("/api/media/file/")) throw new Error("Unexpected media URL");
  if (!images.has(url.href)) {
    const source = Buffer.from(await (await checked(url)).arrayBuffer());
    const bytes = await sharp(source).rotate().resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
    const uploaded = await checked(new URL("/api/manage/image", remote), {
      method: "POST", headers: { authorization, "Content-Type": "image/webp" }, body: bytes,
    });
    images.set(url.href, (await uploaded.json()).url);
  }
  return { url: images.get(url.href), alt: media.alt };
}

for (const kind of ["parts", "machines", "clients"]) {
  let page = 1;
  do {
    const url = new URL("/api/" + kind, local);
    url.search = new URLSearchParams({ depth: "1", page: String(page), limit: "50", sort: "createdAt,id" });
    const { docs, hasNextPage } = await (await checked(url)).json();
    for (const doc of docs) {
      const id = createHash("sha256").update(kind + ":" + doc.id).digest("hex").slice(0, 36);
      await checked(new URL("/api/manage/catalog/" + kind + "/" + id, remote), {
        method: "POST",
        headers: { authorization, "Content-Type": "application/json", "X-Catalog-Import": "1" },
        body: JSON.stringify({ ...doc, image: await imageFor(doc.image ?? doc.logo), logo: undefined }),
      });
    }
    console.log(kind, "page", page, "imported", docs.length);
    if (!hasNextPage) break;
    page++;
  } while (true);
}
