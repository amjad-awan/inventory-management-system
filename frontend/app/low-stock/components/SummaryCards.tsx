import { Card } from "@/components/ui/card"
import { AlertTriangle, Zap } from "lucide-react"

interface Props {
  products: any[]
}

export default function SummaryCards({ products }: Props) {
  const criticalItems = products.filter((p) => p.daysUntilStockout <= 3)
  const totalReorderValue = products.reduce((sum, p) => sum + p.reorderQuantity * p.price, 0)

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <Card className="p-6 bg-card border border-border">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Low Stock Items</p>
            <p className="text-3xl font-bold text-foreground">{products.length}</p>
          </div>
          <div className="p-3 rounded-lg bg-yellow-100 text-yellow-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Critical Items</p>
            <p className="text-3xl font-bold text-red-600">{criticalItems.length}</p>
          </div>
          <div className="p-3 rounded-lg bg-red-100 text-red-600">
            <Zap className="w-6 h-6" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Reorder Value</p>
            <p className="text-3xl font-bold text-foreground">${totalReorderValue.toFixed(2)}</p>
          </div>
          <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </Card>
    </div>
  )
}
