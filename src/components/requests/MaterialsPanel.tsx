import Image from "next/image";
import { formatPrice, formatWeight } from "@/lib/format";
import { isStopped } from "@/lib/requests";
import type { PickupRequest, RequestItem } from "@/types/request";

type Props = {
  request: PickupRequest;
};

const getWeighed = (item: RequestItem) =>
  item.actualWeight === null ? "–" : formatWeight(item.actualWeight);

const getTotal = (item: RequestItem) =>
  item.actualWeight === null
    ? `${formatPrice(item.estimatedWeight * item.pricePerKg)} est.`
    : formatPrice(item.actualWeight * item.pricePerKg);

const getFinalFeeText = ({ finalFee, status }: PickupRequest) => {
  if (finalFee !== null) return `Final fee ${formatPrice(finalFee)}`;
  if (isStopped(status)) return "No fee charged";
  if (status === "COLLECTED") return "Final fee being confirmed";
  return "Final fee after weighing";
};

export default function MaterialsPanel({ request }: Props) {
  const { items } = request;
  const itemsWithNotes = items.filter((item) => item.description || item.image);

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <h2 className="mb-4 text-xl">Materials</h2>

      <table className="hidden w-full text-sm sm:table">
        <thead className="bg-line/60 text-muted">
          <tr className="[&>th]:px-3 [&>th]:py-2.5 [&>th]:font-semibold">
            <th className="rounded-l-lg text-left">Material</th>
            <th className="text-right">Estimated</th>
            <th className="text-right">Weighed</th>
            <th className="text-right">Saved price per kg</th>
            <th className="rounded-r-lg text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.category}
              className="border-b border-line text-right [&>td]:px-3 [&>td]:py-3.5"
            >
              <td className="text-left font-bold">{item.name}</td>
              <td>{formatWeight(item.estimatedWeight)}</td>
              <td>{getWeighed(item)}</td>
              <td>{formatPrice(item.pricePerKg)}</td>
              <td className="whitespace-nowrap">{getTotal(item)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="sm:hidden">
        {items.map((item) => (
          <li key={item.category} className="border-t border-line py-3.5">
            <b className="text-[17px]">{item.name}</b>
            <dl className="mt-1.5 grid grid-cols-2 gap-y-1.5 text-[15px] [&>dd]:text-right [&>dd]:font-semibold [&>dt]:text-muted">
              <dt>Estimated</dt>
              <dd>{formatWeight(item.estimatedWeight)}</dd>
              <dt>Weighed</dt>
              <dd>{getWeighed(item)}</dd>
              <dt>Saved price per kg</dt>
              <dd>{formatPrice(item.pricePerKg)}</dd>
              <dt>Total</dt>
              <dd>{getTotal(item)}</dd>
            </dl>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-baseline justify-end gap-x-8 gap-y-1 border-line pt-4 max-sm:border-t sm:px-3">
        <span className="text-muted">
          Estimated fee {formatPrice(request.estimatedFee)}
        </span>
        <b className="text-lg">{getFinalFeeText(request)}</b>
      </div>

      {itemsWithNotes.length > 0 && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {itemsWithNotes.map((item) => (
            <div
              key={item.category}
              className="flex min-w-0 items-center gap-3.5 rounded-xl bg-soft p-3"
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt={`${item.name} to collect`}
                  width={88}
                  height={66}
                  className="h-[66px] w-[88px] shrink-0 rounded-lg object-cover"
                />
              )}
              <p className="min-w-0 text-[15px] break-words">
                <b className="block">{item.name}</b>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
