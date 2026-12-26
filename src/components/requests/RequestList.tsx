"use client";

import { useState } from "react";
import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";
import Pagination from "@/components/shared/Pagination";
import { getFee, statusOptions } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";
import RequestTable from "./RequestTable";

type Props = {
  requests: PickupRequest[];
};

const perPage = 8;

export default function RequestList({ requests }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const filteredRequests = requests
    .filter(
      (request) =>
        request.requestNumber
          .toLowerCase()
          .includes(search.trim().toLowerCase()) &&
        (!status || request.status === status)
    )
    .sort((a, b) => {
      if (sort === "fee") return getFee(b) - getFee(a);
      const difference = a.createdAt.localeCompare(b.createdAt);
      return sort === "oldest" ? difference : -difference;
    });

  const total = filteredRequests.length;
  const start = (page - 1) * perPage;
  const visibleRequests = filteredRequests.slice(start, start + perPage);

  const clearFilters = () => {
    setSearch("");
    setStatus("");
    setPage(1);
  };

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-5 grid grid-cols-2 gap-3.5 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <FormInput
            label="Search"
            name="search"
            type="search"
            placeholder="Request number"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <FormSelect
          label="Status"
          name="status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All statuses</option>
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.text}
            </option>
          ))}
        </FormSelect>
        <FormSelect
          label="Sort by"
          name="sort"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="fee">Highest fee</option>
        </FormSelect>
      </div>

      {total === 0 ? (
        <div className="px-4 py-14 text-center">
          <h2 className="text-[23px]">No requests match</h2>
          <p className="mt-2 text-muted">
            Check the spelling or clear your filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <RequestTable requests={visibleRequests} />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-muted">
              {start + 1} to {start + visibleRequests.length} of {total}{" "}
              {total === 1 ? "request" : "requests"}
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
