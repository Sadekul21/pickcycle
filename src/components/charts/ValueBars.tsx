import { formatNumber } from "@/lib/format";

type Props = {
  rows: { label: string; value: number; color?: string }[];
};

export default function ValueBars({ rows }: Props) {
  const highest = Math.max(...rows.map(({ value }) => value));

  return (
    <dl className="grid gap-3 text-[15px]">
      {rows.map(({ label, value, color = "bg-forest" }) => (
        <div
          key={label}
          className="grid grid-cols-[minmax(0,8.5rem)_1fr_auto] items-center gap-3"
        >
          <dt className="font-semibold wrap-anywhere">{label}</dt>
          <dd className="order-last min-w-9 text-right font-bold">
            {formatNumber(value)}
          </dd>
          <dd aria-hidden="true">
            <span
              className={`block h-4 min-w-1.5 rounded-r-md ${color}`}
              style={{ width: `${(value / highest) * 100}%` }}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
