import type {
  PaymentStatus,
  PickupRequest,
  RequestStatus,
} from "@/types/request";
import type { StatusCount } from "@/types/stats";
import { formatPrice, formatWeight } from "./format";

export const statusOptions: { value: RequestStatus; text: string }[] = [
  { value: "REQUESTED", text: "Requested" },
  { value: "APPROVED", text: "Approved" },
  { value: "SCHEDULED", text: "Scheduled" },
  { value: "COLLECTED", text: "Collected" },
  { value: "AWAITING_PAYMENT", text: "Awaiting payment" },
  { value: "PAID", text: "Paid" },
  { value: "COMPLETED", text: "Completed" },
  { value: "REJECTED", text: "Rejected" },
  { value: "CANCELLED", text: "Cancelled" },
];

export const paymentOptions: { value: PaymentStatus; text: string }[] = [
  { value: "UNPAID", text: "Unpaid" },
  { value: "PENDING", text: "Pending" },
  { value: "PAID", text: "Paid" },
  { value: "FAILED", text: "Failed" },
];

export const countStatus = (
  statuses: StatusCount[],
  ...wanted: RequestStatus[]
) =>
  statuses
    .filter(({ status }) => wanted.includes(status))
    .reduce((total, { count }) => total + count, 0);

export const canCancel = (status: RequestStatus) =>
  ["REQUESTED", "APPROVED", "SCHEDULED"].includes(status);

export const isStopped = (status: RequestStatus) =>
  status === "REJECTED" || status === "CANCELLED";

export const getMaterials = (request: PickupRequest) =>
  request.items.map((item) => item.name).join(", ");

export const getWeightText = ({ items }: PickupRequest) => {
  const isWeighed = items.every((item) => item.actualWeight !== null);
  const total = items.reduce(
    (sum, item) => sum + (item.actualWeight ?? item.estimatedWeight),
    0
  );
  return isWeighed ? formatWeight(total) : `${formatWeight(total)} est.`;
};

export const getFee = ({ finalFee, estimatedFee }: PickupRequest) =>
  finalFee ?? estimatedFee;

export const getFeeText = (request: PickupRequest) =>
  request.finalFee === null
    ? `${formatPrice(request.estimatedFee)} est.`
    : formatPrice(request.finalFee);

export const getItemTotal = (weight: number, pricePerKg: number) =>
  Math.round((weight * pricePerKg + Number.EPSILON) * 100) / 100;

export const getWeighedFee = ({ items }: PickupRequest) =>
  items.reduce(
    (total, item) =>
      total + getItemTotal(item.actualWeight ?? 0, item.pricePerKg),
    0
  );
