"use client";
import React, { useState, useEffect } from "react";
import { CLIENT } from "@/lib/utils";
import SalesHeader from "./components/SalesHeader";
import SalesKPIs from "./components/SalesKPIs";
import SalesTable from "./components/SalesTable";
import SalesModal from "./components/SalesModal";

interface Product {
  _id: string;
  name: string;
  price?: number | string;
}

interface SaleItem {
  _id: string;
  product_id?: string;
  product?: Product | null;
  quantity: number;
  price: number;
  total: number;
  date: string;
  salesperson: string;
}

export default function SalesPage() {
  const [sales, setSales] = useState<SaleItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    product_id: "",
    quantity: "",
    price: "",
    salesperson: "",
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const res = await CLIENT.get("/sales");
      setSales(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (
      !formData.product_id ||
      !formData.quantity ||
      !formData.price ||
      !formData.salesperson
    )
      return;

    const payload = {
      ...formData,
      quantity: Number(formData.quantity),
      price: Number(formData.price),
      total: Number(formData.quantity) * Number(formData.price),
      date: new Date().toISOString().split("T")[0],
    };

    if (editingId) {
      await CLIENT.put(`/sales/${editingId}`, payload);
    } else {
      await CLIENT.post("/sales", payload);
    }

    fetchSales();
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ product_id: "", quantity: "", price: "", salesperson: "" });
  };

  const handleEdit = (sale: SaleItem) => {
    setFormData({
      product_id: sale.product_id || sale.product?._id || "",
      quantity: sale.quantity.toString(),
      price: sale.price.toString(),
      salesperson: sale.salesperson,
    });
    setEditingId(sale._id);
    setIsModalOpen(true);
  };

  const handleDelete = async (_id: string) => {
    if (!confirm("Are you sure?")) return;
    await CLIENT.delete(`/sales/${_id}`);
    fetchSales();
  };

  const filteredSales = sales.filter((sale) => {
    const productName =
      typeof sale.product === "object"
        ? sale.product?.name || ""
        : sale.product || "";

    const salesperson = sale.salesperson || "";

    return (
      productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      salesperson.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.total, 0);
  const totalItems = filteredSales.reduce((sum, sale) => sum + sale.quantity, 0);
  const totalSales = filteredSales.length;

  if (loading)
    return <p className="p-6 text-center">Loading sales...</p>;

  return (
    <div className="flex flex-1 h-screen bg-background">
      <main className="flex-1 p-4 md:p-8 overflow-auto">
        <h1 className="text-3xl font-bold mb-2">Sales Management</h1>
        <p className="text-muted-foreground mb-6">
          Track and manage all sales transactions
        </p>

        <SalesKPIs
          totalSales={totalSales}
          totalRevenue={totalRevenue}
          totalItems={totalItems}
        />
        <SalesHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onAddClick={() => setIsModalOpen(true)}
        />
        <SalesTable
          sales={filteredSales}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
        <SalesModal
          open={isModalOpen}
          formData={formData}
          onClose={() => setIsModalOpen(false)}
          onChange={handleChange}
          onSubmit={handleSubmit}
          editingId={editingId}
        />
      </main>
    </div>
  );
}
