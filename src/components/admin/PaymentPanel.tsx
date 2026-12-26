import { formatDate, formatPrice } from "@/lib/format";
import type { AdminRequest } from "@/types/payment";

type Props = {
  request: AdminRequest;
};

const results = {
  UNPAID: "not finished",
  PENDING: "not confirmed yet",
  PAID: "paid",
  FAILED: "failed",
};

const getDetails = ({ finalFee, payment }: AdminRequest) => {
  if (payment?.status === "PAID") {
    return [
      { label: "Amount", value: formatPrice(payment.amount) },
      { label: "Transaction ID", value: payment.transactionId },
      { label: "Method", value: payment.method },
      { label: "Paid", value: formatDate(payment.paidAt ?? "", "short") },
      { label: "Gateway", value: "Stripe" },
    ];
  }

  const details = [
    { label: "Final fee", value: formatPrice(finalFee ?? 0) },
    {
      label: "Last attempt",
      value: payment
        ? `${formatDate(payment.createdAt, "short")}, ${results[payment.status]}`
        : "None yet",
    },
  ];
  if (payment?.failureReason) {
    details.push({ label: "Reason", value: payment.failureReason });
  }
  return [...details, { label: "Gateway", value: "Stripe" }];
};

export default function PaymentPanel({ request }: Props) {
  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <h2 className="mb-4 text-xl">Payment</h2>
      <dl className="grid gap-4 text-[15px] sm:grid-cols-2 xl:grid-cols-1">
        {getDetails(request).map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-0.5 font-bold wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      {request.payment?.status !== "PAID" && (
        <p className="mt-4.5 text-sm text-muted">
          The customer can still pay. Only a payment confirmed by Stripe counts
          as paid.
        </p>
      )}
    </section>
  );
}
