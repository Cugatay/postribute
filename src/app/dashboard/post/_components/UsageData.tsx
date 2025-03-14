"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import { CardContent } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
// import chartData from "../_dummy";
import { useMemo } from "react";
import chartConfig from "../_chart-config";

type Analytics = {
  views: number;
  clicks: number;
}[];

interface IProps {
  activeChart: keyof typeof chartConfig;
  analytics: Analytics;
}

type ChartData = {
  views: number;
  clicks: number;
  hour: string;
}[];

// function getRandomArbitrary(min: number, max: number) {
//   return Math.random() * (max - min) + min;
// }

function completeAnalytics(arr: ChartData, targetLength: number): ChartData {
  while (arr.length < targetLength) {
    arr.push({
      clicks: 0,
      // views: getRandomArbitrary(1000, 2000),
      views: 0,
      hour: `Hour ${arr.length + 1}`,
    }); // Add empty strings or any other default value
  }

  return arr;
}

export default function UsageData({ activeChart, analytics }: IProps) {
  const chartData = useMemo(
    () =>
      completeAnalytics(
        analytics.map((a, idx) => ({ ...a, hour: `Hour ${idx + 1}` })),
        48,
      ),
    [analytics],
  );

  return (
    <CardContent className="px-2 sm:p-6">
      <ChartContainer
        config={chartConfig}
        className="aspect-auto h-[250px] w-full"
      >
        <BarChart
          accessibilityLayer
          data={chartData}
          margin={{
            left: 12,
            right: 12,
          }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="hour"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            minTickGap={32}
          />
          <ChartTooltip
            content={<ChartTooltipContent className="w-[150px]" />}
          />
          <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
        </BarChart>
      </ChartContainer>
    </CardContent>
  );
}
