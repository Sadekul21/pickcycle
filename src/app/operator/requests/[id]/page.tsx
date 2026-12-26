import type { Metadata } from "next";
import BackLink from "@/components/dashboard/BackLink";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import CollectionRecord from "@/components/operator/CollectionRecord";
import CustomerPickup from "@/components/operator/CustomerPickup";
import OperatorPanel from "@/components/operator/OperatorPanel";
import MaterialsPanel from "@/components/requests/MaterialsPanel";
import RecyclingPanel from "@/components/requests/RecyclingPanel";
import RequestTimeline from "@/components/requests/RequestTimeline";
import MessageBox from "@/components/shared/MessageBox";
import { PaymentBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate, getToday } from "@/lib/format";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "Request Details",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function OperatorRequestDetailsPage({ params }: Props) {
  await requireRole("operator");
  const { id } = await params;
  const { data: request, status } = await getFromApi<PickupRequest>(
    `/operator/requests/${encodeURIComponent(id)}`
  );

  const backLink = <BackLink href="/operator/requests">All assigned</BackLink>;

  if (status === 404) {
    return (
      <>
        <PageTitle actions={backLink}>Request details</PageTitle>
        <MessageBox
          title="Request not found"
          text="It may be assigned to another operator now."
        />
      </>
    );
  }
  if (!request) return <LoadError title="Request details" />;

  return (
    <>
      <PageTitle actions={backLink}>Request {request.requestNumber}</PageTitle>

      <div className="mb-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[15px] text-muted">
        <span>Requested {formatDate(request.createdAt)}</span>
        <StatusBadge status={request.status} />
        <span className="flex items-center gap-2">
          Payment <PaymentBadge status={request.paymentStatus} />
        </span>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[1.9fr_1fr]">
        <div className="grid min-w-0 gap-4">
          <CustomerPickup request={request} />
          <MaterialsPanel request={request} />
          <CollectionRecord request={request} />
          {request.collectedAt && <RecyclingPanel request={request} />}
        </div>
        <div className="grid min-w-0 gap-4">
          <OperatorPanel request={request} today={getToday()} />
          <RequestTimeline request={request} forOperator />
        </div>
      </div>
    </>
  );
}
