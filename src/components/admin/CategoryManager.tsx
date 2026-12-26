"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Tag } from "lucide-react";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import ActiveBadge from "@/components/shared/ActiveBadge";
import MessageBox from "@/components/shared/MessageBox";
import { formatCount, formatPrice } from "@/lib/format";
import type { AdminCategory } from "@/types/category";
import CategoryForm from "./CategoryForm";
import ListFilters from "./ListFilters";
import RemoveDialog from "./RemoveDialog";
import RowActions from "./RowActions";

type Props = {
  categories: AdminCategory[];
};

const getUsedText = ({ requestCount }: AdminCategory) =>
  requestCount ? formatCount(requestCount, "request") : "Never used";

const columns: Column<AdminCategory>[] = [
  {
    title: "Category",
    render: (category) => (
      <Link
        href={`/admin/categories/${category._id}`}
        className="inline-flex min-h-11 items-center gap-3.5 font-bold underline underline-offset-3"
      >
        <Image
          src={category.image}
          alt=""
          width={62}
          height={46}
          className="h-[46px] w-[62px] shrink-0 rounded-lg object-cover"
        />
        {category.name}
      </Link>
    ),
  },
  {
    title: "Price per kg",
    right: true,
    render: (category) => formatPrice(category.pricePerKg),
  },
  { title: "Used in", render: getUsedText },
];

export default function CategoryManager({ categories }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategory | null>(null);
  const [removing, setRemoving] = useState<AdminCategory | null>(null);

  const visibleCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!status || category.isActive === (status === "active"))
  );

  const newButton = (
    <button
      type="button"
      onClick={() => setFormOpen(true)}
      className="btn btn-primary h-12 px-5 text-[15px]"
    >
      <Plus size={18} /> New category
    </button>
  );

  return (
    <>
      <PageTitle actions={categories.length > 0 && newButton}>
        Waste categories
      </PageTitle>

      {categories.length === 0 ? (
        <EmptyState
          icon={Tag}
          title="No categories yet"
          text="Add your first material so customers can request a pickup."
        >
          {newButton}
        </EmptyState>
      ) : (
        <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
          <ListFilters
            placeholder="Category name"
            search={search}
            onSearch={setSearch}
            status={status}
            onStatus={setStatus}
          />
          {visibleCategories.length === 0 ? (
            <MessageBox
              title="No categories match"
              text="Check the spelling or clear your filters."
            />
          ) : (
            <DataTable
              rows={visibleCategories}
              columns={columns}
              getKey={(category) => category._id}
              renderBadge={(category) => (
                <ActiveBadge active={category.isActive} />
              )}
              renderActions={(category) => (
                <RowActions
                  name={category.name}
                  onEdit={() => setEditing(category)}
                  onRemove={() => setRemoving(category)}
                />
              )}
            />
          )}
          <p className="mt-4 text-[15px] text-muted">
            {formatCount(visibleCategories.length, "category", "categories")}
          </p>
        </section>
      )}

      {formOpen && <CategoryForm onClose={() => setFormOpen(false)} />}
      {editing && (
        <CategoryForm category={editing} onClose={() => setEditing(null)} />
      )}
      {removing && (
        <RemoveDialog
          path={`/admin/categories/${removing._id}`}
          name={removing.name}
          type="category"
          isUsed={removing.requestCount > 0}
          isActive={removing.isActive}
          usedText={`${formatCount(removing.requestCount, "request")} used this category, so it can’t be deleted. While it’s inactive, customers can’t choose it. Old requests stay the same.`}
          unusedText="No request has used this category, so it can be deleted. This can’t be undone."
          onClose={() => setRemoving(null)}
        />
      )}
    </>
  );
}
