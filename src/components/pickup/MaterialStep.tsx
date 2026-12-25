import Image from "next/image";
import { Check } from "lucide-react";
import FormError from "@/components/shared/FormError";
import { formatPrice } from "@/lib/format";
import type { SelectedItem } from "@/lib/pickup";
import type { Category } from "@/types/category";
import StepTitle from "./StepTitle";

type Props = {
  categories: Category[];
  items: SelectedItem[];
  onToggle: (category: Category) => void;
  showErrors: boolean;
};

export default function MaterialStep({
  categories,
  items,
  onToggle,
  showErrors,
}: Props) {
  return (
    <>
      <StepTitle
        title="What are we collecting?"
        text="Choose one or more materials."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => {
          const selected = items.some(
            (item) => item.category._id === category._id
          );

          return (
            <button
              key={category._id}
              type="button"
              onClick={() => onToggle(category)}
              aria-pressed={selected}
              className={`relative cursor-pointer overflow-hidden rounded-2xl border-2 bg-white text-left ${
                selected ? "border-forest" : "border-line hover:border-edge"
              }`}
            >
              <span className="relative block aspect-video">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 360px, 100vw"
                  className="object-cover"
                />
              </span>
              <span
                className={`absolute top-3 right-3 flex size-8.5 items-center justify-center rounded-[10px] border-2 border-forest ${
                  selected ? "bg-lime" : "bg-white"
                }`}
              >
                {selected && <Check size={20} strokeWidth={3} />}
              </span>
              <span className="block px-4.5 py-4">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3 font-bold">
                  <span className="text-[19px]">{category.name}</span>
                  <span className="text-[15px]">
                    {formatPrice(category.pricePerKg)} per kg
                  </span>
                </span>
                <span className="mt-1 line-clamp-2 text-sm text-muted">
                  {category.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {showErrors && items.length === 0 && (
        <div className="mt-4">
          <FormError>Choose at least one category to continue.</FormError>
        </div>
      )}
    </>
  );
}
