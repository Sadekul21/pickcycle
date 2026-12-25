import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";
import FormTextarea from "@/components/shared/FormTextarea";
import { timeSlots, type PickupDetails } from "@/lib/pickup";
import type { Area } from "@/types/area";
import StepTitle from "./StepTitle";

type Props = {
  areas: Area[];
  details: PickupDetails;
  minDate: string;
  onChange: (changes: Partial<PickupDetails>) => void;
  showErrors: boolean;
};

export default function PickupStep({
  areas,
  details,
  minDate,
  onChange,
  showErrors,
}: Props) {
  const { address, areaId, date, slot, instructions } = details;

  let dateError = "";
  if (!date) dateError = "Choose a date.";
  else if (date < minDate) dateError = "Choose a date from tomorrow onwards.";

  return (
    <>
      <StepTitle
        title="Where and when?"
        text="Pick a date that suits you. The operator confirms the final time."
      />
      <div className="grid gap-5">
        <FormInput
          label="Pickup address"
          name="address"
          autoComplete="street-address"
          maxLength={200}
          value={address}
          onChange={(e) => onChange({ address: e.target.value })}
          error={
            showErrors && !address.trim()
              ? "Pickup address is required."
              : undefined
          }
        />
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <FormSelect
            label="Service area"
            name="area"
            hint="Only areas we currently serve are listed."
            value={areaId}
            onChange={(e) => onChange({ areaId: e.target.value })}
            error={showErrors && !areaId ? "Choose your area." : undefined}
          >
            <option value="">Choose your area</option>
            {areas.map((area) => (
              <option key={area._id} value={area._id}>
                {area.name}, {area.city}
              </option>
            ))}
          </FormSelect>
          <FormInput
            label="Preferred date"
            name="date"
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => onChange({ date: e.target.value })}
            error={showErrors ? dateError : undefined}
          />
        </div>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-[15px] font-bold">Preferred time</legend>
          <div className="flex flex-wrap gap-2.5">
            {timeSlots.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => onChange({ slot: time })}
                aria-pressed={slot === time}
                className={`h-12 cursor-pointer rounded-xl border px-5 text-[15px] font-bold ${
                  slot === time
                    ? "border-forest bg-lime"
                    : "border-edge bg-white hover:bg-soft"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </fieldset>

        <FormTextarea
          label="Instructions (optional)"
          name="instructions"
          placeholder="Gate code, parking, who to ask for"
          maxLength={500}
          value={instructions}
          onChange={(e) => onChange({ instructions: e.target.value })}
        />
      </div>
    </>
  );
}
