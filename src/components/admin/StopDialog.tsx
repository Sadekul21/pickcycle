"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormTextarea from "@/components/shared/FormTextarea";
import Modal from "@/components/shared/Modal";
import { apiFetch } from "@/lib/api";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
  action: "reject" | "cancel";
  onClose: () => void;
};

export default function StopDialog({ request, action, onClose }: Props) {
  const router = useRouter();
  const [reasonError, setReasonError] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isReject = action === "reject";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const reason = String(formData.get("reason") ?? "").trim();
    if (isReject && !reason) {
      setReasonError("Enter a reason before you reject.");
      return;
    }

    setReasonError("");
    setError("");
    setLoading(true);
    try {
      await apiFetch(`/admin/requests/${request._id}/${action}`, {
        method: "PATCH",
        body: JSON.stringify({ reason }),
      });
      toast.success(isReject ? "Request rejected" : "Request cancelled");
      onClose();
      router.refresh();
    } catch (error) {
      setError((error as Error).message);
      setLoading(false);
    }
  };

  return (
    <Modal
      title={`${isReject ? "Reject" : "Cancel"} ${request.requestNumber}?`}
      text={isReject ? "The customer will see your reason." : undefined}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
        {isReject ? (
          <FormTextarea
            label="Reason"
            name="reason"
            rows={4}
            placeholder="Explain why, in a sentence or two"
            maxLength={500}
            error={reasonError}
          />
        ) : (
          <p>
            The request from {request.customer.name} will be closed. It can’t be
            reopened.
          </p>
        )}
        {error && <FormError>{error}</FormError>}
        <div className="mt-1 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
          >
            Keep request
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-error h-12 px-5 text-[15px]"
          >
            {loading ? "Saving..." : `${isReject ? "Reject" : "Cancel"} request`}
          </button>
        </div>
      </form>
    </Modal>
  );
}
