<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class LowStockController extends Controller
{
    /**
     * GET /api/inventory/low-stock
     * Returns all products where quantity <= reorder_level
     */
    public function lowStock()
    {
        // Use MongoDB $expr to compare fields
        $lowStockProducts = Product::whereRaw([
            '$expr' => ['$lte' => ['$quantity', '$reorder_level']]
        ])->get();

        $data = $lowStockProducts->map(function ($product) {
            $daysUntilStockout = $this->estimateDaysUntilStockout($product);

            return [
                'id' => (string) ($product->_id ?? ''),
                'name' => $product->name ?? 'Unknown',
                'sku' => $product->sku ?? '',
                'category' => $product->category_id ?? 'Uncategorized',
                'currentQuantity' => (int) ($product->quantity ?? 0),
                'reorderLevel' => (int) ($product->reorder_level ?? 0),
                'reorderQuantity' => (int) ($product->reorder_quantity ?? 0),
                'price' => (float) ($product->price ?? 0),
                'daysUntilStockout' => $daysUntilStockout,
            ];
        });

        return response()->json(['low_stock_products' => $data]);
    }

    /**
     * Estimate days until stock runs out based on dummy average daily sales
     */
    private function estimateDaysUntilStockout($product)
    {
        // Random daily sales (replace with real sales logic if available)
        $avgDailySales = rand(1, 10);

        if ($avgDailySales <= 0) return 0;

        return max(1, round(((int) ($product->quantity ?? 0)) / $avgDailySales));
    }

    /**
     * GET /api/inventory/summary
     * Returns summary stats: low stock count, critical items, total reorder value
     */
    public function summary()
    {
        // Count products where quantity <= reorder_level
        $lowStock = Product::whereRaw([
            '$expr' => ['$lte' => ['$quantity', '$reorder_level']]
        ])->count();

        // Critical items: quantity <= 5
        $critical = Product::where('quantity', '<=', 5)->count();

        // Total reorder value of low stock products
        $totalReorderValue = Product::whereRaw([
            '$expr' => ['$lte' => ['$quantity', '$reorder_level']]
        ])->get()->reduce(function ($sum, $p) {
            return $sum + ((int) ($p->reorder_quantity ?? 0) * (float) ($p->price ?? 0));
        }, 0);

        return response()->json([
            'low_stock_count' => $lowStock,
            'critical_items' => $critical,
            'total_reorder_value' => round($totalReorderValue, 2),
        ]);
    }
}
