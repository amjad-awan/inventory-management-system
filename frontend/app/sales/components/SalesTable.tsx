"use client";
import { Edit2, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Product {
  _id?: string;
  name?: string;
  price?: number | string;
}

interface SaleItem {
  _id: string;
  product?: Product | string | null;
  quantity: number;
  price: number;
  total: number;
  date: string;
  salesperson: string;
}

interface Props {
  sales: SaleItem[];
  onEdit: (sale: SaleItem) => void;
  onDelete: (_id: string) => void;
}

export default function SalesTable({ sales, onEdit, onDelete }: any) {
  return (
    <Card className="bg-card border border-border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Product</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Quantity</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Unit Price</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Total</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Salesperson</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sales.length > 0 ? (
              sales.map((sale:SaleItem) => {
                // Handle product name display (supports string, object, or null)
                const productName =
                  typeof sale.product === "object"
                    ? sale.product?.name || "N/A"
                    : sale.product || "N/A";

                return (
                  <tr
                    key={sale._id}
                    className="border-b border-border hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm">{productName}</td>
                    <td className="px-6 py-4 text-sm">{sale.quantity}</td>
                    <td className="px-6 py-4 text-sm">
                      ${Number(sale.price).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-green-600">
                      ${Number(sale.total).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-sm">{sale.salesperson}</td>
                    <td className="px-6 py-4 text-sm">{sale.date}</td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button onClick={() => onEdit(sale)} title="Edit sale">
                        <Edit2 className="w-4 h-4 text-muted-foreground hover:text-blue-600" />
                      </button>
                      <button
                        onClick={() => onDelete(sale._id)}
                        title="Delete sale"
                      >
                        <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-600" />
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-8 text-center text-muted-foreground"
                >
                  No sales found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
