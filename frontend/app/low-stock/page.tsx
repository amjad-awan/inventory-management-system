"use client"

import { useState } from "react"
import { AlertTriangle, Search, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import Sidebar from "@/components/sidebar"

interface LowStockProduct {
  id: string
  name: string
  sku: string
  category: string
  currentStock: number
  reorderLevel: number
  reorderQuantity: number
  price: number
  daysUntilStockout: number
}

const lowStockProducts: LowStockProduct[] = [
  {
    id: "2",
    name: "USB-C Cable",
    sku: "UC-002",
    category: "Accessories",
    currentStock: 28,
    reorderLevel: 100,
    reorderQuantity: 200,
    price: 12.99,
    daysUntilStockout: 8,
  },
  {
    id: "6",
    name: "Monitor Arm",
    sku: "MA-006",
    category: "Office",
    currentStock: 12,
    reorderLevel: 25,
    reorderQuantity: 50,
    price: 89.99,
    daysUntilStockout: 3,
  },
  {
    id: "7",
    name: "Desk Lamp",
    sku: "DL-007",
    category: "Office",
    currentStock: 5,
    reorderLevel: 20,
    reorderQuantity: 40,
    price: 34.99,
    daysUntilStockout: 1,
  },
  {
    id: "8",
    name: "Phone Stand",
    sku: "PS-008",
    category: "Accessories",
    currentStock: 15,
    reorderLevel: 50,
    reorderQuantity: 100,
    price: 24.99,
    daysUntilStockout: 5,
  },
]

export default function LowStockPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = lowStockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const criticalItems = filteredProducts.filter((p) => p.daysUntilStockout <= 3)
  const warningItems = filteredProducts.filter((p) => p.daysUntilStockout > 3)

  const getUrgencyColor = (days: number) => {
    if (days <= 1) return "bg-red-100 text-red-700 border-red-300"
    if (days <= 3) return "bg-orange-100 text-orange-700 border-orange-300"
    return "bg-yellow-100 text-yellow-700 border-yellow-300"
  }

  const getUrgencyLabel = (days: number) => {
    if (days <= 1) return "Critical"
    if (days <= 3) return "Urgent"
    return "Warning"
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Low Stock Items</h1>
            <p className="text-muted-foreground">Products that need immediate attention and reordering</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6 bg-card border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Low Stock Items</p>
                  <p className="text-3xl font-bold text-foreground">{filteredProducts.length}</p>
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
                  <p className="text-3xl font-bold text-foreground">
                    ${filteredProducts.reduce((sum, p) => sum + p.reorderQuantity * p.price, 0).toFixed(2)}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                  <AlertTriangle className="w-6 h-6" />
                </div>
              </div>
            </Card>
          </div>

          {/* Search */}
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search low stock items..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Critical Items */}
          {criticalItems.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">🔴 Critical - Order Immediately</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {criticalItems.map((product) => (
                  <Card key={product.id} className="p-6 bg-card border border-red-200">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-foreground">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.sku}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${getUrgencyColor(product.daysUntilStockout)}`}
                      >
                        {getUrgencyLabel(product.daysUntilStockout)}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Current Stock:</span>
                        <span className="font-semibold text-red-600">{product.currentStock}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Reorder Level:</span>
                        <span className="font-semibold">{product.reorderLevel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Days Until Stockout:</span>
                        <span className="font-semibold text-red-600">{product.daysUntilStockout} days</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-border">
                        <span className="text-muted-foreground">Suggested Order:</span>
                        <span className="font-bold">{product.reorderQuantity} units</span>
                      </div>
                    </div>

                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">Order Now</Button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Warning Items */}
          {warningItems.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">⚠️ Warning - Plan Reorder</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {warningItems.map((product) => (
                  <Card key={product.id} className="p-6 bg-card border border-yellow-200">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-foreground">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.sku}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${getUrgencyColor(product.daysUntilStockout)}`}
                      >
                        {getUrgencyLabel(product.daysUntilStockout)}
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
                        <span className="font-semibold text-orange-600">{product.daysUntilStockout} days</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-border">
                        <span className="text-muted-foreground">Suggested Order:</span>
                        <span className="font-bold">{product.reorderQuantity} units</span>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full bg-transparent">
                      Schedule Order
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {filteredProducts.length === 0 && (
            <Card className="p-12 text-center bg-card border border-border">
              <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No low stock items found.</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
