"use client";

import { useState } from "react";
import Link from "next/link";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";
import MessageBox from "@/components/shared/MessageBox";
import Pagination from "@/components/shared/Pagination";
import ProcessingBadge from "@/components/shared/ProcessingBadge";
import { formatCount, formatDate } from "@/lib/format";
import { getMaterials, getWeightText } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";

type Props = {
  requests: PickupRequest[];
};

const perPage = 8;

const isCompleted = (request: PickupRequest) => request.status === "COMPLETED";

const getSortedText = ({ items }: PickupRequest) => {
  const sorted = items.filter((item) => item.processingStatus === "PROCESSED");
  return `${sorted.length} of ${items.length}`;
};

const columns: Column<PickupRequest>[] = [
  {
    title: "Request",
    render: (request) => (
      <Link
        href={`/operator/${isCompleted(request) ? "requests" : "recycling"}/${request._id}`}
        className="inline-flex min-h-11 items-center font-bold whitespace-nowrap underline underline-offset-3"
      >
        {request.requestNumber}
      </Link>
    ),
  },
  { title: "Customer", render: (request) => request.customer.name },
  { title: "Materials", render: getMaterials },
  { title: "Collected", right: true, render: getWeightText },
  {
    title: "Collected on",
    render: (request) => formatDate(request.collectedAt ?? "", "short"),
  },
  { title: "Sorted", render: getSortedText },
];

export default function RecyclingList({ requests }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const filteredRequests = requests.filter(
    (request) =>
      `${request.requestNumber} ${request.customer.name}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (!status || isCompleted(request) === (status === "processed"))
  );

  const total = filteredRequests.length;
  const start = (page - 1) * perPage;
  const visibleRequests = filteredRequests.slice(start, start + perPage);

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-5 grid gap-3.5 md:grid-cols-[2fr_1fr]">
        <FormInput
          label="Search"
          name="search"
          type="search"
          placeholder="Request number or customer"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <FormSelect
          label="Processing status"
          name="status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="processed">Processed</option>
        </FormSelect>
      </div>

      {total === 0 ? (
        <MessageBox
          title="No records match"
          text="Check the spelling or clear your filters."
        />
      ) : (
        <>
          <DataTable
            rows={visibleRequests}
            columns={columns}
            getKey={(request) => request._id}
            renderBadge={(request) => (
              <ProcessingBadge processed={isCompleted(request)} />
            )}
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-muted">
              {start + 1} to {start + visibleRequests.length} of{" "}
              {formatCount(total, "record")}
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
