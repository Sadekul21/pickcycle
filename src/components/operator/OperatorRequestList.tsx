"use client";

import { useState } from "react";
import Link from "next/link";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";
import MessageBox from "@/components/shared/MessageBox";
import Pagination from "@/components/shared/Pagination";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatCount, formatDate, formatWeight } from "@/lib/format";
import { getMaterials, statusOptions } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";

type Props = {
  requests: PickupRequest[];
};

const perPage = 8;

const emptyFilters = { search: "", status: "", area: "", sort: "newest" };

const operatorStatuses = statusOptions.filter(
  (option) => option.value !== "REQUESTED"
);

const getPickupDate = (request: PickupRequest) =>
  request.scheduledDate || request.preferredDate;

const columns: Column<PickupRequest>[] = [
  {
    title: "Request",
    render: (request) => (
      <Link
        href={`/operator/requests/${request._id}`}
        className="inline-flex min-h-11 items-center font-bold whitespace-nowrap underline underline-offset-3"
      >
        {request.requestNumber}
      </Link>
    ),
  },
  { title: "Customer", render: (request) => request.customer.name },
  {
    title: "Address",
    render: (request) => `${request.address}, ${request.area.name}`,
  },
  {
    title: "Preferred date",
    render: (request) => formatDate(request.preferredDate, "short"),
  },
  { title: "Materials", render: getMaterials },
  {
    title: "Estimated",
    right: true,
    render: (request) =>
      formatWeight(
        request.items.reduce((sum, item) => sum + item.estimatedWeight, 0)
      ),
  },
];

export default function OperatorRequestList({ requests }: Props) {
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const { search, status, area, sort } = filters;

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
        (!area || request.area.name === area)
    )
    .sort((a, b) => {
      if (sort === "pickup") {
        return getPickupDate(a).localeCompare(getPickupDate(b));
      }
      const difference = a.createdAt.localeCompare(b.createdAt);
      return sort === "oldest" ? difference : -difference;
    });

  const total = filteredRequests.length;
  const start = (page - 1) * perPage;
  const visibleRequests = filteredRequests.slice(start, start + perPage);

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-5 grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-3 xl:col-span-1">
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
          label="Status"
          name="status"
          value={status}
          onChange={changeFilter}
        >
          <option value="">All statuses</option>
          {operatorStatuses.map((option) => (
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
        <div className="col-span-2 md:col-span-1">
          <FormSelect
            label="Sort by"
            name="sort"
            value={sort}
            onChange={changeFilter}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="pickup">Pickup date</option>
          </FormSelect>
        </div>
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
