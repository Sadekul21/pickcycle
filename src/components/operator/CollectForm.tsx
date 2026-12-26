"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";
import FormTextarea from "@/components/shared/FormTextarea";
import ImageInput from "@/components/shared/ImageInput";
import Modal from "@/components/shared/Modal";
import { apiFetch } from "@/lib/api";
import { formatPrice, formatWeight } from "@/lib/format";
import { getItemTotal } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
  today: string;
};

const maxWeight = 5000;

const isValidWeight = (weight: string) =>
  Number(weight) > 0 && Number(weight) <= maxWeight;

export default function CollectForm({ request, today }: Props) {
  const router = useRouter();
  const [weights, setWeights] = useState<Record<string, string>>({});
  const [collectedOn, setCollectedOn] = useState(today);
  const [note, setNote] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const items = request.items.map((item) => {
    const weight = weights[item.category] ?? "";
    const kg = Number(weight) || 0;
    return { ...item, weight, kg, total: getItemTotal(kg, item.pricePerKg) };
  });
  const totalWeight = items.reduce((sum, item) => sum + item.kg, 0);
  const totalFee = items.reduce((sum, item) => sum + item.total, 0);

  const isDateValid = Boolean(collectedOn) && collectedOn <= today;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!isDateValid || !items.every((item) => isValidWeight(item.weight))) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setConfirming(true);
  };

  const saveCollection = async () => {
    setSaving(true);
    try {
      await apiFetch(`/operator/requests/${request._id}/collect`, {
        method: "PATCH",
        body: JSON.stringify({
          items: items.map(({ category, kg }) => ({ category, weight: kg })),
          collectedOn,
          note,
          image,
        }),
      });
      toast.success("Weights saved");
      router.push(`/operator/requests/${request._id}`);
      router.refresh();
    } catch (error) {
      setError((error as Error).message);
      setConfirming(false);
      setSaving(false);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid items-start gap-4 lg:grid-cols-[1.7fr_1fr]"
      >
        <div className="grid min-w-0 gap-4">
          <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
            <h2 className="text-xl">Weight of each material</h2>
            <p className="mt-1.5 mb-4 text-muted">Enter what the scale shows.</p>
            {items.map((item) => (
              <div
                key={item.category}
                className="grid items-start gap-3 border-t border-line py-4 sm:grid-cols-[1fr_220px]"
              >
                <div className="sm:pt-4">
                  <b className="block text-[17px]">{item.name}</b>
                  <span className="text-muted">
                    Estimated {formatWeight(item.estimatedWeight)}
                  </span>
                </div>
                <FormInput
                  label="Actual weight (kg)"
                  name={`weight-${item.category}`}
                  type="number"
                  inputMode="decimal"
                  min={0.1}
                  step={0.1}
                  value={item.weight}
                  onChange={(e) =>
                    setWeights({ ...weights, [item.category]: e.target.value })
                  }
                  error={
                    showErrors && !isValidWeight(item.weight)
                      ? `Enter a weight above 0, up to ${maxWeight} kg.`
                      : undefined
                  }
                />
              </div>
            ))}
          </section>

          <section className="grid gap-4.5 rounded-2xl border border-line bg-white p-4.5 md:p-6">
            <h2 className="text-xl">Proof and notes</h2>
            <ImageInput
              label="Photo of the collection (optional)"
              value={image}
              onChange={setImage}
              onUploading={setUploading}
            />
            <FormInput
              label="Collected on"
              name="collectedOn"
              type="date"
              max={today}
              value={collectedOn}
              onChange={(e) => setCollectedOn(e.target.value)}
              error={
                showErrors && !isDateValid
                  ? "Choose today or an earlier date."
                  : undefined
              }
            />
            <FormTextarea
              label="Collection notes (optional)"
              name="note"
              placeholder="All items clean and dry"
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </section>
        </div>

        <aside className="min-w-0 rounded-2xl bg-forest p-6 text-soft">
          <h2 className="text-xl">Final fee</h2>
          <p className="mt-1.5 mb-3.5 text-sm text-haze">
            Actual weight × saved price per kg. Nobody can edit it by hand.
          </p>
          {items.map((item) => (
            <div
              key={item.category}
              className="flex justify-between gap-3.5 border-t border-pine py-2.5"
            >
              <span>
                {item.name}
                <span className="block text-sm text-haze">
                  {formatWeight(item.kg)} × {formatPrice(item.pricePerKg)}
                </span>
              </span>
              <b className="whitespace-nowrap">{formatPrice(item.total)}</b>
            </div>
          ))}
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 border-t border-edge pt-3.5">
            <b>Total, {formatWeight(totalWeight)}</b>
            <b className="text-[30px] leading-tight tracking-tight">
              {formatPrice(totalFee)}
            </b>
          </div>
          {error && (
            <div className="mt-4">
              <FormError>{error}</FormError>
            </div>
          )}
          <button
            type="submit"
            disabled={uploading}
            className="btn btn-primary mt-5 h-13 w-full text-base"
          >
            Save weights
          </button>
        </aside>
      </form>

      {confirming && (
        <Modal
          title="Save these weights?"
          text="You can’t change them afterwards."
          onClose={() => setConfirming(false)}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-xl bg-mint px-5 py-4">
            <b>{formatWeight(totalWeight)} collected</b>
            <b className="text-[28px] leading-tight tracking-tight">
              {formatPrice(totalFee)}
            </b>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
            >
              Keep editing
            </button>
            <button
              type="button"
              onClick={saveCollection}
              disabled={saving}
              className="btn btn-primary h-12 px-5 text-[15px]"
            >
              {saving ? "Saving..." : "Save weights"}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
