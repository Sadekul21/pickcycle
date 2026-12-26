import type { Metadata } from "next";
import { Truck } from "lucide-react";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import OperatorRequestList from "@/components/operator/OperatorRequestList";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "Assigned Requests",
};

export default async function OperatorRequestsPage() {
  await requireRole("operator");
  const { data } = await getFromApi<PickupRequest[]>("/operator/requests");

  if (!data) return <LoadError title="Assigned requests" />;

  return (
    <>
      <PageTitle>Assigned requests</PageTitle>
      {data.length === 0 ? (
        <EmptyState
          icon={Truck}
          title="No requests assigned yet"
          text="When an admin assigns you a pickup, it will show up here."
        />
      ) : (
        <OperatorRequestList requests={data} />
      )}
    </>
  );
}
