import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Truck } from "lucide-react";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import RequestList from "@/components/requests/RequestList";
import MessageBox from "@/components/shared/MessageBox";
import RetryButton from "@/components/shared/RetryButton";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "My Requests",
};

export default async function MyRequestsPage() {
  await requireRole("customer");
  const { data: requests } = await getFromApi<PickupRequest[]>("/requests");

  const requestLink = (
    <Link
      href="/dashboard/request-pickup"
      className="btn btn-primary h-12 px-5 text-[15px]"
    >
      <Plus size={18} /> Request pickup
    </Link>
  );

  return (
    <>
      <PageTitle actions={requests?.length ? requestLink : undefined}>
        My requests
      </PageTitle>
      {!requests ? (
        <MessageBox
          title="Your requests didn’t load"
          text="Check your connection and try again."
        >
          <RetryButton />
        </MessageBox>
      ) : requests.length === 0 ? (
        <EmptyState
          icon={Truck}
          title="No requests yet"
          text="Once you book a pickup, you can follow it here."
        >
          {requestLink}
        </EmptyState>
      ) : (
        <RequestList requests={requests} />
      )}
    </>
  );
}
