"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/card";

export default function RevenueChart({ data }: { data: any[] }) {
  return (
    <Card className="lg:col-span-2 p-6 bg-card border border-border">
      <h3 className="text-lg font-bold mb-4">Revenue & Sales Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="Revenue ($)" />
          <Line type="monotone" dataKey="sales" stroke="#8b5cf6" strokeWidth={2} name="Sales" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
