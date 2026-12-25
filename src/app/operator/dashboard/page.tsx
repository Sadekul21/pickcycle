import type { Metadata } from "next";
import { Truck } from "lucide-react";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = {
  title: "Operator dashboard",
};

export default async function OperatorDashboardPage() {
  await requireRole("operator");

  return (
    <>
      <PageTitle>Overview</PageTitle>
      <EmptyState
        icon={Truck}
        title="No pickups assigned yet"
        text="When an admin assigns you a pickup, it will show up here."
      />
    </>
  );
}
