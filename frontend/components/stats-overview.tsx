"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Package, AlertCircle, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CLIENT } from "@/lib/utils";

export default function StatsOverview() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await CLIENT.get("/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Failed to load stats:", err);
      }
    };

    fetchStats();
  }, []);

  if (!stats) return <p>Loading...</p>;

  const displayStats = [
    {
      label: "Total Products",
      value: stats.total_products.toLocaleString(),
      icon: Package,
      color: "bg-blue-100 text-blue-600",
      trend: stats.trends.products,
    },
    {
      label: "Low Stock Items",
      value: stats.low_stock_items,
      icon: AlertCircle,
      color: "bg-orange-100 text-orange-600",
      trend: stats.trends.low_stock,
    },
    {
      label: "Total Value",
      value: `$${stats.total_value.toLocaleString()}`,
      icon: DollarSign,
      color: "bg-green-100 text-green-600",
      trend: stats.trends.value,
    },
    {
      label: "Reorder Rate",
      value: `${stats.reorder_rate}%`,
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
      trend: stats.trends.reorder,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {displayStats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <Card key={idx} className="p-6 bg-card border border-border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p
                  className={`text-xs mt-2 ${
                    stat.trend >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.trend > 0 ? "+" : ""}
                  {stat.trend}% from last month
                </p>{" "}
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
