import StatsStrip from "@/components/StatsStrip";
import { parts, machines, clients } from "@/lib/catalog";
import { services } from "@/lib/services";

export default async function TrustStrip() {
  // دستگاهی که تعداد ندارد یکی حساب می‌شود؛ عدد صفر یعنی «شمرده نشود»
  const machineTotal = machines.reduce(
    (sum, m) => sum + (m.count == null ? 1 : m.count),
    0
  );

  const stats = [
    { key: "parts", label: "قطعه و محصول", value: parts.length },
    { key: "services", label: "خدمت و توانمندی", value: services.length },
    { key: "machines", label: "دستگاه و ماشین‌آلات", value: machineTotal },
    { key: "clients", label: "مشتری و همکار", value: clients.length },
  ] as const;

  return <StatsStrip stats={stats.filter((s) => s.value > 0)} />;
}