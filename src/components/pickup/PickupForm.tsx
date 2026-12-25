"use client";

import { useState } from "react";
import FormError from "@/components/shared/FormError";
import { apiFetch } from "@/lib/api";
import {
  getWeightError,
  timeSlots,
  type PickupDetails,
  type SelectedItem,
} from "@/lib/pickup";
import type { Area } from "@/types/area";
import type { Category } from "@/types/category";
import type { PickupRequest } from "@/types/request";
import EstimateCard from "./EstimateCard";
import MaterialStep from "./MaterialStep";
import PickupStep from "./PickupStep";
import RequestSent from "./RequestSent";
import ReviewStep from "./ReviewStep";
import StepProgress from "./StepProgress";
import WeightStep from "./WeightStep";

type Props = {
  categories: Category[];
  areas: Area[];
  minDate: string;
};

const emptyDetails: PickupDetails = {
  address: "",
  areaId: "",
  date: "",
  slot: timeSlots[0],
  instructions: "",
};

export default function PickupForm({ categories, areas, minDate }: Props) {
  const [step, setStep] = useState(1);
  const [items, setItems] = useState<SelectedItem[]>([]);
  const [details, setDetails] = useState(emptyDetails);
  const [showErrors, setShowErrors] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [request, setRequest] = useState<PickupRequest | null>(null);

  const area = areas.find((area) => area._id === details.areaId);

  const isStepValid = () => {
    if (step === 1) return items.length > 0;
    if (step === 2) return items.every((item) => !getWeightError(item.weight));
    if (step === 3) {
      return Boolean(details.address.trim() && area && details.date >= minDate);
    }
    return true;
  };

  const goToStep = (nextStep: number) => {
    setShowErrors(false);
    setError("");
    setStep(nextStep);
    window.scrollTo(0, 0);
  };

  const toggleCategory = (category: Category) => {
    const selected = items.some((item) => item.category._id === category._id);
    setItems(
      selected
        ? items.filter((item) => item.category._id !== category._id)
        : [...items, { category, weight: "", description: "", image: null }]
    );
  };

  const updateItem = (categoryId: string, changes: Partial<SelectedItem>) => {
    setItems((current) =>
      current.map((item) =>
        item.category._id === categoryId ? { ...item, ...changes } : item
      )
    );
  };

  const submitRequest = async () => {
    setError("");
    setSending(true);
    try {
      const newRequest = await apiFetch<PickupRequest>("/requests", {
        method: "POST",
        body: JSON.stringify({
          items: items.map((item) => ({
            category: item.category._id,
            estimatedWeight: Number(item.weight),
            description: item.description,
            image: item.image,
          })),
          address: details.address,
          areaId: details.areaId,
          preferredDate: details.date,
          preferredSlot: details.slot,
          instructions: details.instructions,
        }),
      });
      setRequest(newRequest);
      goToStep(5);
    } catch (error) {
      setError((error as Error).message);
    }
    setSending(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (uploads > 0 || sending) return;

    if (!isStepValid()) {
      setShowErrors(true);
      return;
    }
    if (step === 4) submitRequest();
    else goToStep(step + 1);
  };

  const startAgain = () => {
    setItems([]);
    setDetails(emptyDetails);
    setRequest(null);
    goToStep(1);
  };

  return (
    <>
      <StepProgress current={step} />
      <div className="grid items-start gap-4.5 lg:grid-cols-[1fr_300px]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="min-w-0 rounded-2xl border border-line bg-white p-4.5 md:p-7"
        >
          {step === 1 && (
            <MaterialStep
              categories={categories}
              items={items}
              onToggle={toggleCategory}
              showErrors={showErrors}
            />
          )}
          {step === 2 && (
            <WeightStep
              items={items}
              onChange={updateItem}
              onUploading={(uploading) =>
                setUploads((count) => count + (uploading ? 1 : -1))
              }
              showErrors={showErrors}
            />
          )}
          {step === 3 && (
            <PickupStep
              areas={areas}
              details={details}
              minDate={minDate}
              onChange={(changes) => setDetails({ ...details, ...changes })}
              showErrors={showErrors}
            />
          )}
          {step === 4 && (
            <ReviewStep items={items} details={details} area={area} />
          )}
          {step === 5 && request && (
            <RequestSent request={request} onStartAgain={startAgain} />
          )}

          {error && (
            <div className="mt-5">
              <FormError>{error}</FormError>
            </div>
          )}

          {step < 5 && (
            <div className="mt-7 flex justify-between gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => goToStep(step - 1)}
                  disabled={uploads > 0 || sending}
                  className="h-13 cursor-pointer rounded-xl border border-edge px-5.5 font-bold hover:bg-soft disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={uploads > 0 || sending}
                className="btn btn-primary ml-auto h-13 px-7 text-base"
              >
                {sending && (
                  <span className="loading loading-spinner loading-sm" />
                )}
                {step < 4 && "Continue"}
                {step === 4 && (sending ? "Sending" : "Submit request")}
              </button>
            </div>
          )}
        </form>

        <EstimateCard items={items} />
      </div>
    </>
  );
}
