import ProductCard from "./ProductCard"

interface Props {
  products: any[]
}

export default function ProductSection({ products }: Props) {
  const criticalItems = products.filter((p) => p.daysUntilStockout <= 3)
  const warningItems = products.filter((p) => p.daysUntilStockout > 3)

  if (products.length === 0) {
    return (
      <p className="text-muted-foreground text-center">No low stock items found.</p>
    )
  }

  return (
    <>
      {criticalItems.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">🔴 Critical - Order Immediately</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {criticalItems.map((p) => (
              <ProductCard key={p.id} product={p} variant="critical" />
            ))}
          </div>
        </section>
      )}

      {warningItems.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">⚠️ Warning - Plan Reorder</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {warningItems.map((p) => (
              <ProductCard key={p.id} product={p} variant="warning" />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
