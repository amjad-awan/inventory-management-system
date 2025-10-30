"use client"

import { Package, ChartBarStacked,BarChart3, Settings, LogOut, Home, Box, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Sidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <aside className="hidden md:flex w-64 bg-sidebar text-sidebar-foreground flex-col border-r border-sidebar-border">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <Package className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <span className="font-bold text-lg">InvHub</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <NavItem icon={Home} label="Dashboard" href="/" active={isActive("/")} />
        <NavItem icon={Box} label="Products" href="/products" active={isActive("/products")} />
        <NavItem icon={AlertTriangle} label="Low Stock" href="/low-stock" active={isActive("/low-stock")} />
        <NavItem icon={BarChart3} label="Analytics" href="/analytics" active={isActive("/analytics")} />
                <NavItem icon={ChartBarStacked} label="Categories" href="/categories" active={isActive("/categories")} />

      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <NavItem icon={Settings} label="Settings" href="/settings" active={isActive("/settings")} />
        <NavItem icon={LogOut} label="Logout" href="/logout" active={isActive("/logout")} />
      </div>
    </aside>
  )
}

function NavItem({
  icon: Icon,
  label,
  href,
  active = false,
}: {
  icon: any
  label: string
  href: string
  active?: boolean
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
        active
          ? "bg-sidebar-primary text-sidebar-primary-foreground"
          : "text-sidebar-foreground hover:bg-sidebar-accent/20"
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-sm font-medium">{label}</span>
    </Link>
  )
}
