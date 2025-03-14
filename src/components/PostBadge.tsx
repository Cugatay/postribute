import { Badge } from "./ui/badge";

interface IProps {
  status: string;
}
const backgroundColors = {
  "under review": "#fef9c3",
  // verified: "#dcfce7",
  "scheduled to share": "#dcfce7",
  live: "#dbeafe",
  finished: "#f3f4f6",
  error: "#fee2e2",
};

const textColors = {
  "under review": "#854d0e",
  // verified: "#166534",
  "scheduled to share": "#166534",
  live: "#1e40af",
  finished: "#1f2937",
  error: "#991b1b",
};

export default function PostBadge({ status }: IProps) {
  const bgColor =
    backgroundColors[status.toLowerCase() as keyof typeof backgroundColors];
  const textColor = textColors[status.toLowerCase() as keyof typeof textColors];

  return (
    <Badge
      style={{
        backgroundColor: bgColor,
        color: textColor,
      }}
      className="h-max rounded-lg shadow-none"
    >
      {String(status).charAt(0).toUpperCase() + String(status).slice(1)}
    </Badge>
  );
}
