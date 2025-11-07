"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Toaster, toast } from "sonner";
import { CLIENT } from "@/lib/utils";

import StatCard from "./components/StatCard";
import RevenueChart from "./components/RevenueChart";
import CategoryPieChart from "./components/CategoryPieChart";
import MonthlySalesChart from "./components/MonthlySalesChart";
import TopProductsTable from "./components/TopProductsTable";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URI;

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await CLIENT(`/analytics/all`);
        setData(res.data);
      } catch (err: any) {
        console.error(err);
        toast.error("Failed to load analytics data");
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [BASE_URL]);

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center text-muted-foreground">
        Loading analytics...
      </div>
    );

  if (!data)
    return (
      <div className="flex h-screen items-center justify-center text-destructive">
        Failed to load data.
      </div>
    );

  const { summary, monthly, categories, top_products } = data;

  return (
    <div className="flex flex-1 h-screen bg-background">
      <Toaster position="top-right" richColors />
      <main className="flex-1 overflow-auto p-6 md:p-8 space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Analytics</h1>
          <p className="text-muted-foreground">
            Track inventory performance and sales metrics
          </p>
        </header>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Revenue"
            value={`$${summary.total_revenue.toLocaleString()}`}
            trend={summary.trends.revenue}
            trendType="up"
          />
          <StatCard
            label="Total Sales"
            value={summary.total_orders.toLocaleString()}
            trend={summary.trends.orders}
            trendType="up"
          />
          <StatCard
            label="Avg Sale Value"
            value={`$${summary.avg_order_value.toFixed(2)}`}
            trend={summary.trends.avg_order_value}
            trendType="down"
          />
          <StatCard
            label="Inventory Turnover"
            value={`${summary.inventory_turnover}x`}
            trend={summary.trends.inventory_turnover}
            trendType="up"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <RevenueChart data={monthly} />
          <CategoryPieChart data={categories} />
        </div>

        <MonthlySalesChart data={monthly} />
        <TopProductsTable data={top_products} />
      </main>
    </div>
  );
}
