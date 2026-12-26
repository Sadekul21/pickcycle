"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Modal from "@/components/shared/Modal";
import { apiFetch } from "@/lib/api";

type Props = {
  requestId: string;
  requestNumber: string;
};

export default function CancelRequest({ requestId, requestNumber }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCancel = async () => {
    setLoading(true);
    try {
      await apiFetch(`/requests/${requestId}/cancel`, { method: "PATCH" });
      toast.success("Request cancelled");
    } catch (error) {
      toast.error((error as Error).message);
    }
    setLoading(false);
    setOpen(false);
    router.refresh();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="h-12 cursor-pointer rounded-xl border border-rust/40 bg-white px-5 text-[15px] font-bold text-rust hover:bg-peach"
      >
        Cancel request
      </button>

      {open && (
        <Modal title={`Cancel ${requestNumber}?`} onClose={() => setOpen(false)}>
          <p>
            Your request will be closed and can’t be reopened. You can always
            send a new one.
          </p>
          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
            >
              Keep request
            </button>
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="btn btn-error h-12 px-5 text-[15px]"
            >
              {loading ? "Cancelling..." : "Cancel request"}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
