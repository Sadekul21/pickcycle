import type { Metadata } from "next";
import { RefreshCw } from "lucide-react";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import RecyclingList from "@/components/operator/RecyclingList";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "Recycling",
};

export default async function OperatorRecyclingPage() {
  await requireRole("operator");
  const { data } = await getFromApi<PickupRequest[]>("/operator/requests");

  if (!data) return <LoadError title="Recycling" />;

  const requests = data.filter(({ status }) =>
    ["PAID", "COMPLETED"].includes(status)
  );

  return (
    <>
      <PageTitle>Recycling</PageTitle>
      {requests.length === 0 ? (
        <EmptyState
          icon={RefreshCw}
          title="Nothing to sort yet"
          text="Requests appear here once the customer has paid."
        />
      ) : (
        <RecyclingList requests={requests} />
      )}
    </>
  );
}
