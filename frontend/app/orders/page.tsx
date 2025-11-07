"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import Sidebar from "@/components/sidebar"
import { Search, Download, ChevronDown, Eye, Trash2 } from "lucide-react"

const orders = [
  {
    id: "ORD-001",
    customer: "John Doe",
    date: "2024-01-15",
    total: 1250.0,
    status: "delivered",
    items: 5,
    paymentStatus: "paid",
  },
  {
    id: "ORD-002",
    customer: "Jane Smith",
    date: "2024-01-14",
    total: 890.5,
    status: "processing",
    items: 3,
    paymentStatus: "paid",
  },
  {
    id: "ORD-003",
    customer: "Mike Johnson",
    date: "2024-01-13",
    total: 2100.0,
    status: "shipped",
    items: 8,
    paymentStatus: "pending",
  },
  {
    id: "ORD-004",
    customer: "Sarah Williams",
    date: "2024-01-12",
    total: 550.75,
    status: "cancelled",
    items: 2,
    paymentStatus: "refunded",
  },
  {
    id: "ORD-005",
    customer: "Robert Brown",
    date: "2024-01-11",
    total: 3200.0,
    status: "delivered",
    items: 12,
    paymentStatus: "paid",
  },
  {
    id: "ORD-006",
    customer: "Emily Davis",
    date: "2024-01-10",
    total: 1450.25,
    status: "processing",
    items: 6,
    paymentStatus: "paid",
  },
]

const statusStyles = {
  delivered: "bg-green-100 text-green-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  cancelled: "bg-red-100 text-red-800",
}

const paymentStyles = {
  paid: "bg-green-50 text-green-700",
  pending: "bg-yellow-50 text-yellow-700",
  refunded: "bg-red-50 text-red-700",
}

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || order.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = filteredOrders.length
  const deliveredOrders = filteredOrders.filter((o) => o.status === "delivered").length

  return (
    <div className="flex flex-1 h-screen bg-background">
      {/* <Sidebar /> */}

      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Orders</h1>
            <p className="text-muted-foreground">Manage and track all customer orders</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6 bg-card border border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
              <p className="text-3xl font-bold text-foreground">{totalOrders}</p>
              <p className="text-xs text-muted-foreground mt-2">Active orders</p>
            </Card>

            <Card className="p-6 bg-card border border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-foreground">${totalRevenue.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground mt-2">From filtered orders</p>
            </Card>

            <Card className="p-6 bg-card border border-border">
              <p className="text-sm text-muted-foreground mb-1">Delivered</p>
              <p className="text-3xl font-bold text-green-600">{deliveredOrders}</p>
              <p className="text-xs text-muted-foreground mt-2">Completed orders</p>
            </Card>
          </div>

          {/* Table Section */}
          <Card className="bg-card border border-border">
            {/* Toolbar */}
            <div className="p-6 border-b border-border">
              <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search by order ID or customer..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                {/* Filter and Export */}
                <div className="flex gap-3">
                  <div className="relative">
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none pr-8"
                    >
                      <option value="all">All Status</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>

                  <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm">
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Export</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Order ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Customer</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Items</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Total</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Payment</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="border-b border-border hover:bg-muted/20 transition-colors">
                        <td className="px-6 py-4 text-sm font-semibold text-foreground">{order.id}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{order.customer}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{order.date}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{order.items}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-foreground">${order.total.toFixed(2)}</td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                              statusStyles[order.status as keyof typeof statusStyles]
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                              paymentStyles[order.paymentStatus as keyof typeof paymentStyles]
                            }`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-muted/50 rounded transition-colors" title="View order">
                              <Eye className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                            </button>
                            <button className="p-2 hover:bg-muted/50 rounded transition-colors" title="Delete order">
                              <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="px-6 py-8 text-center text-muted-foreground">
                        No orders found matching your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
