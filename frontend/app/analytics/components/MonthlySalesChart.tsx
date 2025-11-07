"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card } from "@/components/ui/card";

export default function MonthlySalesChart({ data }: { data: any[] }) {
  return (
    <Card className="p-6 bg-card border border-border">
      <h3 className="text-lg font-bold mb-4">Monthly Sales</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip />
          <Legend />
          <Bar dataKey="sales" fill="#3b82f6" name="Sales" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
