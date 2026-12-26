import { formatWeight } from "@/lib/format";
import type { ReportStats } from "@/types/stats";

type Props = {
  centers: ReportStats["centers"];
};

export default function CenterPerformance({ centers }: Props) {
  if (centers.length === 0) {
    return (
      <p className="py-14 text-center text-muted">
        Nothing was sent to a recycling center.
      </p>
    );
  }

  return (
    <ul className="grid gap-4.5">
      {centers.map(({ name, received, recycled }) => {
        const percent = Math.round((recycled / received) * 100);
        return (
          <li key={name}>
            <div className="mb-1.5 flex flex-wrap justify-between gap-x-4">
              <b className="wrap-anywhere">{name}</b>
              <span className="text-sm">
                {formatWeight(recycled)} recycled of {formatWeight(received)},{" "}
                {percent}%
              </span>
            </div>
            <div
              aria-hidden="true"
              className="h-4 overflow-hidden rounded-md bg-orange"
            >
              <span
                className="block h-full border-r-[3px] border-white bg-forest"
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
