import Image from "next/image";
import { formatDate } from "@/lib/format";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
};

export default function CollectionRecord({ request }: Props) {
  if (!request.collectedAt) return null;

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <h2 className="mb-4 text-xl">Collection record</h2>
      <dl className="grid gap-x-6 gap-y-4.5 text-[15px] sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted">Collected</dt>
          <dd className="mt-0.5 font-bold">
            {formatDate(request.collectedAt)}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-muted">Notes</dt>
          <dd className="mt-0.5 font-bold break-words">
            {request.collectionNote || "None"}
          </dd>
        </div>
      </dl>
      {request.collectionImage && (
        <Image
          src={request.collectionImage}
          alt="Collected waste"
          width={210}
          height={140}
          className="mt-4.5 h-[140px] w-[210px] rounded-xl object-cover"
        />
      )}
    </section>
  );
}
