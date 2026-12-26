import { statusOptions } from "@/lib/requests";
import type { StatusCount } from "@/types/stats";
import ValueBars from "./ValueBars";

type Props = {
  statuses: StatusCount[];
};

export const statusColors = {
  REQUESTED: "bg-edge",
  APPROVED: "bg-ice",
  SCHEDULED: "bg-aqua",
  COLLECTED: "bg-mint",
  AWAITING_PAYMENT: "bg-orange",
  PAID: "bg-lime",
  COMPLETED: "bg-forest",
  REJECTED: "bg-rust/40",
  CANCELLED: "bg-line",
};

export default function StatusBars({ statuses }: Props) {
  const rows = statusOptions
    .map(({ value, text }) => ({
      label: text,
      value: statuses.find(({ status }) => status === value)?.count ?? 0,
      color: statusColors[value],
    }))
    .filter(({ value }) => value > 0);

  return <ValueBars rows={rows} />;
}
