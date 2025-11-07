"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { CLIENT } from "@/lib/utils";
import { toast } from "sonner";

interface Category {
  _id: string;
  name: string;
}

interface Product {
  _id?: string;
  name: string;
  sku: string;
  category: string;
  quantity: number | string;
  reorderLevel: number | string | undefined;
  reorder_level?: number | string | undefined;
  price: number | string;
}

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  productToEdit?: Product | null | undefined;
  onSave?: () => void; // refetch after saving
}

export default function ProductModal({
  isOpen,
  onClose,
  productToEdit,
  onSave,
}: ProductModalProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [photoFile, setPhotoFile] = useState<File | null>(null); // 👈 new state for photo
  const [formData, setFormData] = useState<Product>({
    name: "",
    sku: "",
    category: "",
    quantity: "",
    reorderLevel: "",
    price: "",
  });

  // load categories
  useEffect(() => {
    if (!isOpen) return;
    const fetchCategories = async () => {
      try {
        const res = await CLIENT.get("/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, [isOpen]);

  // populate fields when editing
  useEffect(() => {
    if (productToEdit) {
      setFormData({
        name: productToEdit.name,
        sku: productToEdit.sku,
        category: productToEdit.category,
        quantity: productToEdit.quantity,
        reorderLevel: productToEdit.reorderLevel || productToEdit.reorder_level,
        price: productToEdit.price,
        _id: productToEdit._id,
      });
    } else {
      setFormData({
        name: "",
        sku: "",
        category: "",
        quantity: "",
        reorderLevel: "",
        price: "",
      });
      setPhotoFile(null);
    }
  }, [productToEdit]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ handle form submit with photo upload
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("sku", formData.sku);
    data.append("category_id", formData.category);
    data.append("quantity", String(formData.quantity));
    data.append("reorder_level", String(formData.reorderLevel));
    data.append("price", String(formData.price));

    if (photoFile) data.append("photo", photoFile); // 👈 attach file if selected

    const isEdit = !!productToEdit?._id;
    const url = isEdit ? `/products/${productToEdit._id}` : "/products";
    const method = isEdit ? CLIENT.put : CLIENT.post;
    const successMsg = isEdit
      ? "Product updated successfully!"
      : "Product added successfully!";
    const errorMsg = isEdit
      ? "Failed to update product."
      : "Failed to add product.";

    try {
      const res = await method(url, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success(res.data.message || successMsg);
      onSave?.();
      onClose();
    } catch (err: any) {
      console.error("Error saving product:", err?.response?.data?.message);
      toast.error(err?.response?.data?.message || errorMsg);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-card border border-border">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">
            {productToEdit ? "Edit Product" : "Add New Product"}
          </h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Product Name
            </label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* SKU */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              SKU
            </label>
            <Input
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none"
              required
            >
              <option value="">Select category</option>
              {loading ? (
                <option disabled>Loading...</option>
              ) : (
                categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Quantity & Reorder Level */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Quantity
              </label>
              <Input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Reorder Level
              </label>
              <Input
                type="number"
                name="reorderLevel"
                value={formData.reorderLevel}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Price
            </label>
            <Input
              type="number"
              step="0.01"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          {/* ✅ Photo Upload */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Product Photo
            </label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
            />
            {photoFile && (
              <p className="text-sm text-muted-foreground mt-1">
                Selected: {photoFile.name}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {productToEdit ? "Update Product" : "Add Product"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
