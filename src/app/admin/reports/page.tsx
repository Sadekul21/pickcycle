import type { Metadata } from "next";
import Link from "next/link";
import { ChartColumn } from "lucide-react";
import CenterPerformance from "@/components/admin/CenterPerformance";
import FigureTable from "@/components/admin/FigureTable";
import ReportFilters from "@/components/admin/ReportFilters";
import ChartPanel from "@/components/charts/ChartPanel";
import MonthlyBars from "@/components/charts/MonthlyBars";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import StatCard from "@/components/dashboard/StatCard";
import {
  formatMonth,
  formatNumber,
  formatPrice,
  formatWeight,
} from "@/lib/format";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { AdminArea } from "@/types/area";
import type { AdminCategory } from "@/types/category";
import type { ReportStats } from "@/types/stats";

export const metadata: Metadata = {
  title: "Reports",
};

type Props = {
  searchParams: Promise<{ months?: string; area?: string; material?: string }>;
};

const getPercent = (part: number, total: number) =>
  total > 0 ? `${Math.round((part / total) * 100)}%` : "–";

export default async function AdminReportsPage({ searchParams }: Props) {
  await requireRole("admin");
  const { months = "6", area = "", material = "" } = await searchParams;
  const query = new URLSearchParams({ months, area, material });

  const [{ data: report }, { data: areas }, { data: categories }] =
    await Promise.all([
      getFromApi<ReportStats>(`/stats/reports?${query}`),
      getFromApi<AdminArea[]>("/admin/areas"),
      getFromApi<AdminCategory[]>("/admin/categories"),
    ]);

  if (!report || !areas || !categories) return <LoadError title="Reports" />;

  const { monthly, totals } = report;
  const requestCount = monthly.reduce((sum, row) => sum + row.requests, 0);
  const revenue = monthly.reduce((sum, row) => sum + row.revenue, 0);
  const pickups = report.areas.reduce((sum, row) => sum + row.pickups, 0);
  const isEmpty = requestCount === 0 && pickups === 0 && revenue === 0;

  return (
    <>
      <PageTitle>Reports</PageTitle>
      <ReportFilters areas={areas} categories={categories} />

      {isEmpty ? (
        <EmptyState
          icon={ChartColumn}
          title="Nothing in this period"
          text="Choose a longer period, or a different area or material."
        >
          <Link
            href="/admin/reports"
            className="flex h-12 items-center rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
          >
            Clear filters
          </Link>
        </EmptyState>
      ) : (
        <div className="grid gap-3.5">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              label="Revenue"
              value={formatPrice(revenue)}
              style="border-ice bg-ice"
            />
            <StatCard
              label="Waste collected"
              value={formatNumber(totals.weight)}
              unit="kg"
            />
            <StatCard
              label="Recycled"
              value={formatNumber(totals.recycled)}
              unit="kg"
              style="border-mint bg-mint"
            />
            <StatCard
              label="Recycled after sorting"
              value={getPercent(
                totals.recycled,
                totals.recycled + totals.notRecycled
              )}
            />
          </div>

          <div className="grid gap-3.5 xl:grid-cols-[1.2fr_1fr]">
            <ChartPanel title="Collected weight by month" note="Kilograms">
              <MonthlyBars
                label="Kilograms collected by month"
                emptyText="Nothing was collected in this period."
                data={monthly.map(({ month, weight }) => ({
                  month,
                  value: weight,
                }))}
              />
            </ChartPanel>
            <ChartPanel title="Recycling center performance">
              <CenterPerformance centers={report.centers} />
            </ChartPanel>
          </div>

          <div className="grid items-start gap-3.5 xl:grid-cols-2">
            <ChartPanel title="Month by month">
              <FigureTable
                titles={["Month", "Requests", "Collected", "Revenue"]}
                rows={monthly.map((row) => [
                  formatMonth(row.month),
                  formatNumber(row.requests),
                  formatWeight(row.weight),
                  formatPrice(row.revenue),
                ])}
                total={[
                  "Total",
                  formatNumber(requestCount),
                  formatWeight(totals.weight),
                  formatPrice(revenue),
                ]}
              />
            </ChartPanel>
            <ChartPanel title="By area">
              {report.areas.length === 0 ? (
                <p className="py-14 text-center text-muted">
                  Nothing was collected in this period.
                </p>
              ) : (
                <FigureTable
                  titles={["Area", "Pickups", "Collected", "Share"]}
                  rows={report.areas.map((row) => [
                    row.name,
                    formatNumber(row.pickups),
                    formatWeight(row.weight),
                    getPercent(row.weight, totals.weight),
                  ])}
                  total={[
                    "Total",
                    formatNumber(pickups),
                    formatWeight(totals.weight),
                    "100%",
                  ]}
                />
              )}
            </ChartPanel>
          </div>
        </div>
      )}
    </>
  );
}
