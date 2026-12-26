import { formatPrice } from "@/lib/format";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
};

const getSummary = (request: PickupRequest) => {
  const operator = request.operator?.name || "The operator";
  const fee = formatPrice(request.finalFee ?? 0);

  switch (request.status) {
    case "COLLECTED":
      return {
        title: "Collected and weighed",
        text: `${operator} is confirming the final fee.`,
        style: "bg-mint",
      };
    case "AWAITING_PAYMENT":
      return {
        title: `Final fee ${fee}`,
        text:
          request.paymentStatus === "FAILED"
            ? "The last payment failed. The customer can try again."
            : "Waiting for the customer to pay.",
        style: "bg-forest text-soft",
      };
    case "PAID":
      return {
        title: "Payment received",
        text: `${fee} is paid. ${operator} is sorting this collection.`,
        style: "bg-mint",
      };
    case "COMPLETED":
      return {
        title: "Completed",
        text: `${fee} was paid and everything has been sorted.`,
        style: "bg-forest text-soft",
      };
    case "REJECTED":
      return {
        title: "Rejected",
        text: `Reason: ${request.rejectionReason || "Not given"}`,
        style: "bg-peach text-rust",
      };
    default:
      return {
        title: "Cancelled",
        text: "Nothing was collected and there’s nothing to pay.",
        style: "bg-line",
      };
  }
};

export default function RequestSummary({ request }: Props) {
  const { title, text, style } = getSummary(request);

  return (
    <section className={`rounded-2xl p-6 ${style}`}>
      <h2 className="text-[22px] leading-tight">{title}</h2>
      <p className="mt-2 break-words">{text}</p>
    </section>
  );
}
