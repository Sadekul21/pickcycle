"use client";

import { useState } from "react";
import Link from "next/link";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import Pagination from "@/components/shared/Pagination";
import { PaymentBadge } from "@/components/shared/StatusBadge";
import { formatCount, formatDate, formatPrice } from "@/lib/format";
import type { Payment } from "@/types/payment";

type Props = {
  payments: Payment[];
};

const perPage = 8;

const columns: Column<Payment>[] = [
  {
    title: "Request",
    render: (payment) => (
      <b className="whitespace-nowrap">{payment.requestNumber}</b>
    ),
  },
  {
    title: "Transaction ID",
    render: (payment) => (
      <span className="wrap-anywhere">{payment.transactionId || "–"}</span>
    ),
  },
  {
    title: "Amount",
    right: true,
    render: (payment) => formatPrice(payment.amount),
  },
  { title: "Method", render: (payment) => payment.method },
  {
    title: "Date",
    render: (payment) =>
      formatDate(payment.paidAt ?? payment.createdAt, "short"),
  },
];

export default function PaymentList({ payments }: Props) {
  const [page, setPage] = useState(1);

  const start = (page - 1) * perPage;
  const visiblePayments = payments.slice(start, start + perPage);

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <h2 className="mb-4 text-xl">Payment history</h2>
      <DataTable
        rows={visiblePayments}
        columns={columns}
        getKey={(payment) => payment._id}
        renderBadge={(payment) => <PaymentBadge status={payment.status} />}
        renderActions={(payment) => (
          <Link
            href={`/dashboard/payments/${payment._id}`}
            aria-label={`View details of the payment for ${payment.requestNumber}`}
            className="flex h-11 items-center rounded-xl border border-edge px-4 text-[15px] font-bold whitespace-nowrap hover:bg-soft"
          >
            View details
          </Link>
        )}
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[15px] text-muted">
          {start + 1} to {start + visiblePayments.length} of{" "}
          {formatCount(payments.length, "payment")}
        </p>
        <Pagination
          page={page}
          totalPages={Math.ceil(payments.length / perPage)}
          onChange={setPage}
        />
      </div>
    </section>
  );
}
