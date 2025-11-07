import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Props {
  product: any
  variant?: "critical" | "warning"
}

export default function ProductCard({ product, variant = "warning" }: Props) {
  const getColor = () => {
    if (variant === "critical") return "border-red-200 text-red-600"
    return "border-yellow-200 text-orange-600"
  }

  return (
    <Card key={product.id} className={`p-6 bg-card border ${variant === "critical" ? "border-red-200" : "border-yellow-200"}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-foreground">{product.name}</h3>
          <p className="text-sm text-muted-foreground">{product.sku}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getColor()}`}>
          {product.daysUntilStockout <= 1 ? "Critical" : product.daysUntilStockout <= 3 ? "Urgent" : "Warning"}
        </span>
      </div>
      <div className="space-y-2 mb-4 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Current Stock:</span>
          <span className="font-semibold">{product.currentStock}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Reorder Level:</span>
          <span className="font-semibold">{product.reorderLevel}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Days Until Stockout:</span>
          <span className="font-semibold">{product.daysUntilStockout} days</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-border">
          <span className="text-muted-foreground">Suggested Order:</span>
          <span className="font-bold">{product.reorderQuantity} units</span>
        </div>
      </div>
      <Button className={`w-full ${variant === "critical" ? "bg-red-600 hover:bg-red-700 text-white" : "bg-transparent"}`}>
        {variant === "critical" ? "Order Now" : "Schedule Order"}
      </Button>
    </Card>
  )
}
