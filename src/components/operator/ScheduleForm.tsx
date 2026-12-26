"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";
import { apiFetch } from "@/lib/api";
import { timeSlots } from "@/lib/pickup";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
  today: string;
  onSaved?: () => void;
};

type Errors = {
  date?: string;
  slot?: string;
  form?: string;
};

export default function ScheduleForm({ request, today, onSaved }: Props) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const isScheduled = request.status === "SCHEDULED";
  const savedDate = request.scheduledDate || request.preferredDate;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const date = String(formData.get("date"));
    const slot = String(formData.get("slot"));

    const newErrors: Errors = {};
    if (!date || date < today) {
      newErrors.date = "Choose a date that is today or later.";
    }
    if (!slot) newErrors.slot = "Choose a time slot.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await apiFetch(`/operator/requests/${request._id}/schedule`, {
        method: "PATCH",
        body: JSON.stringify({ date, slot }),
      });
      toast.success(isScheduled ? "Pickup time changed" : "Pickup time saved");
      onSaved?.();
      router.refresh();
    } catch (error) {
      setErrors({ form: (error as Error).message });
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
      <FormInput
        label="Pickup date"
        name="date"
        type="date"
        min={today}
        defaultValue={savedDate >= today ? savedDate : ""}
        error={errors.date}
      />
      <FormSelect
        label="Time slot"
        name="slot"
        defaultValue={request.scheduledSlot || request.preferredSlot}
        error={errors.slot}
      >
        <option value="">Choose a time slot</option>
        {timeSlots.map((slot) => (
          <option key={slot}>{slot}</option>
        ))}
      </FormSelect>
      {errors.form && <FormError>{errors.form}</FormError>}
      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary h-13 text-[15px]"
      >
        {loading
          ? "Saving..."
          : isScheduled
            ? "Save new time"
            : "Confirm schedule"}
      </button>
    </form>
  );
}
