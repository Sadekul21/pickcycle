"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Modal from "@/components/shared/Modal";
import { apiFetch } from "@/lib/api";

type Props = {
  path: string;
  name: string;
  type: string;
  isUsed: boolean;
  isActive: boolean;
  usedText: string;
  unusedText: string;
  onClose: () => void;
};

export default function RemoveDialog({
  path,
  name,
  type,
  isUsed,
  isActive,
  usedText,
  unusedText,
  onClose,
}: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const canDeactivate = isUsed && isActive;
  const action = isUsed ? "Deactivate" : "Delete";

  const handleRemove = async () => {
    setLoading(true);
    try {
      if (isUsed) {
        await apiFetch(`${path}/status`, {
          method: "PATCH",
          body: JSON.stringify({ isActive: false }),
        });
        toast.success(`${name} is inactive now`);
      } else {
        await apiFetch(path, { method: "DELETE" });
        toast.success(`${name} deleted`);
      }
    } catch (error) {
      toast.error((error as Error).message);
    }
    onClose();
    router.refresh();
  };

  return (
    <Modal
      title={
        isUsed && !isActive ? `${name} is inactive` : `${action} ${name}?`
      }
      onClose={onClose}
    >
      <p>{isUsed ? usedText : unusedText}</p>
      <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
        >
          {canDeactivate ? "Keep active" : isUsed ? "Close" : "Keep it"}
        </button>
        {(canDeactivate || !isUsed) && (
          <button
            type="button"
            onClick={handleRemove}
            disabled={loading}
            className="btn btn-error h-12 px-5 text-[15px]"
          >
            {loading ? "Saving..." : isUsed ? action : `${action} ${type}`}
          </button>
        )}
      </div>
    </Modal>
  );
}
