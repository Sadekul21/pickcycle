import type { Metadata } from "next";
import { List } from "lucide-react";
import AdminRequestList from "@/components/admin/AdminRequestList";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";

export const metadata: Metadata = {
  title: "Collection Requests",
};

export default async function AdminRequestsPage() {
  await requireRole("admin");
  const { data } = await getFromApi<PickupRequest[]>("/admin/requests");

  if (!data) return <LoadError title="Collection requests" />;

  return (
    <>
      <PageTitle>Collection requests</PageTitle>
      {data.length === 0 ? (
        <EmptyState
          icon={List}
          title="No requests yet"
          text="New collection requests from customers will show up here."
        />
      ) : (
        <AdminRequestList requests={data} />
      )}
    </>
  );
}
