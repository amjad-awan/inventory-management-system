"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { CLIENT } from "@/lib/utils"; // axios instance

interface Product {
  _id: string;
  name: string;
  price: number;
}

interface Props {
  open: boolean;
  formData: any;
  onClose: () => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: () => void;
  editingId: string | null;
}

export default function SalesModal({
  open,
  formData,
  onClose,
  onChange,
  onSubmit,
  editingId,
}: any) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (open) fetchProducts();
  }, [open]);

  const fetchProducts = async () => {
    try {
      const res = await CLIENT.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Custom handler for product change to auto-fill price
  const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedProductId = e.target.value;
    const selectedProduct = products.find((p) => p._id === selectedProductId);

    // Pass change event for product_id
    onChange(e);

    // If product exists, manually set price field
    if (selectedProduct) {
      const syntheticEvent = {
        target: { name: "price", value: selectedProduct.price },
      } as any;
      onChange(syntheticEvent);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-card border border-border">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold">
            {editingId ? "Edit Sale" : "Add New Sale"}
          </h2>
          <button onClick={onClose} className="text-lg font-semibold">
            ✕
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          className="p-6 space-y-4"
        >
          {/* Product Select */}
          <div>
            <label className="block text-sm mb-1 font-medium">
              Select Product
            </label>
            <select
              name="product_id"
              value={formData.product_id || ""}
              onChange={handleProductChange}
              className="w-full px-3 py-2 border rounded-lg"
              required
            >
              <option value="">-- Select a Product --</option>
              {loading ? (
                <option>Loading products...</option>
              ) : products.length > 0 ? (
                products.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name} (${p.price})
                  </option>
                ))
              ) : (
                <option disabled>No products found</option>
              )}
            </select>
          </div>

          {/* Quantity and Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1 font-medium">Quantity</label>
              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1 font-medium">Unit Price</label>
              <input
                type="number"
                name="price"
                placeholder="Unit Price"
                step="0.01"
                value={formData.price}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg"
                required
                readOnly
              />
            </div>
          </div>

          {/* Salesperson */}
          <div>
            <label className="block text-sm mb-1 font-medium">Salesperson</label>
            <input
              type="text"
              name="salesperson"
              placeholder="Salesperson"
              value={formData.salesperson}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 cursor-pointer  px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 cursor-pointer px-4 py-2 bg-primary text-white rounded-lg"
            >
              {editingId ? "Update Sale" : "Add Sale"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
