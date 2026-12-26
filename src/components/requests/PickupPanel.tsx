import Image from "next/image";
import { formatDate, formatDateTime } from "@/lib/format";
import { isStopped } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
};

const getPickupTime = (request: PickupRequest) => {
  if (request.collectedAt) return formatDateTime(request.collectedAt);
  if (request.scheduledDate) {
    return `${formatDate(request.scheduledDate)}, ${request.scheduledSlot}`;
  }
  return `Preferred: ${formatDate(request.preferredDate)}, ${request.preferredSlot}`;
};

export default function PickupPanel({ request }: Props) {
  const { operator, area, collectionNote, collectionImage } = request;
  const stopped = isStopped(request.status);

  const details = [
    {
      label: "Address",
      value: `${request.address}, ${area.name}, ${area.city}`,
    },
    {
      label: request.collectedAt ? "Collected" : "Pickup time",
      value: getPickupTime(request),
    },
    {
      label: "Operator",
      value: operator?.name || (stopped ? "Not assigned" : "Not assigned yet"),
    },
    {
      label: "Operator phone",
      value: operator?.phone || (stopped ? "None" : "Shown after approval"),
    },
    { label: "Instructions", value: request.instructions || "None" },
  ];

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <h2 className="mb-4 text-xl">Pickup</h2>
      <dl className="grid gap-x-6 gap-y-4.5 text-[15px] sm:grid-cols-2 lg:grid-cols-3">
        {details.map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-0.5 font-bold break-words">{value}</dd>
          </div>
        ))}
      </dl>

      {collectionNote && (
        <p className="mt-5 rounded-xl bg-soft px-4 py-3.5 text-[15px] break-words">
          <b>Collection note:</b> {collectionNote}
        </p>
      )}
      {collectionImage && (
        <figure className="mt-3.5">
          <Image
            src={collectionImage}
            alt="Collected waste"
            width={190}
            height={130}
            className="h-[130px] w-[190px] rounded-xl object-cover"
          />
          <figcaption className="mt-1.5 text-sm text-muted">
            Photo from your operator
          </figcaption>
        </figure>
      )}
    </section>
  );
}
