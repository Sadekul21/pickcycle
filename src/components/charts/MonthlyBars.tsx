"use client";

import { Bar, BarChart, LabelList, ResponsiveContainer, XAxis } from "recharts";
import { formatMonth, formatNumber } from "@/lib/format";

type Props = {
  label: string;
  emptyText?: string;
  data: { month: string; value: number }[];
};

export default function MonthlyBars({
  label,
  emptyText = "Nothing collected yet.",
  data,
}: Props) {
  if (data.every(({ value }) => value === 0)) {
    return <p className="py-14 text-center text-muted">{emptyText}</p>;
  }

  const bars = data.map(({ month, value }, index) => ({
    month: formatMonth(month),
    value,
    fill:
      index === data.length - 1 ? "var(--color-lime)" : "var(--color-forest)",
  }));
  const summary = bars
    .map(({ month, value }) => `${month} ${formatNumber(value)}`)
    .join(", ");

  return (
    <div role="img" aria-label={`${label}: ${summary}`} className="h-52">
      <ResponsiveContainer
        width="100%"
        height="100%"
        initialDimension={{ width: 320, height: 208 }}
      >
        <BarChart
          data={bars}
          margin={{ top: 24, right: 0, bottom: 0, left: 0 }}
          accessibilityLayer={false}
        >
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            interval={0}
            tick={{ fill: "var(--color-muted)", fontSize: 13, fontWeight: 600 }}
          />
          <Bar
            dataKey="value"
            maxBarSize={46}
            radius={[6, 6, 0, 0]}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="value"
              position="top"
              formatter={(value) => formatNumber(Number(value))}
              fill="var(--color-forest)"
              fontSize={13}
              fontWeight={700}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
