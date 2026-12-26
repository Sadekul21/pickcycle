"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Truck } from "lucide-react";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import ActiveBadge from "@/components/shared/ActiveBadge";
import MessageBox from "@/components/shared/MessageBox";
import { formatCount } from "@/lib/format";
import { getDeactivateText } from "@/lib/people";
import type { Operator } from "@/types/people";
import ListFilters from "./ListFilters";
import OperatorForm from "./OperatorForm";
import RemoveDialog from "./RemoveDialog";
import RowActions from "./RowActions";

type Props = {
  operators: Operator[];
};

const columns: Column<Operator>[] = [
  {
    title: "Operator",
    render: (operator) => (
      <Link
        href={`/admin/operators/${operator._id}`}
        className="inline-flex min-h-11 items-center font-bold underline underline-offset-3"
      >
        {operator.name}
      </Link>
    ),
  },
  { title: "Email", render: (operator) => operator.email },
  { title: "Phone", render: (operator) => operator.phone },
  { title: "Open", right: true, render: (operator) => operator.openCount },
  {
    title: "Completed",
    right: true,
    render: (operator) => operator.completedCount,
  },
];

export default function OperatorManager({ operators }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Operator | null>(null);
  const [removing, setRemoving] = useState<Operator | null>(null);

  const visibleOperators = operators.filter(
    (operator) =>
      `${operator.name} ${operator.email} ${operator.phone}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (!status || operator.isActive === (status === "active"))
  );

  const newButton = (
    <button
      type="button"
      onClick={() => setFormOpen(true)}
      className="btn btn-primary h-12 px-5 text-[15px]"
    >
      <Plus size={18} /> New operator
    </button>
  );

  return (
    <>
      <PageTitle actions={operators.length > 0 && newButton}>
        Operators
      </PageTitle>

      {operators.length === 0 ? (
        <EmptyState
          icon={Truck}
          title="No operators yet"
          text="Add an operator before you approve requests."
        >
          {newButton}
        </EmptyState>
      ) : (
        <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
          <ListFilters
            placeholder="Name, email or phone"
            search={search}
            onSearch={setSearch}
            status={status}
            onStatus={setStatus}
          />
          {visibleOperators.length === 0 ? (
            <MessageBox
              title="No operators match"
              text="Check the spelling or clear your filters."
            />
          ) : (
            <DataTable
              rows={visibleOperators}
              columns={columns}
              getKey={(operator) => operator._id}
              renderBadge={(operator) => (
                <ActiveBadge active={operator.isActive} />
              )}
              renderActions={(operator) => (
                <RowActions
                  name={operator.name}
                  onEdit={() => setEditing(operator)}
                  onRemove={() => setRemoving(operator)}
                />
              )}
            />
          )}
          <p className="mt-4 text-[15px] text-muted">
            {formatCount(visibleOperators.length, "operator")}
          </p>
        </section>
      )}

      {formOpen && <OperatorForm onClose={() => setFormOpen(false)} />}
      {editing && (
        <OperatorForm operator={editing} onClose={() => setEditing(null)} />
      )}
      {removing && (
        <RemoveDialog
          path={`/admin/operators/${removing._id}`}
          name={removing.name}
          type="account"
          isUsed={removing.assignedCount > 0}
          isActive={removing.isActive}
          usedText={`This operator has collection records, so the account can’t be deleted. ${getDeactivateText(removing)}`}
          unusedText="This operator has never been assigned a pickup, so the account can be deleted. This can’t be undone."
          onClose={() => setRemoving(null)}
        />
      )}
    </>
  );
}
