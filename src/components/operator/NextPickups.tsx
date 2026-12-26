import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { PickupRequest } from "@/types/request";

type Props = {
  requests: PickupRequest[];
};

export default function NextPickups({ requests }: Props) {
  if (requests.length === 0) {
    return (
      <p className="py-14 text-center text-muted">No pickups are scheduled.</p>
    );
  }

  return (
    <ul>
      {requests.map((request) => (
        <li
          key={request._id}
          className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-line py-3.5 sm:flex-nowrap"
        >
          <p className="w-full shrink-0 text-[15px] font-bold sm:w-32">
            {formatDate(request.scheduledDate, "short")}
            <span className="block font-semibold text-muted max-sm:inline max-sm:before:content-[',_']">
              {request.scheduledSlot}
            </span>
          </p>
          <div className="min-w-0 flex-1 text-[15px]">
            <b className="block wrap-anywhere">
              {request.customer.name}, {request.requestNumber}
            </b>
            <span className="block wrap-anywhere text-muted">
              {request.address}, {request.area.name}
            </span>
          </div>
          <Link
            href={`/operator/requests/${request._id}`}
            aria-label={`Open ${request.requestNumber}`}
            className="flex h-11 shrink-0 items-center rounded-xl border border-edge px-4.5 text-[15px] font-bold hover:bg-soft"
          >
            Open
          </Link>
        </li>
      ))}
    </ul>
  );
}
