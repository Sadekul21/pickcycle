"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Modal from "@/components/shared/Modal";
import { apiFetch } from "@/lib/api";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
};

export default function CompleteRequest({ request }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const total = request.items.length;
  const sorted = request.items.filter(
    (item) => item.processingStatus === "PROCESSED"
  ).length;
  const isReady = sorted === total;

  const handleComplete = async () => {
    setLoading(true);
    try {
      await apiFetch(`/operator/recycling/${request._id}/complete`, {
        method: "PATCH",
      });
      toast.success(`${request.requestNumber} completed`);
      router.push(`/operator/requests/${request._id}`);
      router.refresh();
    } catch (error) {
      toast.error((error as Error).message);
      setOpen(false);
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl bg-mint p-6">
      <h2 className="text-[22px]">
        {sorted} of {total} sorted
      </h2>
      <p className="mt-2 mb-4.5">
        {isReady
          ? "Everything is sorted. You can close this request."
          : "Save each material first. Then you can close the request."}
      </p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={!isReady}
        className="btn btn-primary h-13 w-full text-[15px]"
      >
        Mark as completed
      </button>

      {open && (
        <Modal
          title={`Complete ${request.requestNumber}?`}
          onClose={() => setOpen(false)}
        >
          <p>
            {request.customer.name} will see the recycling results and the
            request will be closed.
          </p>
          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
            >
              Not yet
            </button>
            <button
              type="button"
              onClick={handleComplete}
              disabled={loading}
              className="btn btn-primary h-12 px-5 text-[15px]"
            >
              {loading ? "Saving..." : "Mark as completed"}
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}
