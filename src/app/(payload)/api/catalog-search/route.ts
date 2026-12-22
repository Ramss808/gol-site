import { listArticles } from "@/lib/articles";
import { getMachines, getParts } from "@/lib/catalog";

export async function GET() {
  const [parts, machines, articles] = await Promise.all([getParts(), getMachines(), listArticles()]);
  return Response.json({
    articles: articles.map(({ slug, title, topic, summary }) => ({ slug, name: title, description: topic, summary })),
    parts: parts.map(({ id, slug, name, summary, description }) => ({ id, slug, name, summary, description })),
    machines: machines.map(({ id, name, summary }) => ({ id, name, summary })),
  });
}
