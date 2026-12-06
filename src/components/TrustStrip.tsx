import StatsStrip from "@/components/StatsStrip";
import { getPayloadClient, type MachineDoc } from "@/lib/payload";
import { services } from "@/lib/services";

export default async function TrustStrip() {
  const payload = await getPayloadClient();

  const [parts, machines, clients] = await Promise.all([
    payload.find({ collection: "parts", limit: 1, depth: 0 }),
    payload.find({ collection: "machines", limit: 200, depth: 0 }),
    payload.find({ collection: "clients", limit: 1, depth: 0 }),
  ]);

  // دستگاهی که تعداد ندارد یکی حساب می‌شود؛ عدد صفر یعنی «شمرده نشود»
  const machineTotal = (machines.docs as unknown as MachineDoc[]).reduce(
    (sum, m) => sum + (m.count == null ? 1 : m.count),
    0
  );

  const stats = [
    { key: "parts", label: "قطعه و محصول", value: parts.totalDocs },
    { key: "services", label: "خدمت و توانمندی", value: services.length },
    { key: "machines", label: "دستگاه و ماشین‌آلات", value: machineTotal },
    { key: "clients", label: "مشتری و همکار", value: clients.totalDocs },
  ] as const;

  return <StatsStrip stats={stats.filter((s) => s.value > 0)} />;
}