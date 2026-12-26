"use client";

import { useState } from "react";
import { getDeactivateText } from "@/lib/people";
import type { Operator } from "@/types/people";
import OperatorForm from "./OperatorForm";
import RemoveDialog from "./RemoveDialog";

type Props = {
  operator: Operator;
};

export default function OperatorActions({ operator }: Props) {
  const [editing, setEditing] = useState(false);
  const [deactivating, setDeactivating] = useState(false);

  return (
    <div className="mt-5.5 grid gap-2.5">
      <button
        type="button"
        onClick={() => setEditing(true)}
        className="h-12 cursor-pointer rounded-xl border border-edge text-[15px] font-bold hover:bg-soft"
      >
        Edit operator
      </button>
      {operator.isActive && (
        <button
          type="button"
          onClick={() => setDeactivating(true)}
          className="h-12 cursor-pointer rounded-xl border border-rust/40 text-[15px] font-bold text-rust hover:bg-peach"
        >
          Deactivate
        </button>
      )}

      {editing && (
        <OperatorForm operator={operator} onClose={() => setEditing(false)} />
      )}
      {deactivating && (
        <RemoveDialog
          path={`/admin/operators/${operator._id}`}
          name={operator.name}
          type="account"
          isUsed
          isActive
          usedText={getDeactivateText(operator)}
          unusedText=""
          onClose={() => setDeactivating(false)}
        />
      )}
    </div>
  );
}
