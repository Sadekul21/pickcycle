import type { Metadata } from "next";
import { redirect } from "next/navigation";
import BackLink from "@/components/dashboard/BackLink";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import CollectForm from "@/components/operator/CollectForm";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { getToday } from "@/lib/format";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "Record Collection",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function RecordCollectionPage({ params }: Props) {
  await requireRole("operator");
  const { id } = await params;
  const path = `/operator/requests/${encodeURIComponent(id)}`;
  const { data: request, status } = await getFromApi<PickupRequest>(path);

  if (status === 404) redirect(path);
  if (!request) return <LoadError title="Record collection" />;
  if (request.status !== "SCHEDULED") redirect(path);

  return (
    <>
      <PageTitle actions={<BackLink href={path}>Back to request</BackLink>}>
        Record collection
      </PageTitle>
      <div className="mb-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[15px] text-muted">
        <span>
          {request.requestNumber}, {request.customer.name}
        </span>
        <StatusBadge status={request.status} />
      </div>
      <CollectForm request={request} today={getToday()} />
    </>
  );
}
