import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard } from "lucide-react";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import StatCard from "@/components/dashboard/StatCard";
import PaymentList from "@/components/payments/PaymentList";
import { formatPrice } from "@/lib/format";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { Payment } from "@/types/payment";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "Payments",
};

export default async function PaymentsPage() {
  await requireRole("customer");
  const [{ data: payments }, { data: requests }] = await Promise.all([
    getFromApi<Payment[]>("/payments"),
    getFromApi<PickupRequest[]>("/requests"),
  ]);

  if (!payments || !requests) return <LoadError title="Payments" />;

  const paid = payments.filter(({ status }) => status === "PAID");
  const totalPaid = paid.reduce((sum, { amount }) => sum + amount, 0);
  const amountDue = requests
    .filter(({ status }) => status === "AWAITING_PAYMENT")
    .reduce((sum, { finalFee }) => sum + (finalFee ?? 0), 0);

  if (payments.length === 0) {
    return (
      <>
        <PageTitle>Payments</PageTitle>
        <EmptyState
          icon={CreditCard}
          title="No payments yet"
          text={
            amountDue > 0
              ? `You have ${formatPrice(amountDue)} to pay. Open the request to pay it.`
              : "Your payments will be listed here after your first pickup."
          }
        >
          <Link
            href={
              amountDue > 0
                ? "/dashboard/requests"
                : "/dashboard/request-pickup"
            }
            className="btn btn-primary h-12 px-5 text-[15px]"
          >
            {amountDue > 0 ? "My requests" : "Request pickup"}
          </Link>
        </EmptyState>
      </>
    );
  }

  return (
    <>
      <PageTitle>Payments</PageTitle>
      <div className="mb-3.5 grid gap-3 sm:grid-cols-3">
        <StatCard
          label="Total paid"
          value={formatPrice(totalPaid)}
          style="border-ice bg-ice"
        />
        <StatCard label="Payments made" value={paid.length} />
        <StatCard label="To pay now" value={formatPrice(amountDue)} />
      </div>
      <PaymentList payments={payments} />
    </>
  );
}
