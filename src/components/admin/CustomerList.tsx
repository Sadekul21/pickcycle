"use client";

import { useState } from "react";
import Link from "next/link";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";
import MessageBox from "@/components/shared/MessageBox";
import Pagination from "@/components/shared/Pagination";
import { formatCount, formatPrice, formatWeight } from "@/lib/format";
import type { Customer } from "@/types/people";

type Props = {
  customers: Customer[];
};

const perPage = 8;

const columns: Column<Customer>[] = [
  {
    title: "Customer",
    render: (customer) => (
      <Link
        href={`/admin/customers/${customer._id}`}
        className="inline-flex min-h-11 items-center font-bold underline underline-offset-3"
      >
        {customer.name}
      </Link>
    ),
  },
  { title: "Email", render: (customer) => customer.email },
  { title: "Phone", render: (customer) => customer.phone || "Not added" },
  {
    title: "Requests",
    right: true,
    render: (customer) => customer.requestCount,
  },
  {
    title: "Collected",
    right: true,
    render: (customer) => formatWeight(customer.collectedWeight),
  },
  {
    title: "Total paid",
    right: true,
    render: (customer) => formatPrice(customer.totalPaid),
  },
];

export default function CustomerList({ customers }: Props) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recent");
  const [page, setPage] = useState(1);

  const filteredCustomers = customers
    .filter((customer) =>
      `${customer.name} ${customer.email} ${customer.phone}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "requests") return b.requestCount - a.requestCount;
      if (sort === "paid") return b.totalPaid - a.totalPaid;
      return b.lastActive.localeCompare(a.lastActive);
    });

  const total = filteredCustomers.length;
  const start = (page - 1) * perPage;
  const visibleCustomers = filteredCustomers.slice(start, start + perPage);

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-5 grid gap-3.5 md:grid-cols-[2fr_1fr]">
        <FormInput
          label="Search"
          name="search"
          type="search"
          placeholder="Name, email or phone"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <FormSelect
          label="Sort by"
          name="sort"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="recent">Recently active</option>
          <option value="requests">Most requests</option>
          <option value="paid">Highest total paid</option>
        </FormSelect>
      </div>

      {total === 0 ? (
        <MessageBox
          title="No customers match"
          text="Check the spelling or clear your search."
        />
      ) : (
        <>
          <DataTable
            rows={visibleCustomers}
            columns={columns}
            getKey={(customer) => customer._id}
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-muted">
              {start + 1} to {start + visibleCustomers.length} of{" "}
              {formatCount(total, "customer")}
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
