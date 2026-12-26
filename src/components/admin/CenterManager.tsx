"use client";

import { useState } from "react";
import { Plus, Warehouse } from "lucide-react";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import ActiveBadge from "@/components/shared/ActiveBadge";
import MessageBox from "@/components/shared/MessageBox";
import { formatCount, formatWeight } from "@/lib/format";
import type { AdminCategory } from "@/types/category";
import type { AdminCenter } from "@/types/center";
import CenterForm from "./CenterForm";
import ListFilters from "./ListFilters";
import RemoveDialog from "./RemoveDialog";
import RowActions from "./RowActions";

type Props = {
  centers: AdminCenter[];
  categories: AdminCategory[];
};

const getRecycledRate = ({ receivedWeight, recycledWeight }: AdminCenter) =>
  receivedWeight
    ? `${Math.round((recycledWeight / receivedWeight) * 100)}%`
    : "–";

const columns: Column<AdminCenter>[] = [
  { title: "Center", render: (center) => <b>{center.name}</b> },
  { title: "Location", render: (center) => center.address },
  {
    title: "Materials",
    render: (center) =>
      center.materials.map(({ name }) => name).join(", ") || "All",
  },
  {
    title: "Received",
    right: true,
    render: (center) => formatWeight(center.receivedWeight),
  },
  { title: "Recycled", right: true, render: getRecycledRate },
];

export default function CenterManager({ centers, categories }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCenter | null>(null);
  const [removing, setRemoving] = useState<AdminCenter | null>(null);

  const visibleCenters = centers.filter(
    (center) =>
      `${center.name} ${center.address}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (!status || center.isActive === (status === "active"))
  );

  const newButton = (
    <button
      type="button"
      onClick={() => setFormOpen(true)}
      className="btn btn-primary h-12 px-5 text-[15px]"
    >
      <Plus size={18} /> New center
    </button>
  );

  return (
    <>
      <PageTitle actions={centers.length > 0 && newButton}>
        Recycling centers
      </PageTitle>

      {centers.length === 0 ? (
        <EmptyState
          icon={Warehouse}
          title="No recycling centers yet"
          text="Operators can still record results without a center."
        >
          {newButton}
        </EmptyState>
      ) : (
        <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
          <ListFilters
            placeholder="Center or city"
            search={search}
            onSearch={setSearch}
            status={status}
            onStatus={setStatus}
          />
          {visibleCenters.length === 0 ? (
            <MessageBox
              title="No centers match"
              text="Check the spelling or clear your filters."
            />
          ) : (
            <DataTable
              rows={visibleCenters}
              columns={columns}
              getKey={(center) => center._id}
              renderBadge={(center) => <ActiveBadge active={center.isActive} />}
              renderActions={(center) => (
                <RowActions
                  name={center.name}
                  onEdit={() => setEditing(center)}
                  onRemove={() => setRemoving(center)}
                />
              )}
            />
          )}
          <p className="mt-4 text-[15px] text-muted">
            {formatCount(visibleCenters.length, "center")}
          </p>
        </section>
      )}

      {formOpen && (
        <CenterForm
          categories={categories}
          onClose={() => setFormOpen(false)}
        />
      )}
      {editing && (
        <CenterForm
          center={editing}
          categories={categories}
          onClose={() => setEditing(null)}
        />
      )}
      {removing && (
        <RemoveDialog
          path={`/admin/centers/${removing._id}`}
          name={removing.name}
          type="center"
          isUsed={removing.recordCount > 0}
          isActive={removing.isActive}
          usedText="Recycling records use this center, so it can’t be deleted. While it’s inactive, operators can’t choose it for new records."
          unusedText="No recycling record uses this center, so it can be deleted. This can’t be undone."
          onClose={() => setRemoving(null)}
        />
      )}
    </>
  );
}
