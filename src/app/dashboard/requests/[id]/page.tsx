import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import PageTitle from "@/components/dashboard/PageTitle";
import CancelRequest from "@/components/requests/CancelRequest";
import MaterialsPanel from "@/components/requests/MaterialsPanel";
import PickupPanel from "@/components/requests/PickupPanel";
import RecyclingPanel from "@/components/requests/RecyclingPanel";
import RequestTimeline from "@/components/requests/RequestTimeline";
import StatusMessage from "@/components/requests/StatusMessage";
import MessageBox from "@/components/shared/MessageBox";
import RetryButton from "@/components/shared/RetryButton";
import { PaymentBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate } from "@/lib/format";
import { canCancel, isStopped } from "@/lib/requests";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "Request Details",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function RequestDetailsPage({ params }: Props) {
  await requireRole("customer");
  const { id } = await params;
  const { data: request, status } = await getFromApi<PickupRequest>(
    `/requests/${encodeURIComponent(id)}`
  );

  const backLink = (
    <Link
      href="/dashboard/requests"
      className="flex h-12 items-center gap-2 rounded-xl border border-edge bg-white px-4.5 text-[15px] font-bold hover:bg-soft"
    >
      <ChevronLeft size={18} /> All requests
    </Link>
  );

  if (!request) {
    const notFound = status === 404;
    return (
      <>
        <PageTitle actions={backLink}>Request details</PageTitle>
        <MessageBox
          title={notFound ? "Request not found" : "This request didn’t load"}
          text={
            notFound
              ? "It may belong to another account, or the link is wrong."
              : "Check your connection and try again."
          }
        >
          {!notFound && <RetryButton />}
        </MessageBox>
      </>
    );
  }

  return (
    <>
      <PageTitle
        actions={
          <>
            {backLink}
            {canCancel(request.status) && (
              <CancelRequest
                requestId={request._id}
                requestNumber={request.requestNumber}
              />
            )}
          </>
        }
      >
        Request {request.requestNumber}
      </PageTitle>

      <div className="mb-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[15px] text-muted">
        <span>Requested {formatDate(request.createdAt)}</span>
        <StatusBadge status={request.status} />
        <span className="flex items-center gap-2">
          Payment <PaymentBadge status={request.paymentStatus} />
        </span>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[1.9fr_1fr]">
        <div className="grid min-w-0 gap-4">
          <MaterialsPanel request={request} />
          <PickupPanel request={request} />
          {!isStopped(request.status) && <RecyclingPanel request={request} />}
        </div>
        <div className="grid min-w-0 gap-4">
          <StatusMessage request={request} />
          <RequestTimeline request={request} />
        </div>
      </div>
    </>
  );
}
