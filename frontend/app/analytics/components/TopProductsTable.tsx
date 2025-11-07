import { Card } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

export default function TopProductsTable({ data }: { data: any[] }) {
  return (
    <Card className="p-6 bg-card border border-border">
      <h3 className="text-lg font-bold mb-4">Top Performing Products</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left text-sm font-semibold">Product</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Units Sold</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Revenue</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Growth</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p, i) => (
              <tr key={i} className="border-b hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.sales}</td>
                <td className="px-4 py-3 font-semibold">${p.revenue}</td>
                <td className="px-4 py-3 text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> {p.growth}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
