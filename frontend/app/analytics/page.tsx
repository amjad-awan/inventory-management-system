"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card } from "@/components/ui/card"
import Sidebar from "@/components/sidebar"
import { TrendingUp, TrendingDown } from "lucide-react"

const monthlyData = [
  { month: "Jan", sales: 4000, orders: 240, revenue: 24000 },
  { month: "Feb", sales: 3000, orders: 221, revenue: 22100 },
  { month: "Mar", sales: 2000, orders: 229, revenue: 20000 },
  { month: "Apr", sales: 2780, orders: 200, revenue: 22800 },
  { month: "May", sales: 1890, orders: 229, revenue: 21900 },
  { month: "Jun", sales: 2390, orders: 200, revenue: 22390 },
]

const categoryData = [
  { name: "Electronics", value: 35, fill: "#3b82f6" },
  { name: "Accessories", value: 25, fill: "#8b5cf6" },
  { name: "Office", value: 20, fill: "#ec4899" },
  { name: "Other", value: 20, fill: "#f59e0b" },
]

const topProducts = [
  { name: "Wireless Headphones", sales: 1240, revenue: 98920 },
  { name: "Mechanical Keyboard", sales: 856, revenue: 111244 },
  { name: "Mouse Pad", sales: 2341, revenue: 46819 },
  { name: "USB-C Cable", sales: 1523, revenue: 19749 },
  { name: "Monitor Arm", sales: 412, revenue: 36988 },
]

export default function AnalyticsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Analytics</h1>
            <p className="text-muted-foreground">Track inventory performance and sales metrics</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-card border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                  <p className="text-2xl font-bold text-foreground">$133,090</p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600 font-semibold">+12.5%</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                  <p className="text-2xl font-bold text-foreground">1,319</p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600 font-semibold">+8.2%</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Avg Order Value</p>
                  <p className="text-2xl font-bold text-foreground">$101.05</p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingDown className="w-4 h-4 text-red-600" />
                    <span className="text-xs text-red-600 font-semibold">-2.1%</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Inventory Turnover</p>
                  <p className="text-2xl font-bold text-foreground">4.2x</p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600 font-semibold">+5.3%</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Revenue & Orders Chart */}
            <Card className="lg:col-span-2 p-6 bg-card border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Revenue & Orders Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="Revenue ($)" />
                  <Line type="monotone" dataKey="orders" stroke="#8b5cf6" strokeWidth={2} name="Orders" />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Category Distribution */}
            <Card className="p-6 bg-card border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Sales by Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Monthly Sales Chart */}
          <Card className="p-6 bg-card border border-border mb-8">
            <h3 className="text-lg font-bold text-foreground mb-4">Monthly Sales</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="sales" fill="#3b82f6" name="Sales" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Top Products */}
          <Card className="p-6 bg-card border border-border">
            <h3 className="text-lg font-bold text-foreground mb-4">Top Performing Products</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Product Name</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Units Sold</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Revenue</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((product, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 text-sm text-foreground font-medium">{product.name}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{product.sales.toLocaleString()}</td>
                      <td className="px-4 py-3 text-sm text-foreground font-semibold">
                        ${product.revenue.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 font-semibold">+{Math.floor(Math.random() * 30) + 5}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
