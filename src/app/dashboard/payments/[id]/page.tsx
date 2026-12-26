import type { Metadata } from "next";
import Link from "next/link";
import BackLink from "@/components/dashboard/BackLink";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import PayButton from "@/components/payments/PayButton";
import MessageBox from "@/components/shared/MessageBox";
import { PaymentBadge } from "@/components/shared/StatusBadge";
import {
  formatDate,
  formatPrice,
  formatTime,
  formatWeight,
} from "@/lib/format";
import { getItemTotal } from "@/lib/requests";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PaymentDetails } from "@/types/payment";
import type { RequestItem } from "@/types/request";

export const metadata: Metadata = {
  title: "Payment Details",
};

type Props = {
  params: Promise<{ id: string }>;
};

const columns: Column<RequestItem>[] = [
  { title: "Material", render: (item) => <b>{item.name}</b> },
  {
    title: "Weighed",
    right: true,
    render: (item) => formatWeight(item.actualWeight ?? 0),
  },
  {
    title: "Saved price per kg",
    right: true,
    render: (item) => formatPrice(item.pricePerKg),
  },
  {
    title: "Total",
    right: true,
    render: (item) =>
      formatPrice(getItemTotal(item.actualWeight ?? 0, item.pricePerKg)),
  },
];

const getStatusDetails = (payment: PaymentDetails) => {
  switch (payment.status) {
    case "PAID":
      return [
        {
          label: "Confirmed",
          value: `${formatDate(payment.paidAt ?? "", "short")}, ${formatTime(payment.paidAt ?? "")}`,
        },
      ];
    case "FAILED":
      return [
        { label: "Reason", value: payment.failureReason },
        { label: "Charged", value: "Nothing" },
      ];
    case "PENDING":
      return [{ label: "Status", value: "Waiting for Stripe to confirm" }];
    default:
      return [{ label: "Charged", value: "Nothing" }];
  }
};

export default async function PaymentDetailsPage({ params }: Props) {
  await requireRole("customer");
  const { id } = await params;
  const { data: payment, status } = await getFromApi<PaymentDetails>(
    `/payments/${encodeURIComponent(id)}`
  );

  const backLink = <BackLink href="/dashboard/payments">All payments</BackLink>;

  if (status === 404) {
    return (
      <>
        <PageTitle actions={backLink}>Payment details</PageTitle>
        <MessageBox
          title="Payment not found"
          text="It may belong to another account, or the link is wrong."
        />
      </>
    );
  }
  if (!payment) return <LoadError title="Payment details" />;

  const { request } = payment;
  const isPaid = payment.status === "PAID";
  const canPay = !isPaid && request.status === "AWAITING_PAYMENT";
  const requestLink = `/dashboard/requests/${request._id}`;
  const date = payment.paidAt ?? payment.createdAt;

  const details = [
    { label: "Transaction ID", value: payment.transactionId || "None" },
    {
      label: "Request",
      value: (
        <Link href={requestLink} className="underline underline-offset-3">
          {payment.requestNumber}
        </Link>
      ),
    },
    { label: "Method", value: payment.method },
    { label: "Paid with", value: "Stripe" },
    { label: "Currency", value: "Malaysian Ringgit (RM)" },
    ...getStatusDetails(payment),
  ];

  return (
    <>
      <PageTitle actions={backLink}>
        Payment for {payment.requestNumber}
      </PageTitle>
      <div className="mb-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[15px] text-muted">
        <span>
          {formatDate(date)}, {formatTime(date)}
        </span>
        <PaymentBadge status={payment.status} />
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[1.9fr_1fr]">
        <div className="grid min-w-0 gap-4">
          <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
            <h2 className="mb-4 text-xl">Transaction</h2>
            <dl className="grid gap-x-6 gap-y-4.5 text-[15px] sm:grid-cols-2 lg:grid-cols-3">
              {details.map(({ label, value }) => (
                <div key={label} className="min-w-0">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-0.5 font-bold wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          {isPaid && (
            <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
              <h2 className="mb-4 text-xl">What you paid for</h2>
              <DataTable
                rows={request.items}
                columns={columns}
                getKey={(item) => item.category}
              />
            </section>
          )}
        </div>

        <section className="rounded-2xl bg-forest p-6 text-soft">
          <h2 className="text-base font-semibold text-haze">
            {isPaid ? "Amount paid" : canPay ? "Amount due" : "Amount"}
          </h2>
          <p className="mb-4.5 text-[44px] leading-tight font-extrabold tracking-tight">
            {formatPrice(payment.amount)}
          </p>
          {canPay && payment.status === "PENDING" ? (
            <Link
              href={`/payment/${request._id}`}
              className="btn btn-primary h-12 px-5 text-[15px]"
            >
              Check status
            </Link>
          ) : canPay ? (
            <PayButton requestId={request._id}>Try again</PayButton>
          ) : (
            <Link
              href={requestLink}
              className="btn btn-primary h-12 px-5 text-[15px]"
            >
              View request
            </Link>
          )}
        </section>
      </div>
    </>
  );
}
