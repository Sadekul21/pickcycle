import type { Metadata } from "next";
import CustomerPanel from "@/components/admin/CustomerPanel";
import PaymentPanel from "@/components/admin/PaymentPanel";
import RequestActions from "@/components/admin/RequestActions";
import RequestSummary from "@/components/admin/RequestSummary";
import BackLink from "@/components/dashboard/BackLink";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import MaterialsPanel from "@/components/requests/MaterialsPanel";
import PickupPanel from "@/components/requests/PickupPanel";
import RecyclingPanel from "@/components/requests/RecyclingPanel";
import RequestTimeline from "@/components/requests/RequestTimeline";
import MessageBox from "@/components/shared/MessageBox";
import { PaymentBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate } from "@/lib/format";
import { canCancel } from "@/lib/requests";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { AdminRequest } from "@/types/payment";
import type { Operator } from "@/types/people";

export const metadata: Metadata = {
  title: "Request Details",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function AdminRequestDetailsPage({ params }: Props) {
  await requireRole("admin");
  const { id } = await params;
  const [{ data: request, status }, { data: operators }] = await Promise.all([
    getFromApi<AdminRequest>(`/admin/requests/${encodeURIComponent(id)}`),
    getFromApi<Operator[]>("/admin/operators"),
  ]);

  const backLink = <BackLink href="/admin/requests">All requests</BackLink>;

  if (status === 404) {
    return (
      <>
        <PageTitle actions={backLink}>Request details</PageTitle>
        <MessageBox
          title="Request not found"
          text="The link is wrong, or the request doesn’t exist."
        />
      </>
    );
  }
  if (!request || !operators) return <LoadError title="Request details" />;

  const isOpen = canCancel(request.status);
  const isWeighed = request.items.some((item) => item.actualWeight !== null);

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
          <CustomerPanel customer={request.customer} />
          <MaterialsPanel request={request} />
          <PickupPanel request={request} />
          {isWeighed && <RecyclingPanel request={request} />}
        </div>
        <div className="grid min-w-0 gap-4">
          {isOpen ? (
            <RequestActions request={request} operators={operators} />
          ) : (
            <RequestSummary request={request} />
          )}
          {request.finalFee !== null && <PaymentPanel request={request} />}
          <RequestTimeline request={request} forAdmin />
        </div>
      </div>
    </>
  );
}
