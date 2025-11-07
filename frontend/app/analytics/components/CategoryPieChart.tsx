"use client";

import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function CategoryPieChart({ data }: { data: any[] }) {
  return (
    <Card className="p-6 bg-card border border-border">
      <h3 className="text-lg font-bold mb-4">Sales by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            label={({ name, value }) => `${name} ${value}%`}
            outerRadius={80}
            dataKey="value"
          >
            {data.map((entry: any, i: number) => (
              <Cell key={i} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
