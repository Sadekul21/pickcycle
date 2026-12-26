import Link from "next/link";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate } from "@/lib/format";
import { getFeeText, getMaterials, getWeightText } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";

type Props = {
  requests: PickupRequest[];
};

const linkClass =
  "inline-flex min-h-11 items-center font-bold underline underline-offset-3";

export default function RequestTable({ requests }: Props) {
  return (
    <>
      <table className="hidden w-full text-left text-sm lg:table">
        <thead className="bg-line/60 text-muted">
          <tr>
            <th className="rounded-l-lg px-3.5 py-2.5 font-semibold">Request</th>
            <th className="px-3.5 py-2.5 font-semibold">Date</th>
            <th className="px-3.5 py-2.5 font-semibold">Materials</th>
            <th className="px-3.5 py-2.5 text-right font-semibold">Weight</th>
            <th className="px-3.5 py-2.5 text-right font-semibold">Fee</th>
            <th className="rounded-r-lg px-3.5 py-2.5 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => (
            <tr
              key={request._id}
              className="border-b border-line last:border-0"
            >
              <td className="px-3.5 py-1 whitespace-nowrap">
                <Link
                  href={`/dashboard/requests/${request._id}`}
                  className={linkClass}
                >
                  {request.requestNumber}
                </Link>
              </td>
              <td className="px-3.5 whitespace-nowrap">
                {formatDate(request.createdAt, "short")}
              </td>
              <td className="px-3.5">{getMaterials(request)}</td>
              <td className="px-3.5 text-right whitespace-nowrap">
                {getWeightText(request)}
              </td>
              <td className="px-3.5 text-right whitespace-nowrap">
                {getFeeText(request)}
              </td>
              <td className="px-3.5">
                <StatusBadge status={request.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="grid gap-x-8 md:grid-cols-2 lg:hidden">
        {requests.map((request) => (
          <li key={request._id} className="border-t border-line py-4">
            <div className="flex items-center justify-between gap-3">
              <Link
                href={`/dashboard/requests/${request._id}`}
                className={linkClass}
              >
                {request.requestNumber}
              </Link>
              <StatusBadge status={request.status} />
            </div>
            <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[15px]">
              <dt className="text-muted">Date</dt>
              <dd className="text-right font-semibold">
                {formatDate(request.createdAt, "short")}
              </dd>
              <dt className="text-muted">Materials</dt>
              <dd className="text-right font-semibold">
                {getMaterials(request)}
              </dd>
              <dt className="text-muted">Weight</dt>
              <dd className="text-right font-semibold">
                {getWeightText(request)}
              </dd>
              <dt className="text-muted">Fee</dt>
              <dd className="text-right font-semibold">{getFeeText(request)}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
