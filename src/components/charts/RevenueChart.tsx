"use client";

import { Area, AreaChart, LabelList, ResponsiveContainer, XAxis } from "recharts";
import { formatMonth, formatNumber, formatPrice } from "@/lib/format";

type Props = {
  data: { month: string; revenue: number }[];
};

export default function RevenueChart({ data }: Props) {
  if (data.every(({ revenue }) => revenue === 0)) {
    return <p className="py-14 text-center text-muted">No payments yet.</p>;
  }

  const points = data.map(({ month, revenue }) => ({
    month: formatMonth(month),
    revenue,
  }));
  const summary = points
    .map(({ month, revenue }) => `${month} ${formatPrice(revenue)}`)
    .join(", ");

  return (
    <div role="img" aria-label={`Revenue by month: ${summary}`} className="h-52">
      <ResponsiveContainer
        width="100%"
        height="100%"
        initialDimension={{ width: 320, height: 208 }}
      >
        <AreaChart
          data={points}
          margin={{ top: 28, right: 28, bottom: 0, left: 28 }}
          accessibilityLayer={false}
        >
          <XAxis
            dataKey="month"
            axisLine={{ stroke: "var(--color-line)" }}
            tickLine={false}
            interval={0}
            tick={{ fill: "var(--color-muted)", fontSize: 13, fontWeight: 600 }}
          />
          <Area
            dataKey="revenue"
            type="linear"
            stroke="var(--color-forest)"
            strokeWidth={2.5}
            fill="var(--color-mint)"
            fillOpacity={1}
            dot={{
              r: 4.5,
              fill: "var(--color-lime)",
              fillOpacity: 1,
              stroke: "var(--color-forest)",
              strokeWidth: 2,
            }}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="revenue"
              position="top"
              offset={11}
              formatter={(value) => formatNumber(Math.round(Number(value)))}
              fill="var(--color-forest)"
              fontSize={13}
              fontWeight={700}
            />
          </Area>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
