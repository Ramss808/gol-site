import catalog from "./catalog.json";
import type { ClientDoc, MachineDoc, PartDoc } from "./catalog-types";

export const parts: PartDoc[] = catalog.parts;
export const machines: MachineDoc[] = catalog.machines;
export const clients: ClientDoc[] = catalog.clients;

export function imageUrl(image: PartDoc["image"]) {
  return typeof image === "object" ? image?.url ?? null : null;
}
