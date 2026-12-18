// Run after npm run build:public. Never submits to a live inbox.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { onRequestPost } from "../functions/api/inquiry.js";

const read = file => readFileSync("out/" + file, "utf8");
const urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]));
assert.ok(urls.length >= 13);
const paths = new Set(urls.map(url => url.pathname));
assert.equal(paths.size, urls.length);
for (const url of urls) {
  const page = read(url.pathname === "/" ? "index.html" : url.pathname.slice(1) + ".html");
  assert.equal(page.match(/<h1\b/g)?.length, 1, url.href);
  const canonical = page.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical, url.href);
  assert.equal(new URL(canonical).href, url.href);
  for (const [, href] of page.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g)) {
    const target = new URL(href, url);
    assert.ok(paths.has(target.pathname) || target.pathname === "/search", href);
  }
  for (const [, src] of page.matchAll(/<img\b[^>]*?src="(\/[^"]*)"/g)) {
    assert.ok(existsSync("out" + new URL(src, url).pathname), src);
  }
}
console.log("Checked headings, canonicals, internal links and images:", paths.size);

const origin = "https://preview.example";
const env = { CMS_URL: "https://cms.example", INQUIRY_PROXY_SECRET: "test" };
function request() {
  const body = new FormData();
  body.set("partName", "پمپ");
  body.set("drawing", new Blob(["drawing"]), "sample.pdf");
  return new Request(origin + "/api/inquiry", { method: "POST", headers: { origin }, body });
}
assert.equal((await onRequestPost({request: request(), env: {}})).status, 503);
const original = globalThis.fetch;
try {
  let received;
  globalThis.fetch = async (url, options) => {
    received = new Request(url, options);
    return Response.json({ ok: true });
  };
  const response = await onRequestPost({ request: request(), env });
  assert.equal(response.status, 200);
  assert.equal(received.url, env.CMS_URL + "/api/inquiry");
  const form = await received.formData();
  assert.equal(form.get("partName"), "پمپ");
  assert.equal(await form.get("drawing").text(), "drawing");
  console.log("Inquiry forwarding and attachment verified locally");
} finally {
  globalThis.fetch = original;
}
