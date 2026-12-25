import type { Metadata } from "next";
import { List } from "lucide-react";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = {
  title: "Admin dashboard",
};

export default async function AdminDashboardPage() {
  await requireRole("admin");

  return (
    <>
      <PageTitle>Overview</PageTitle>
      <EmptyState
        icon={List}
        title="No requests yet"
        text="New collection requests from customers will show up here."
      />
    </>
  );
}
