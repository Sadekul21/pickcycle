"use client";

import { useState } from "react";
import Link from "next/link";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";
import MessageBox from "@/components/shared/MessageBox";
import Pagination from "@/components/shared/Pagination";
import { PaymentBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { formatCount, formatDate } from "@/lib/format";
import {
  getFee,
  getFeeText,
  paymentOptions,
  statusOptions,
} from "@/lib/requests";
import type { PickupRequest } from "@/types/request";

type Props = {
  requests: PickupRequest[];
};

const perPage = 8;

const emptyFilters = {
  search: "",
  status: "",
  payment: "",
  area: "",
  sort: "newest",
};

const columns: Column<PickupRequest>[] = [
  {
    title: "Request",
    render: (request) => (
      <Link
        href={`/admin/requests/${request._id}`}
        className="inline-flex min-h-11 items-center font-bold whitespace-nowrap underline underline-offset-3"
      >
        {request.requestNumber}
      </Link>
    ),
  },
  { title: "Customer", render: (request) => request.customer.name },
  { title: "Area", render: (request) => request.area.name },
  {
    title: "Date",
    render: (request) => formatDate(request.createdAt, "short"),
  },
  {
    title: "Operator",
    render: (request) => request.operator?.name || "Not assigned",
  },
  { title: "Fee", right: true, render: getFeeText },
  {
    title: "Payment",
    render: (request) => <PaymentBadge status={request.paymentStatus} />,
  },
];

export default function AdminRequestList({ requests }: Props) {
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const { search, status, payment, area, sort } = filters;

  const changeFilter = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setPage(1);
  };

  const areaNames = [
    ...new Set(requests.map((request) => request.area.name)),
  ].sort();

  const filteredRequests = requests
    .filter(
      (request) =>
        `${request.requestNumber} ${request.customer.name}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()) &&
        (!status || request.status === status) &&
        (!payment || request.paymentStatus === payment) &&
        (!area || request.area.name === area)
    )
    .sort((a, b) => {
      if (sort === "fee") return getFee(b) - getFee(a);
      const difference = a.createdAt.localeCompare(b.createdAt);
      return sort === "oldest" ? difference : -difference;
    });

  const total = filteredRequests.length;
  const start = (page - 1) * perPage;
  const visibleRequests = filteredRequests.slice(start, start + perPage);

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-5 grid grid-cols-2 gap-3.5 md:grid-cols-4 xl:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-4 xl:col-span-1">
          <FormInput
            label="Search"
            name="search"
            type="search"
            placeholder="Request number or customer"
            value={search}
            onChange={changeFilter}
          />
        </div>
        <FormSelect
          label="Request status"
          name="status"
          value={status}
          onChange={changeFilter}
        >
          <option value="">All statuses</option>
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.text}
            </option>
          ))}
        </FormSelect>
        <FormSelect
          label="Payment status"
          name="payment"
          value={payment}
          onChange={changeFilter}
        >
          <option value="">All</option>
          {paymentOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.text}
            </option>
          ))}
        </FormSelect>
        <FormSelect
          label="Area"
          name="area"
          value={area}
          onChange={changeFilter}
        >
          <option value="">All areas</option>
          {areaNames.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </FormSelect>
        <FormSelect
          label="Sort by"
          name="sort"
          value={sort}
          onChange={changeFilter}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="fee">Highest fee</option>
        </FormSelect>
      </div>

      {total === 0 ? (
        <MessageBox
          title="No requests match"
          text="Check the spelling or clear your filters."
        >
          <button
            type="button"
            onClick={() => setFilters(emptyFilters)}
            className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
          >
            Clear filters
          </button>
        </MessageBox>
      ) : (
        <>
          <DataTable
            rows={visibleRequests}
            columns={columns}
            getKey={(request) => request._id}
            renderBadge={(request) => <StatusBadge status={request.status} />}
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-muted">
              {start + 1} to {start + visibleRequests.length} of{" "}
              {formatCount(total, "request")}
            </p>
            <Pagination
              page={page}
              totalPages={Math.ceil(total / perPage)}
              onChange={setPage}
            />
          </div>
        </>
      )}
    </section>
  );
}
