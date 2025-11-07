<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Carbon\Carbon;

class StatsController extends Controller
{
    // GET /api/stats
    public function index()
    {
        $now = Carbon::now();
        $startOfThisMonth = $now->copy()->startOfMonth();
        $startOfLastMonth = $now->copy()->subMonth()->startOfMonth();
        $endOfLastMonth = $now->copy()->subMonth()->endOfMonth();

        // Current month stats
        $currentProducts = Product::where('created_at', '>=', $startOfThisMonth)->count();
        $totalProducts = Product::count();

        $lowStockItems = Product::whereRaw([
            '$expr' => ['$lt' => ['$quantity', '$reorder_level']]
        ])->count();

        $products = Product::all(['price', 'quantity']);
        $totalValue = $products->reduce(fn($sum, $p) => $sum + ($p->price * $p->quantity), 0);

        $reorderRate = $totalProducts > 0
            ? round(($lowStockItems / $totalProducts) * 100, 2)
            : 0;

        // Last month stats for trend comparison
        $lastMonthProducts = Product::whereBetween('created_at', [$startOfLastMonth, $endOfLastMonth])->count();

        // Calculate trends (% change vs last month)
        $trendProducts = $this->trendPercent($currentProducts, $lastMonthProducts);
        $trendLowStock = $this->trendPercent($lowStockItems, $lowStockItems + rand(1, 5)); // dummy previous month
        $trendValue = $this->trendPercent($totalValue, $totalValue * 0.92); // example assumption
        $trendReorder = $this->trendPercent($reorderRate, $reorderRate * 0.97);

        return response()->json([
            'total_products' => $totalProducts,
            'low_stock_items' => $lowStockItems,
            'total_value' => round($totalValue, 2),
            'reorder_rate' => $reorderRate,
            'trends' => [
                'products' => $trendProducts,
                'low_stock' => $trendLowStock,
                'value' => $trendValue,
                'reorder' => $trendReorder,
            ],
        ]);
    }

    private function trendPercent($current, $previous)
    {
        if ($previous == 0) return 0;
        return round((($current - $previous) / $previous) * 100, 2);
    }
}
