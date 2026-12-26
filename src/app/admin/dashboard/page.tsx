import type { Metadata } from "next";
import Link from "next/link";
import WaitingRequests from "@/components/admin/WaitingRequests";
import ChartPanel from "@/components/charts/ChartPanel";
import MonthlyBars from "@/components/charts/MonthlyBars";
import RevenueChart from "@/components/charts/RevenueChart";
import SegmentBar from "@/components/charts/SegmentBar";
import { statusColors } from "@/components/charts/StatusBars";
import ValueBars from "@/components/charts/ValueBars";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import StatCard from "@/components/dashboard/StatCard";
import { formatNumber, formatPrice } from "@/lib/format";
import { countStatus, statusOptions } from "@/lib/requests";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";
import type { AdminStats } from "@/types/stats";

export const metadata: Metadata = {
  title: "Admin dashboard",
};

const emptyClass = "py-14 text-center text-muted";

export default async function AdminDashboardPage() {
  await requireRole("admin");
  const [{ data: stats }, { data: requests }] = await Promise.all([
    getFromApi<AdminStats>("/stats/admin"),
    getFromApi<PickupRequest[]>("/admin/requests"),
  ]);

  if (!stats || !requests) return <LoadError title="Overview" />;

  const { statuses, totals, categories } = stats;
  const unsorted = totals.weight - totals.recycled - totals.notRecycled;
  const pending = countStatus(statuses, "REQUESTED");
  const waiting = requests
    .filter(({ status }) => status === "REQUESTED")
    .reverse()
    .slice(0, 4);

  return (
    <>
      <PageTitle>Overview</PageTitle>
      <div className="mb-3.5 grid grid-cols-2 gap-3 md:grid-cols-3">
        <StatCard label="Customers" value={formatNumber(stats.customers)} />
        <StatCard label="Operators" value={formatNumber(stats.operators)} />
        <StatCard
          label="Collection requests"
          value={formatNumber(requests.length)}
        />
        <StatCard
          label="Pending requests"
          value={pending}
          style={pending > 0 ? "border-orange bg-orange" : undefined}
        />
        <StatCard
          label="Scheduled pickups"
          value={countStatus(statuses, "SCHEDULED")}
        />
        <StatCard
          label="Completed requests"
          value={countStatus(statuses, "COMPLETED")}
        />
        <StatCard
          label="Waste collected"
          value={formatNumber(totals.weight)}
          unit="kg"
          style="border-mint bg-mint"
        />
        <StatCard
          label="Recycled waste"
          value={formatNumber(totals.recycled)}
          unit="kg"
          style="border-mint bg-mint"
        />
        <StatCard
          label="Revenue"
          value={formatPrice(totals.paid)}
          style="border-ice bg-ice"
        />
      </div>

      <div className="grid gap-3.5">
        <div className="grid gap-3.5 xl:grid-cols-[1.3fr_1fr]">
          <ChartPanel title="Revenue by month" note="RM">
            <RevenueChart data={stats.revenue} />
          </ChartPanel>
          <ChartPanel title="Requests by month">
            <MonthlyBars
              label="Requests by month"
              emptyText="No requests yet."
              data={stats.requests.map(({ month, count }) => ({
                month,
                value: count,
              }))}
            />
          </ChartPanel>
        </div>

        <ChartPanel title="Requests by status">
          {requests.length === 0 ? (
            <p className={emptyClass}>No requests yet.</p>
          ) : (
            <SegmentBar
              segments={statusOptions.map(({ value, text }) => ({
                label: text,
                value: countStatus(statuses, value),
                color: statusColors[value],
              }))}
            />
          )}
        </ChartPanel>

        <div className="grid gap-3.5 xl:grid-cols-2">
          <ChartPanel title="Waste by category" note="Kilograms">
            {categories.length === 0 ? (
              <p className={emptyClass}>Nothing collected yet.</p>
            ) : (
              <ValueBars
                rows={categories.map(({ name, weight }) => ({
                  label: name,
                  value: weight,
                }))}
              />
            )}
          </ChartPanel>
          <ChartPanel title="Recycled and not recycled" note="Kilograms">
            {totals.weight === 0 ? (
              <p className={emptyClass}>Nothing collected yet.</p>
            ) : (
              <SegmentBar
                tall
                segments={[
                  {
                    label: "Recycled",
                    value: totals.recycled,
                    color: "bg-forest",
                  },
                  {
                    label: "Not recycled",
                    value: totals.notRecycled,
                    color: "bg-orange",
                  },
                  {
                    label: "Waiting to be sorted",
                    value: Math.round(unsorted * 100) / 100,
                    color: "bg-line",
                  },
                ]}
              />
            )}
          </ChartPanel>
        </div>

        <ChartPanel
          title="Waiting for approval"
          note={
            <Link
              href="/admin/requests"
              className="inline-flex min-h-11 items-center font-bold text-forest underline underline-offset-3"
            >
              View all
            </Link>
          }
        >
          <WaitingRequests requests={waiting} />
        </ChartPanel>
      </div>
    </>
  );
}
