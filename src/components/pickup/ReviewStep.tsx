import { formatDate, formatPrice, formatWeight } from "@/lib/format";
import {
  getItemFee,
  getTotalFee,
  type PickupDetails,
  type SelectedItem,
} from "@/lib/pickup";
import type { Area } from "@/types/area";
import StepTitle from "./StepTitle";

type Props = {
  items: SelectedItem[];
  details: PickupDetails;
  area?: Area;
};

const rowClass =
  "flex justify-between gap-4 border-b border-line py-3.5 last:border-0";

export default function ReviewStep({ items, details, area }: Props) {
  return (
    <>
      <StepTitle
        title="Check the details"
        text="You can go back and change anything."
      />
      <dl className="rounded-2xl border border-line px-4 py-1 md:px-5">
        {items.map((item) => (
          <div key={item.category._id} className={rowClass}>
            <dt>
              <b className="block">{item.category.name}</b>
              <span className="text-muted">
                {formatWeight(Number(item.weight))} ×{" "}
                {formatPrice(item.category.pricePerKg)} per kg
              </span>
            </dt>
            <dd className="font-bold whitespace-nowrap">
              {formatPrice(getItemFee(item))}
            </dd>
          </div>
        ))}
        <div className={rowClass}>
          <dt className="text-muted">Estimated fee</dt>
          <dd className="font-bold whitespace-nowrap">
            {formatPrice(getTotalFee(items))}
          </dd>
        </div>
        <div className={rowClass}>
          <dt className="shrink-0 text-muted">Pickup address</dt>
          <dd className="min-w-0 text-right font-bold break-words">
            {details.address}
            <br />
            {area?.name}, {area?.city}
          </dd>
        </div>
        <div className={rowClass}>
          <dt className="shrink-0 text-muted">Preferred time</dt>
          <dd className="text-right font-bold">
            {formatDate(details.date)}, {details.slot}
          </dd>
        </div>
        {details.instructions && (
          <div className={rowClass}>
            <dt className="shrink-0 text-muted">Instructions</dt>
            <dd className="min-w-0 text-right font-bold break-words">
              {details.instructions}
            </dd>
          </div>
        )}
      </dl>
    </>
  );
}
