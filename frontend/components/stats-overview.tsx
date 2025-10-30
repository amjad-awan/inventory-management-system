"use client"

import { TrendingUp, Package, AlertCircle, DollarSign } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function StatsOverview() {
  const stats = [
    {
      label: "Total Products",
      value: "1,248",
      icon: Package,
      color: "bg-blue-100 text-blue-600",
      trend: "+12%",
    },
    {
      label: "Low Stock Items",
      value: "23",
      icon: AlertCircle,
      color: "bg-orange-100 text-orange-600",
      trend: "-5%",
    },
    {
      label: "Total Value",
      value: "$124,580",
      icon: DollarSign,
      color: "bg-green-100 text-green-600",
      trend: "+8%",
    },
    {
      label: "Reorder Rate",
      value: "94%",
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
      trend: "+3%",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <Card key={idx} className="p-6 bg-card border border-border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-accent mt-2">{stat.trend} from last month</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
