"use client";

import { useState } from "react";
import Link from "next/link";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import Pagination from "@/components/shared/Pagination";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatCount, formatDate } from "@/lib/format";
import { getFeeText, getWeightText } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";

type Props = {
  title: string;
  requests: PickupRequest[];
  showCustomer?: boolean;
};

const perPage = 5;

const numberColumn: Column<PickupRequest> = {
  title: "Request",
  render: (request) => (
    <Link
      href={`/admin/requests/${request._id}`}
      className="inline-flex min-h-11 items-center font-bold whitespace-nowrap underline underline-offset-3"
    >
      {request.requestNumber}
    </Link>
  ),
};

const weightColumn: Column<PickupRequest> = {
  title: "Weight",
  right: true,
  render: getWeightText,
};

const operatorColumns: Column<PickupRequest>[] = [
  numberColumn,
  { title: "Customer", render: (request) => request.customer.name },
  {
    title: "Pickup date",
    render: (request) =>
      formatDate(request.scheduledDate || request.preferredDate, "short"),
  },
  weightColumn,
];

const customerColumns: Column<PickupRequest>[] = [
  numberColumn,
  {
    title: "Date",
    render: (request) => formatDate(request.createdAt, "short"),
  },
  weightColumn,
  { title: "Fee", right: true, render: getFeeText },
];

export default function PersonRequests({
  title,
  requests,
  showCustomer,
}: Props) {
  const [page, setPage] = useState(1);
  const start = (page - 1) * perPage;
  const visibleRequests = requests.slice(start, start + perPage);

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <h2 className="mb-4 text-xl">{title}</h2>
      {requests.length === 0 ? (
        <p className="text-muted">No requests yet.</p>
      ) : (
        <>
          <DataTable
            rows={visibleRequests}
            columns={showCustomer ? operatorColumns : customerColumns}
            getKey={(request) => request._id}
            renderBadge={(request) => <StatusBadge status={request.status} />}
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-muted">
              {start + 1} to {start + visibleRequests.length} of{" "}
              {formatCount(requests.length, "request")}
            </p>
            <Pagination
              page={page}
              totalPages={Math.ceil(requests.length / perPage)}
              onChange={setPage}
            />
          </div>
        </>
      )}
    </section>
  );
}
