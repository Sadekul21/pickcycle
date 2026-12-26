"use client";

import { useState } from "react";
import { MapPin, Plus } from "lucide-react";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import ActiveBadge from "@/components/shared/ActiveBadge";
import MessageBox from "@/components/shared/MessageBox";
import { formatCount } from "@/lib/format";
import type { AdminArea } from "@/types/area";
import AreaForm from "./AreaForm";
import ListFilters from "./ListFilters";
import RemoveDialog from "./RemoveDialog";
import RowActions from "./RowActions";

type Props = {
  areas: AdminArea[];
};

const columns: Column<AdminArea>[] = [
  { title: "Area", render: (area) => <b>{area.name}</b> },
  { title: "City or district", render: (area) => area.city },
  { title: "Description", render: (area) => area.description },
  { title: "Pickups", right: true, render: (area) => area.requestCount },
];

export default function AreaManager({ areas }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminArea | null>(null);
  const [removing, setRemoving] = useState<AdminArea | null>(null);

  const visibleAreas = areas.filter(
    (area) =>
      `${area.name} ${area.city}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (!status || area.isActive === (status === "active"))
  );

  const newButton = (
    <button
      type="button"
      onClick={() => setFormOpen(true)}
      className="btn btn-primary h-12 px-5 text-[15px]"
    >
      <Plus size={18} /> New area
    </button>
  );

  return (
    <>
      <PageTitle actions={areas.length > 0 && newButton}>
        Service areas
      </PageTitle>

      {areas.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="No service areas yet"
          text="Customers can only book in areas you add here."
        >
          {newButton}
        </EmptyState>
      ) : (
        <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
          <ListFilters
            placeholder="Area or city"
            search={search}
            onSearch={setSearch}
            status={status}
            onStatus={setStatus}
          />
          {visibleAreas.length === 0 ? (
            <MessageBox
              title="No areas match"
              text="Check the spelling or clear your filters."
            />
          ) : (
            <DataTable
              rows={visibleAreas}
              columns={columns}
              getKey={(area) => area._id}
              renderBadge={(area) => <ActiveBadge active={area.isActive} />}
              renderActions={(area) => (
                <RowActions
                  name={area.name}
                  onEdit={() => setEditing(area)}
                  onRemove={() => setRemoving(area)}
                />
              )}
            />
          )}
          <p className="mt-4 text-[15px] text-muted">
            {formatCount(visibleAreas.length, "area")}
          </p>
        </section>
      )}

      {formOpen && <AreaForm onClose={() => setFormOpen(false)} />}
      {editing && <AreaForm area={editing} onClose={() => setEditing(null)} />}
      {removing && (
        <RemoveDialog
          path={`/admin/areas/${removing._id}`}
          name={removing.name}
          type="area"
          isUsed={removing.requestCount > 0}
          isActive={removing.isActive}
          usedText={`${formatCount(removing.requestCount, "request")} used this area, so it can’t be deleted. While it’s inactive, new requests can’t choose it.`}
          unusedText="No request has used this area, so it can be deleted. This can’t be undone."
          onClose={() => setRemoving(null)}
        />
      )}
    </>
  );
}
