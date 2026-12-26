import Link from "next/link";
import PayPanel from "@/components/payments/PayPanel";
import { formatDate, formatPrice, formatWeight } from "@/lib/format";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
};

const getMessage = (request: PickupRequest) => {
  const { operator, status } = request;

  switch (status) {
    case "REQUESTED":
      return {
        title: "We’re checking your request",
        text: "An admin will approve it and assign an operator.",
        style: "bg-ice",
      };
    case "APPROVED":
      return {
        title: operator
          ? `Your operator is ${operator.name}`
          : "Your request is approved",
        text: "Your operator will confirm the pickup time soon.",
        style: "bg-ice",
      };
    case "SCHEDULED":
      return {
        title: `Pickup on ${formatDate(request.scheduledDate)}`,
        text: `Time: ${request.scheduledSlot}. Please have everything ready by the door.`,
        style: "bg-ice",
      };
    case "COLLECTED":
      return {
        title: "We have your waste",
        text: "Your operator is confirming the final fee.",
        style: "bg-mint",
      };
    case "PAID":
      return {
        title: "Payment received",
        text: `Thank you. We received ${formatPrice(request.finalFee ?? 0)}.`,
        style: "bg-mint",
        button: "View payments",
      };
    case "COMPLETED": {
      const recycled = request.items.reduce(
        (sum, item) => sum + (item.recyclableWeight ?? 0),
        0
      );
      const collected = request.items.reduce(
        (sum, item) => sum + (item.actualWeight ?? 0),
        0
      );
      const percent = collected ? Math.round((recycled / collected) * 100) : 0;
      return {
        title: `${formatWeight(recycled)} went back into use`,
        text: `That’s ${percent}% of this pickup.`,
        style: "bg-forest text-soft",
        button: "Request another pickup",
      };
    }
    case "REJECTED":
      return {
        title: "We couldn’t accept this request",
        text: `Reason: ${request.rejectionReason || "Not given"}`,
        style: "bg-peach text-rust",
        button: "Request again",
      };
    default:
      return {
        title: "This request was cancelled",
        text: "Nothing was collected and there’s nothing to pay.",
        style: "bg-line",
        button: "Request again",
      };
  }
};

export default function StatusMessage({ request }: Props) {
  if (request.status === "AWAITING_PAYMENT") {
    return <PayPanel request={request} />;
  }

  const { title, text, style, button } = getMessage(request);

  return (
    <section className={`rounded-2xl p-6 ${style}`}>
      <h2 className="text-[22px] leading-tight">{title}</h2>
      <p className="mt-2 break-words">{text}</p>
      {button && (
        <Link
          href={
            request.status === "PAID"
              ? "/dashboard/payments"
              : "/dashboard/request-pickup"
          }
          className={`btn mt-4.5 h-12 px-5 text-[15px] ${
            request.status === "COMPLETED" ? "btn-primary" : "btn-neutral"
          }`}
        >
          {button}
        </Link>
      )}
    </section>
  );
}
