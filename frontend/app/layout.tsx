import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Sidebar from "@/components/sidebar";
import { Toaster } from "sonner";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Inventory System",
  description: "Created with v0",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // 👇 add suppressHydrationWarning to handle minor SSR/client mismatches
    <html lang="en" suppressHydrationWarning>
      <body className={`${_geist.className} font-sans antialiased`} suppressHydrationWarning>
        <div className="flex h-screen bg-background">
          {/* ⚠️ Sidebar likely needs "use client" at its top if it uses hooks */}
          <Sidebar />
          {children}
          <Toaster richColors position="top-right" />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
