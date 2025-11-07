"use client"

import { CLIENT } from "@/lib/utils"
import { useState, useEffect, useRef } from "react"

interface Product {
  _id: string
  name: string
  sku: string
  price: number
  category?: { name: string }
}

interface Props {
  query: string
  onSelect: (product: Product) => void
}

export default function SearchDropdown({ query, onSelect }: Props) {
  const [results, setResults] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [visible, setVisible] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // --- Fetch products ---
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setVisible(false)
      return
    }

    const delayDebounce = setTimeout(async () => {
      try {
        setLoading(true)
        const res = await CLIENT.get(`/products/search?q=${query}`)
        setResults(res.data)
        setVisible(true)
      } catch (err) {
        console.error("Search failed:", err)
      } finally {
        setLoading(false)
      }
    }, 400)

    return () => clearTimeout(delayDebounce)
  }, [query])

  // --- Hide dropdown on outside click ---
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setVisible(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  if (!visible) return null

  return (
    <div
      ref={dropdownRef}
      className="absolute left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 mt-1 max-h-72 overflow-y-auto animate-in fade-in slide-in-from-top-1"
    >
      {loading && (
        <p className="text-sm text-center text-gray-500 py-2">Searching...</p>
      )}

      {!loading && results.length === 0 && (
        <p className="text-sm text-center text-gray-500 py-2">No products found</p>
      )}

      {!loading &&
        results.map((product) => (
          <div
            key={product._id}
            onClick={() => {
              onSelect(product)
              setVisible(false)
            }}
            className="p-3 cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <p className="font-medium text-gray-800">{product.name}</p>
            <p className="text-xs text-gray-500">
              SKU: {product.sku} | {product.category?.name ?? "Uncategorized"}
            </p>
          </div>
        ))}
    </div>
  )
}
