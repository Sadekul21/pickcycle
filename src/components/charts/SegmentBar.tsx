import { formatNumber } from "@/lib/format";

type Props = {
  segments: { label: string; value: number; color: string }[];
  tall?: boolean;
};

export default function SegmentBar({ segments, tall }: Props) {
  const visibleSegments = segments.filter(({ value }) => value > 0);

  return (
    <>
      <div
        aria-hidden="true"
        className={`flex gap-[3px] ${tall ? "h-16" : "h-8.5"}`}
      >
        {visibleSegments.map(({ label, value, color }) => (
          <span
            key={label}
            className={`min-w-1.5 rounded-md ${color}`}
            style={{ flex: `${value} 1 0` }}
          />
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
        {visibleSegments.map(({ label, value, color }) => (
          <li key={label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`size-3 shrink-0 rounded ${color}`}
            />
            {label} {formatNumber(value)}
          </li>
        ))}
      </ul>
    </>
  );
}
