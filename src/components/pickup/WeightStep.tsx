import FormInput from "@/components/shared/FormInput";
import ImageInput from "@/components/shared/ImageInput";
import { getWeightError, type SelectedItem } from "@/lib/pickup";
import StepTitle from "./StepTitle";

type Props = {
  items: SelectedItem[];
  onChange: (categoryId: string, changes: Partial<SelectedItem>) => void;
  onUploading: (uploading: boolean) => void;
  showErrors: boolean;
};

export default function WeightStep({
  items,
  onChange,
  onUploading,
  showErrors,
}: Props) {
  return (
    <>
      <StepTitle
        title="About how much is there?"
        text="A rough guess is fine. We weigh everything at pickup."
      />
      <div className="grid gap-4">
        {items.map(({ category, weight, description, image }) => (
          <fieldset
            key={category._id}
            className="min-w-0 rounded-2xl border border-line px-4 pt-2 pb-4 md:px-4.5"
          >
            <legend className="px-1.5 text-lg font-extrabold">
              {category.name}
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput
                label="Estimated weight (kg)"
                name={`weight-${category.slug}`}
                type="number"
                inputMode="decimal"
                min={0.5}
                step={0.5}
                value={weight}
                onChange={(e) =>
                  onChange(category._id, { weight: e.target.value })
                }
                error={showErrors ? getWeightError(weight) : undefined}
              />
              <FormInput
                label="Description (optional)"
                name={`description-${category.slug}`}
                placeholder="Two full bags"
                maxLength={300}
                value={description}
                onChange={(e) =>
                  onChange(category._id, { description: e.target.value })
                }
              />
            </div>
            <div className="mt-4">
              <ImageInput
                label="Photo (optional)"
                value={image}
                onChange={(image) => onChange(category._id, { image })}
                onUploading={onUploading}
              />
            </div>
          </fieldset>
        ))}
      </div>
    </>
  );
}
