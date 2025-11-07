import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({
  label,
  value,
  trend,
  trendType,
}: {
  label: string;
  value: string;
  trend: string;
  trendType: "up" | "down";
}) {
  const Icon = trendType === "up" ? TrendingUp : TrendingDown;
  const color = trendType === "up" ? "text-green-600" : "text-red-600";

  return (
    <Card className="p-6 bg-card border border-border">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            <Icon className={`w-4 h-4 ${color}`} />
            <span className={`text-xs font-semibold ${color}`}>{trend}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
