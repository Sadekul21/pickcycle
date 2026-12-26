"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";
import FormTextarea from "@/components/shared/FormTextarea";
import ProcessingBadge from "@/components/shared/ProcessingBadge";
import { apiFetch } from "@/lib/api";
import { formatNumber, formatWeight } from "@/lib/format";
import type { RecyclingCenter } from "@/types/center";
import type { RequestItem } from "@/types/request";

type Props = {
  requestId: string;
  item: RequestItem;
  centers: RecyclingCenter[];
};

const round = (weight: number) => Math.round(weight * 100) / 100;

const checkWeights = (recyclable: string, other: string, collected: number) => {
  if (!recyclable || !other) {
    return {
      ok: false,
      text: `Enter both weights. They must add up to ${formatWeight(collected)}.`,
    };
  }
  if (Number(recyclable) < 0 || Number(other) < 0) {
    return { ok: false, text: "Weights can’t be below 0." };
  }

  const total = round(Number(recyclable) + Number(other));
  if (total !== collected) {
    return {
      ok: false,
      text: `This adds up to ${formatWeight(total)}. It must be exactly ${formatWeight(collected)}.`,
    };
  }
  return {
    ok: true,
    text: `${formatNumber(Number(recyclable))} + ${formatNumber(Number(other))} = ${formatWeight(collected)}. The weights match.`,
  };
};

export default function RecyclingItem({ requestId, item, centers }: Props) {
  const router = useRouter();
  const isSaved = item.processingStatus === "PROCESSED";
  const collected = round(item.actualWeight ?? 0);

  const matchingCenters = centers.filter(
    ({ materials }) =>
      materials.length === 0 ||
      materials.some(({ _id }) => _id === item.category)
  );
  const savedCenter = matchingCenters.find(
    ({ _id }) => _id === item.recyclingCenterId
  );

  const [recyclable, setRecyclable] = useState(
    String(item.recyclableWeight ?? "")
  );
  const [other, setOther] = useState(String(item.nonRecyclableWeight ?? ""));
  const [centerId, setCenterId] = useState(savedCenter?._id ?? "");
  const [notes, setNotes] = useState(item.processingNotes);
  const [editing, setEditing] = useState(!isSaved);
  const [tried, setTried] = useState(false);
  const [saving, setSaving] = useState(false);

  const result = checkWeights(recyclable, other, collected);
  const center = matchingCenters.find(({ _id }) => _id === centerId);
  const showError = !result.ok && (tried || Boolean(recyclable && other));

  let messageStyle = "bg-ice";
  if (result.ok) messageStyle = "bg-mint";
  if (showError) messageStyle = "bg-peach text-rust";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (!result.ok) return;

    setSaving(true);
    try {
      await apiFetch(
        `/operator/recycling/${requestId}/items/${item.category}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            recyclableWeight: Number(recyclable),
            nonRecyclableWeight: Number(other),
            centerId,
            notes,
          }),
        }
      );
      toast.success(`${item.name} saved`);
      setEditing(false);
      router.refresh();
    } catch (error) {
      toast.error((error as Error).message);
    }
    setSaving(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-white p-4.5 md:p-6"
    >
      <div className="mb-4.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="text-[21px]">
          {item.name}, {formatWeight(collected)} collected
        </h2>
        <ProcessingBadge processed={isSaved} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          label="Recyclable (kg)"
          name={`recyclable-${item.category}`}
          type="number"
          inputMode="decimal"
          min={0}
          step={0.1}
          value={recyclable}
          onChange={(e) => setRecyclable(e.target.value)}
          disabled={!editing}
        />
        <FormInput
          label="Non-recyclable (kg)"
          name={`other-${item.category}`}
          type="number"
          inputMode="decimal"
          min={0}
          step={0.1}
          value={other}
          onChange={(e) => setOther(e.target.value)}
          disabled={!editing}
        />
      </div>

      <p
        role="status"
        className={`my-4 rounded-xl px-4 py-3 text-[15px] font-bold ${messageStyle}`}
      >
        {editing
          ? result.text
          : `${formatWeight(Number(recyclable))} recyclable, ${formatWeight(Number(other))} not. Saved.`}
      </p>

      <div className="grid items-start gap-4 sm:grid-cols-2">
        <FormSelect
          label="Recycling center (optional)"
          name={`center-${item.category}`}
          value={centerId}
          onChange={(e) => setCenterId(e.target.value)}
          disabled={!editing}
          hint={center ? center.address : "Nothing was sent to a center."}
        >
          <option value="">No center</option>
          {matchingCenters.map(({ _id, name }) => (
            <option key={_id} value={_id}>
              {name}
            </option>
          ))}
        </FormSelect>
        <FormTextarea
          label="Processing notes (optional)"
          name={`notes-${item.category}`}
          rows={2}
          placeholder="Labels removed, caps sorted"
          maxLength={300}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          disabled={!editing}
        />
      </div>

      {editing ? (
        <button
          key="save"
          type="submit"
          disabled={saving}
          className="btn btn-neutral mt-4.5 h-12 px-5 text-[15px]"
        >
          {saving ? "Saving..." : `Save ${item.name}`}
        </button>
      ) : (
        <button
          key="edit"
          type="button"
          onClick={() => setEditing(true)}
          className="mt-4.5 h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
        >
          Edit
        </button>
      )}
    </form>
  );
}
