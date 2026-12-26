"use client";

import { useState } from "react";
import type { Operator } from "@/types/people";
import type { PickupRequest } from "@/types/request";
import AssignDialog from "./AssignDialog";
import StopDialog from "./StopDialog";

type Props = {
  request: PickupRequest;
  operators: Operator[];
};

const buttonClass =
  "h-12 cursor-pointer rounded-xl border text-[15px] font-bold";

export default function RequestActions({ request, operators }: Props) {
  const [dialog, setDialog] = useState<"assign" | "reject" | "cancel" | null>(
    null
  );
  const { operator } = request;
  const isNew = request.status === "REQUESTED";
  const closeDialog = () => setDialog(null);

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      {isNew ? (
        <>
          <h2 className="text-xl">Review this request</h2>
          <p className="mt-2 text-muted">
            Check the address and materials, then choose an operator.
          </p>
        </>
      ) : (
        <>
          <h2 className="mb-4 text-xl">Assigned operator</h2>
          <dl className="grid gap-4 text-[15px]">
            <div>
              <dt className="text-sm text-muted">Name</dt>
              <dd className="mt-0.5 font-bold break-words">
                {operator?.name || "Account removed"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Phone</dt>
              <dd className="mt-0.5 font-bold">{operator?.phone || "None"}</dd>
            </div>
          </dl>
        </>
      )}

      <div className="mt-5 grid gap-2.5">
        {isNew ? (
          <button
            type="button"
            onClick={() => setDialog("assign")}
            className="btn btn-primary h-13 text-[15px]"
          >
            Approve and assign
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setDialog("assign")}
            className={`${buttonClass} border-edge hover:bg-soft`}
          >
            Change operator
          </button>
        )}
        <button
          type="button"
          onClick={() => setDialog("reject")}
          className={`${buttonClass} border-rust/40 text-rust hover:bg-peach`}
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => setDialog("cancel")}
          className={`${buttonClass} border-edge hover:bg-soft`}
        >
          Cancel for customer
        </button>
      </div>

      {dialog === "assign" && (
        <AssignDialog
          request={request}
          operators={operators}
          onClose={closeDialog}
        />
      )}
      {(dialog === "reject" || dialog === "cancel") && (
        <StopDialog request={request} action={dialog} onClose={closeDialog} />
      )}
    </section>
  );
}
