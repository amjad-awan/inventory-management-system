import { Card } from "@/components/ui/card";

interface Props {
  totalSales: number;
  totalRevenue: number;
  totalItems: number;
}

export default function SalesKPIs({ totalSales, totalRevenue, totalItems }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <Card className="p-6 bg-card border border-border">
        <p className="text-sm text-muted-foreground mb-1">Total Sales</p>
        <p className="text-3xl font-bold text-foreground">{totalSales}</p>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
        <p className="text-3xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <p className="text-sm text-muted-foreground mb-1">Items Sold</p>
        <p className="text-3xl font-bold text-blue-600">{totalItems}</p>
      </Card>
    </div>
  );
}
