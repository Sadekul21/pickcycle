import type { PaymentStatus, RequestStatus } from "@/types/request";

const requestBadges = {
  REQUESTED: { text: "Requested", style: "border-edge bg-white text-forest" },
  APPROVED: { text: "Approved", style: "border-ice bg-ice text-forest" },
  SCHEDULED: { text: "Scheduled", style: "border-aqua bg-aqua text-forest" },
  COLLECTED: { text: "Collected", style: "border-mint bg-mint text-forest" },
  AWAITING_PAYMENT: {
    text: "Awaiting payment",
    style: "border-orange bg-orange text-forest",
  },
  PAID: { text: "Paid", style: "border-lime bg-lime text-forest" },
  COMPLETED: { text: "Completed", style: "border-forest bg-forest text-soft" },
  REJECTED: { text: "Rejected", style: "border-peach bg-peach text-rust" },
  CANCELLED: { text: "Cancelled", style: "border-line bg-line text-muted" },
};

const paymentBadges = {
  UNPAID: { text: "Unpaid", style: "border-peach bg-peach text-rust" },
  PENDING: { text: "Pending", style: "border-ice bg-ice text-forest" },
  PAID: { text: "Paid", style: "border-mint bg-mint text-forest" },
  FAILED: { text: "Failed", style: "border-rust bg-rust text-white" },
};

type Props = {
  children: string;
  style: string;
};

function Badge({ children, style }: Props) {
  return (
    <span
      className={`inline-block rounded-lg border px-2.5 py-0.5 text-[13px] font-bold whitespace-nowrap ${style}`}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: RequestStatus }) {
  const { text, style } = requestBadges[status];
  return <Badge style={style}>{text}</Badge>;
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  const { text, style } = paymentBadges[status];
  return <Badge style={style}>{text}</Badge>;
}
