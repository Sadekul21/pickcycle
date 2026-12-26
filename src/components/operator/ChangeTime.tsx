"use client";

import { useState } from "react";
import Modal from "@/components/shared/Modal";
import type { PickupRequest } from "@/types/request";
import ScheduleForm from "./ScheduleForm";

type Props = {
  request: PickupRequest;
  today: string;
};

export default function ChangeTime({ request, today }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="h-12 cursor-pointer rounded-xl border border-edge text-[15px] font-bold hover:bg-soft"
      >
        Change time
      </button>
      {open && (
        <Modal
          title="Change the pickup time"
          text="The customer will see the new time."
          onClose={() => setOpen(false)}
        >
          <ScheduleForm
            request={request}
            today={today}
            onSaved={() => setOpen(false)}
          />
        </Modal>
      )}
    </>
  );
}
