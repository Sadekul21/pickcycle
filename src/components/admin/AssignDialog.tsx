"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import Modal from "@/components/shared/Modal";
import { apiFetch } from "@/lib/api";
import { formatCount } from "@/lib/format";
import type { Operator } from "@/types/people";
import type { PickupRequest } from "@/types/request";
import FormButtons from "./FormButtons";

type Props = {
  request: PickupRequest;
  operators: Operator[];
  onClose: () => void;
};

export default function AssignDialog({ request, operators, onClose }: Props) {
  const router = useRouter();
  const currentId = request.operator?._id ?? "";
  const [operatorId, setOperatorId] = useState(currentId);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isNew = request.status === "REQUESTED";
  const activeOperators = operators.filter((operator) => operator.isActive);

  const chooseOperator = (id: string) => {
    setOperatorId(id);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!operatorId) {
      setError("Choose an operator first.");
      return;
    }
    if (operatorId === currentId) {
      setError("This operator already has the request. Choose someone else.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const action = isNew ? "approve" : "operator";
      await apiFetch(`/admin/requests/${request._id}/${action}`, {
        method: "PATCH",
        body: JSON.stringify({ operatorId }),
      });
      toast.success(isNew ? "Request approved" : "Operator changed");
      onClose();
      router.refresh();
    } catch (error) {
      setError((error as Error).message);
      setLoading(false);
    }
  };

  return (
    <Modal
      title={isNew ? `Approve ${request.requestNumber}` : "Change operator"}
      text={
        isNew
          ? "Choose who will collect it."
          : "You can do this until the waste is collected."
      }
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="grid gap-3.5">
        {activeOperators.length === 0 ? (
          <p>
            There’s no active operator yet. Add one from the Operators page
            first.
          </p>
        ) : (
          <div role="radiogroup" aria-label="Operator" className="grid gap-2.5">
            {activeOperators.map((operator) => (
              <label
                key={operator._id}
                className={`flex min-h-15 cursor-pointer items-center gap-3.5 rounded-xl border-2 px-4 py-2.5 ${
                  operatorId === operator._id
                    ? "border-forest bg-mint/40"
                    : "border-line hover:border-edge"
                }`}
              >
                <input
                  type="radio"
                  name="operator"
                  value={operator._id}
                  checked={operatorId === operator._id}
                  onChange={() => chooseOperator(operator._id)}
                  className="size-5 shrink-0 accent-forest"
                />
                <span className="min-w-0">
                  <b className="block break-words">{operator.name}</b>
                  <span className="text-sm text-muted">
                    {formatCount(operator.openCount, "open pickup")}
                  </span>
                </span>
              </label>
            ))}
          </div>
        )}

        {error && <FormError>{error}</FormError>}
        <p className="text-sm text-muted">Only active operators are listed.</p>
        <FormButtons
          label={isNew ? "Approve and assign" : "Change operator"}
          loading={loading}
          disabled={activeOperators.length === 0}
          onCancel={onClose}
        />
      </form>
    </Modal>
  );
}
