import { formatPrice, formatWeight } from "@/lib/format";
import { getItemFee, getTotalFee, type SelectedItem } from "@/lib/pickup";

type Props = {
  items: SelectedItem[];
};

export default function EstimateCard({ items }: Props) {
  return (
    <aside className="rounded-2xl bg-mint p-6">
      <h2 className="mb-3 text-[19px]">Your estimate</h2>
      {items.map((item) => (
        <div
          key={item.category._id}
          className="flex justify-between gap-3 py-1.5"
        >
          <span>
            {item.category.name}, {formatWeight(Number(item.weight) || 0)}
          </span>
          <b className="whitespace-nowrap">{formatPrice(getItemFee(item))}</b>
        </div>
      ))}
      <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 border-t border-edge pt-3.5">
        <b>Estimated fee</b>
        <b className="text-[28px] leading-tight tracking-tight">
          {formatPrice(getTotalFee(items))}
        </b>
      </div>
      <p className="mt-3.5 text-sm">
        Nothing to pay now. The final fee depends on the weight we record.
      </p>
    </aside>
  );
}
