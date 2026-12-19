import { getMachines, getParts } from "@/lib/catalog";

export async function GET() {
  const [parts, machines] = await Promise.all([getParts(), getMachines()]);
  return Response.json({
    parts: parts.map(({ id, slug, name, summary, description }) => ({ id, slug, name, summary, description })),
    machines: machines.map(({ id, name, summary }) => ({ id, name, summary })),
  });
}
