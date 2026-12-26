import type { Metadata } from "next";
import { redirect } from "next/navigation";
import BackLink from "@/components/dashboard/BackLink";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import CompleteRequest from "@/components/operator/CompleteRequest";
import RecyclingItem from "@/components/operator/RecyclingItem";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate } from "@/lib/format";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { RecyclingCenter } from "@/types/center";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "Record Recycling",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function RecordRecyclingPage({ params }: Props) {
  await requireRole("operator");
  const { id } = await params;
  const requestPath = `/operator/requests/${encodeURIComponent(id)}`;

  const [{ data: request, status }, { data: centers }] = await Promise.all([
    getFromApi<PickupRequest>(requestPath),
    getFromApi<RecyclingCenter[]>("/operator/recycling/centers"),
  ]);

  if (status === 404) redirect(requestPath);
  if (!request || !centers) return <LoadError title="Recycling" />;
  if (request.status !== "PAID") redirect(requestPath);

  const paidDate = request.history.find((item) => item.status === "PAID")?.date;
  const details = [
    { label: "Number", value: request.requestNumber },
    { label: "Customer", value: request.customer.name },
    { label: "Collected", value: formatDate(request.collectedAt ?? "") },
    { label: "Paid", value: paidDate ? formatDate(paidDate) : "Yes" },
  ];

  return (
    <>
      <PageTitle
        actions={<BackLink href="/operator/recycling">All records</BackLink>}
      >
        Recycling for {request.requestNumber}
      </PageTitle>
      <div className="mb-5">
        <StatusBadge status={request.status} />
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[1.9fr_1fr]">
        <div className="grid min-w-0 gap-4">
          {request.items.map((item) => (
            <RecyclingItem
              key={item.category}
              requestId={request._id}
              item={item}
              centers={centers}
            />
          ))}
        </div>
        <div className="grid min-w-0 gap-4">
          <CompleteRequest request={request} />
          <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
            <h2 className="mb-4 text-xl">Request</h2>
            <dl className="grid gap-4 text-[15px] sm:grid-cols-2 xl:grid-cols-1">
              {details.map(({ label, value }) => (
                <div key={label} className="min-w-0">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-0.5 font-bold break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </>
  );
}
