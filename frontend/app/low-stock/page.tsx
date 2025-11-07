"use client"

import { useEffect, useState } from "react"
import { CLIENT } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import SummaryCards from "./components/SummaryCards"
import ProductSection from "./components/ProductSection"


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

export default function LowStockPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [lowStockProducts, setLowStockProducts] = useState<LowStockProduct[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLowStockData = async () => {
      try {
        const res = await CLIENT.get("/inventory/low-stock")
        setLowStockProducts(res.data.low_stock_products)
      } catch (err) {
        console.error("Error fetching low stock data:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchLowStockData()
  }, [])

  const filteredProducts = lowStockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-muted-foreground">
        Loading low stock items...
      </div>
    )
  }

  return (
    <div className="flex flex-1 h-screen bg-background">
      <main className="flex-1 overflow-auto p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Low Stock Items
          </h1>
          <p className="text-muted-foreground">
            Products that need immediate attention and reordering
          </p>
        </div>

        {/* Summary Cards */}
        <SummaryCards products={filteredProducts} />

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

        {/* Product Sections */}
        <ProductSection products={filteredProducts} />
      </main>
    </div>
  )
}
