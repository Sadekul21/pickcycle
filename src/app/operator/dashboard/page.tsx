import type { Metadata } from "next";
import { Truck } from "lucide-react";
import ChartPanel from "@/components/charts/ChartPanel";
import MonthlyBars from "@/components/charts/MonthlyBars";
import ValueBars from "@/components/charts/ValueBars";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import StatCard from "@/components/dashboard/StatCard";
import NextPickups from "@/components/operator/NextPickups";
import { formatWeight } from "@/lib/format";
import { timeSlots } from "@/lib/pickup";
import { countStatus } from "@/lib/requests";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";
import type { OperatorStats } from "@/types/stats";

export const metadata: Metadata = {
  title: "Operator dashboard",
};

export default async function OperatorDashboardPage() {
  await requireRole("operator");
  const [{ data: stats }, { data: requests }] = await Promise.all([
    getFromApi<OperatorStats>("/stats/operator"),
    getFromApi<PickupRequest[]>("/operator/requests"),
  ]);

  if (!stats || !requests) return <LoadError title="Overview" />;

  const { statuses, totals, monthly, categories } = stats;
  const newRequests = countStatus(statuses, "APPROVED");
  const nextPickups = requests
    .filter(({ status }) => status === "SCHEDULED")
    .sort(
      (a, b) =>
        a.scheduledDate.localeCompare(b.scheduledDate) ||
        timeSlots.indexOf(a.scheduledSlot) - timeSlots.indexOf(b.scheduledSlot)
    )
    .slice(0, 4);

  return (
    <>
      <PageTitle>Overview</PageTitle>
      <div className="mb-3.5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        <StatCard label="Total assigned" value={requests.length} />
        <StatCard
          label="New assigned"
          value={newRequests}
          style={newRequests > 0 ? "border-orange bg-orange" : undefined}
        />
        <StatCard
          label="Scheduled pickups"
          value={countStatus(statuses, "SCHEDULED")}
        />
        <StatCard
          label="Collected"
          value={countStatus(statuses, "COLLECTED", "AWAITING_PAYMENT", "PAID")}
        />
        <StatCard
          label="Completed"
          value={countStatus(statuses, "COMPLETED")}
          style="border-mint bg-mint"
        />
      </div>

      {requests.length === 0 ? (
        <EmptyState
          icon={Truck}
          title="No pickups assigned yet"
          text="When an admin assigns you a pickup, it will show up here."
        />
      ) : (
        <div className="grid gap-3.5">
          <div className="grid gap-3.5 xl:grid-cols-[1.3fr_1fr]">
            <ChartPanel title="Next pickups">
              <NextPickups requests={nextPickups} />
            </ChartPanel>
            <ChartPanel title="Waste by category" note="Kilograms">
              {categories.length === 0 ? (
                <p className="py-14 text-center text-muted">
                  Nothing collected yet.
                </p>
              ) : (
                <ValueBars
                  rows={categories.map(({ name, weight }) => ({
                    label: name,
                    value: weight,
                  }))}
                />
              )}
            </ChartPanel>
          </div>
          <div className="grid gap-3.5 xl:grid-cols-2">
            <ChartPanel title="Collections by month">
              <MonthlyBars
                label="Collections by month"
                data={monthly.map(({ month, collections }) => ({
                  month,
                  value: collections,
                }))}
              />
            </ChartPanel>
            <ChartPanel
              title="Collected weight"
              note={`${formatWeight(totals.weight)} in total`}
            >
              <MonthlyBars
                label="Kilograms collected by month"
                data={monthly.map(({ month, weight }) => ({
                  month,
                  value: weight,
                }))}
              />
            </ChartPanel>
          </div>
        </div>
      )}
    </>
  );
}
