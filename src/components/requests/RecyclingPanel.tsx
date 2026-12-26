import { formatWeight } from "@/lib/format";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
};

export default function RecyclingPanel({ request }: Props) {
  const { items, status } = request;
  const processedItems = items.filter(
    (item) => item.processingStatus === "PROCESSED"
  );
  const isProcessed = processedItems.length === items.length;

  let waitingText = "You’ll see what was recycled here after sorting.";
  if (status === "COLLECTED" || status === "AWAITING_PAYMENT") {
    waitingText = "We sort everything after payment. The results will show here.";
  }
  if (status === "PAID") {
    waitingText =
      "We’re sorting your materials. The results will show here soon.";
  }

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-xl">Recycling summary</h2>
        <span
          className={`rounded-lg px-2.5 py-0.5 text-[13px] font-bold ${
            isProcessed ? "bg-mint" : "bg-ice"
          }`}
        >
          {isProcessed ? "Processed" : "Pending"}
        </span>
      </div>

      {processedItems.length === 0 && (
        <p className="text-muted">{waitingText}</p>
      )}

      {processedItems.map((item) => {
        const recyclable = item.recyclableWeight ?? 0;
        const nonRecyclable = item.nonRecyclableWeight ?? 0;

        return (
          <div key={item.category} className="border-t border-line py-3.5">
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
              <b className="text-[17px]">
                {item.name}, {formatWeight(item.actualWeight ?? 0)}
              </b>
              <span className="text-muted">{item.recyclingCenter}</span>
            </div>
            <div aria-hidden="true" className="my-2.5 flex h-4 gap-[3px]">
              {recyclable > 0 && (
                <span
                  className="rounded-[5px] bg-forest"
                  style={{ flexGrow: recyclable }}
                />
              )}
              {nonRecyclable > 0 && (
                <span
                  className="rounded-[5px] bg-orange"
                  style={{ flexGrow: nonRecyclable }}
                />
              )}
            </div>
            <div className="flex flex-wrap justify-between gap-x-3 text-sm font-semibold">
              <span>{formatWeight(recyclable)} recyclable</span>
              <span>{formatWeight(nonRecyclable)} not recyclable</span>
            </div>
            {item.processingNotes && (
              <p className="mt-2 text-sm break-words text-muted">
                {item.processingNotes}
              </p>
            )}
          </div>
        );
      })}
    </section>
  );
}
