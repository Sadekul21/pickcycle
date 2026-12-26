import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Truck } from "lucide-react";
import ChartPanel from "@/components/charts/ChartPanel";
import MonthlyBars from "@/components/charts/MonthlyBars";
import StatusBars from "@/components/charts/StatusBars";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import StatCard from "@/components/dashboard/StatCard";
import { smallestPayment } from "@/components/payments/PayPanel";
import RequestTable from "@/components/requests/RequestTable";
import { formatDate, formatNumber, formatPrice } from "@/lib/format";
import { countStatus, getWeightText } from "@/lib/requests";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { PickupRequest } from "@/types/request";
import type { CustomerStats } from "@/types/stats";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function CustomerDashboardPage() {
  await requireRole("customer");
  const [{ data: stats }, { data: requests }] = await Promise.all([
    getFromApi<CustomerStats>("/stats/customer"),
    getFromApi<PickupRequest[]>("/requests"),
  ]);

  if (!stats || !requests) return <LoadError title="Overview" />;

  const { statuses, totals, monthly } = stats;
  const unpaid = requests.find(
    ({ status, finalFee }) =>
      status === "AWAITING_PAYMENT" && (finalFee ?? 0) >= smallestPayment
  );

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
      <PageTitle actions={requests.length > 0 && requestLink}>
        Overview
      </PageTitle>

      {unpaid && (
        <section className="mb-3.5 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-2xl bg-forest p-6 text-soft md:px-7">
          <div className="min-w-0 flex-[1_1_320px]">
            <h2 className="text-2xl">{unpaid.requestNumber} is ready to pay</h2>
            <p className="mt-1.5 text-haze">
              We collected {getWeightText(unpaid)} on{" "}
              {formatDate(unpaid.collectedAt ?? "")}. Pay the final fee and
              we’ll start sorting.
            </p>
          </div>
          <b className="text-4xl tracking-tight whitespace-nowrap">
            {formatPrice(unpaid.finalFee ?? 0)}
          </b>
          <Link
            href={`/dashboard/requests/${unpaid._id}`}
            className="btn btn-primary h-12 px-5 text-[15px]"
          >
            Pay now
          </Link>
        </section>
      )}

      <div className="mb-3.5 grid grid-cols-2 gap-3 md:grid-cols-3">
        <StatCard label="Total requests" value={requests.length} />
        <StatCard
          label="Pending requests"
          value={countStatus(statuses, "REQUESTED")}
        />
        <StatCard
          label="Scheduled pickups"
          value={countStatus(statuses, "SCHEDULED")}
        />
        <StatCard
          label="Completed collections"
          value={countStatus(statuses, "COMPLETED")}
        />
        <StatCard
          label="Waste collected"
          value={formatNumber(totals.weight)}
          unit="kg"
          style="border-mint bg-mint"
        />
        <StatCard
          label="Total paid"
          value={formatPrice(totals.paid)}
          style="border-ice bg-ice"
        />
      </div>

      {requests.length === 0 ? (
        <EmptyState
          icon={Truck}
          title="Book your first pickup"
          text="Tell us what you have and when suits you. We’ll take it from there."
        >
          {requestLink}
        </EmptyState>
      ) : (
        <div className="grid gap-3.5">
          <div className="grid gap-3.5 xl:grid-cols-[1.3fr_1fr]">
            <ChartPanel title="Waste collected by month" note="Kilograms">
              <MonthlyBars
                label="Kilograms collected by month"
                data={monthly.map(({ month, weight }) => ({
                  month,
                  value: weight,
                }))}
              />
            </ChartPanel>
            <ChartPanel
              title="Request status"
              note={`${requests.length} in total`}
            >
              <StatusBars statuses={statuses} />
            </ChartPanel>
          </div>
          <ChartPanel
            title="Recent requests"
            note={
              <Link
                href="/dashboard/requests"
                className="inline-flex min-h-11 items-center font-bold text-forest underline underline-offset-3"
              >
                View all
              </Link>
            }
          >
            <RequestTable requests={requests.slice(0, 5)} />
          </ChartPanel>
        </div>
      )}
    </>
  );
}
