"use client";

import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export default function PostAnalytics() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Device usage data
  const deviceData = [
    { name: "Desktop", value: 68 },
    { name: "Mobile", value: 32 },
  ];

  const COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))"];

  const onPieEnter = (_: string, index: number) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  return (
    <Card className="w-64">
      <CardHeader className="pb-2">
        <CardTitle>Mobile vs Desktop</CardTitle>
        <CardDescription>User device breakdown</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[180px]">
          <ChartContainer
            config={{
              desktop: {
                label: "Desktop",
                color: COLORS[0],
              },
              mobile: {
                label: "Mobile",
                color: COLORS[1],
              },
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  onMouseEnter={onPieEnter}
                  onMouseLeave={onPieLeave}
                  nameKey="name"
                >
                  {deviceData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      stroke={
                        activeIndex === index
                          ? "hsl(var(--foreground))"
                          : "transparent"
                      }
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <div className="mt-2 flex justify-center gap-4">
          <div className="flex items-center">
            <div className="bg-primary mr-1.5 h-3 w-3 rounded-full" />
            <span className="text-sm">Desktop</span>
          </div>
          <div className="flex items-center">
            <div className="bg-secondary mr-1.5 h-3 w-3 rounded-full" />
            <span className="text-sm">Mobile</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
