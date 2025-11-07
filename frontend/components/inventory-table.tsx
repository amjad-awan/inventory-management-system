"use client";

import { useState, useEffect } from "react";
import { Edit2, Trash2, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CLIENT } from "@/lib/utils";
import ProductModal from "./add-product-modal";

interface Product {
  _id: string;
  name: string;
  sku: string;
  category: any;
  quantity: number | string;
  reorderLevel: number | string;
  price: any;
  photo_id: string;
}

export default function InventoryTable({
  searchQuery,
}: {
  searchQuery: string;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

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

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await CLIENT.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
  };

  const handleCloseModal = () => {
    setEditingProduct(null);
  };

  const handleSave = () => {
    fetchProducts();
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading)
    return <p className="p-6 text-center text-muted-foreground">Loading...</p>;

  return (
    <>
      <Card className="bg-card border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Product Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Product Image
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  SKU
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Quantity
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr
                  key={product._id}
                  className="border-b border-border hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-foreground font-medium">
                    {product?.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground font-medium">
                    {product?.photo_id ? (
                      <img
                        src={`${process.env.NEXT_PUBLIC_BASE_URI}/photos/${product.photo_id}`}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-md border"
                      />
                    ) : (
                      <span className="text-gray-400 italic">No Image</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {product?.sku}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {product?.category?.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground">
                    {product?.quantity}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground font-medium">
                    ${Number(product?.price || 0).toFixed(2)}
                  </td>{" "}
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleEdit(product)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:text-destructive"
                        onClick={() => handleDelete(product._id)}
                      >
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
            <p className="text-muted-foreground">
              No products found matching your search.
            </p>
          </div>
        )}
      </Card>
      <ProductModal
        isOpen={!!editingProduct}
        onClose={handleCloseModal}
        productToEdit={editingProduct}
        onSave={handleSave}
      />
    </>
  );
}
