import { type ChartConfig } from "@/components/ui/chart";

const chartConfig = {
  views: {
    label: "Views",
    color: "hsl(var(--primary))",
  },
  clicks: {
    label: "Clicks",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default chartConfig;
