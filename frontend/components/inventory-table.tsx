"use client"

import { useState } from "react"
import { Edit2, Trash2, Eye } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Product {
  id: string
  name: string
  sku: string
  category: string
  quantity: number
  reorderLevel: number
  price: number
  status: "in-stock" | "low-stock" | "out-of-stock"
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    sku: "WH-001",
    category: "Electronics",
    quantity: 145,
    reorderLevel: 50,
    price: 79.99,
    status: "in-stock",
  },
  {
    id: "2",
    name: "USB-C Cable",
    sku: "UC-002",
    category: "Accessories",
    quantity: 28,
    reorderLevel: 100,
    price: 12.99,
    status: "low-stock",
  },
  {
    id: "3",
    name: "Laptop Stand",
    sku: "LS-003",
    category: "Office",
    quantity: 0,
    reorderLevel: 20,
    price: 49.99,
    status: "out-of-stock",
  },
  {
    id: "4",
    name: "Mechanical Keyboard",
    sku: "MK-004",
    category: "Electronics",
    quantity: 89,
    reorderLevel: 30,
    price: 129.99,
    status: "in-stock",
  },
  {
    id: "5",
    name: "Mouse Pad",
    sku: "MP-005",
    category: "Accessories",
    quantity: 234,
    reorderLevel: 100,
    price: 19.99,
    status: "in-stock",
  },
  {
    id: "6",
    name: "Monitor Arm",
    sku: "MA-006",
    category: "Office",
    quantity: 12,
    reorderLevel: 25,
    price: 89.99,
    status: "low-stock",
  },
]

export default function InventoryTable({ searchQuery }: { searchQuery: string }) {
  const [products] = useState<Product[]>(mockProducts)

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in-stock":
        return "bg-green-100 text-green-700"
      case "low-stock":
        return "bg-orange-100 text-orange-700"
      case "out-of-stock":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusLabel = (status: string) => {
    return status
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <Card className="bg-card border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Product Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">SKU</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Quantity</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Price</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 text-sm text-foreground font-medium">{product.name}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{product.sku}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{product.category}</td>
                <td className="px-6 py-4 text-sm text-foreground">
                  <span className="font-semibold">{product.quantity}</span>
                  <span className="text-muted-foreground ml-1">/ {product.reorderLevel}</span>
                </td>
                <td className="px-6 py-4 text-sm text-foreground font-medium">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                    {getStatusLabel(product.status)}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="px-6 py-12 text-center">
          <p className="text-muted-foreground">No products found matching your search.</p>
        </div>
      )}
    </Card>
  )
}
