"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";

type Props = {
  requestId: string;
};

export default function ConfirmFee({ requestId }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await apiFetch(`/operator/requests/${requestId}/confirm-fee`, {
        method: "PATCH",
      });
      toast.success("Final fee sent to the customer");
    } catch (error) {
      toast.error((error as Error).message);
    }
    setLoading(false);
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleConfirm}
      disabled={loading}
      className="btn btn-primary mt-4.5 h-13 w-full text-[15px]"
    >
      {loading ? "Saving..." : "Confirm final fee"}
    </button>
  );
}
