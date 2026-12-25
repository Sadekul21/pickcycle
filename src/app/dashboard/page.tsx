import type { Metadata } from "next";
import Link from "next/link";
import { Truck } from "lucide-react";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function CustomerDashboardPage() {
  await requireRole("customer");

  return (
    <>
      <PageTitle>Overview</PageTitle>
      <EmptyState
        icon={Truck}
        title="Book your first pickup"
        text="Tell us what you have and when suits you. We’ll take it from there."
      >
        <Link
          href="/dashboard/request-pickup"
          className="btn btn-primary h-12 px-6 text-[15px]"
        >
          Request pickup
        </Link>
      </EmptyState>
    </>
  );
}
