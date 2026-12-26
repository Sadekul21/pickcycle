import Link from "next/link";
import { getWeightText } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";

type Props = {
  requests: PickupRequest[];
};

export default function WaitingRequests({ requests }: Props) {
  if (requests.length === 0) {
    return (
      <p className="py-8 text-center text-muted">
        Every request has been reviewed.
      </p>
    );
  }

  return (
    <ul>
      {requests.map((request) => (
        <li
          key={request._id}
          className="flex items-center gap-4 border-t border-line py-3.5"
        >
          <p className="min-w-0 flex-1 text-[15px] wrap-anywhere">
            <b className="block">
              {request.requestNumber}, {request.customer.name}
            </b>
            <span className="text-muted">
              {request.area.name}, {getWeightText(request)}
            </span>
          </p>
          <Link
            href={`/admin/requests/${request._id}`}
            aria-label={`Review ${request.requestNumber}`}
            className="flex h-11 shrink-0 items-center rounded-xl border border-edge px-4.5 text-[15px] font-bold hover:bg-soft"
          >
            Review
          </Link>
        </li>
      ))}
    </ul>
  );
}
