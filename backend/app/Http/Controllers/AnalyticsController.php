<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Sale;
use App\Models\Category;
use Carbon\Carbon;
use Illuminate\Http\Request;

class AnalyticsController extends Controller
{
    // GET /api/analytics/summary
    public function summary()
    {
        $totalRevenue = Sale::sum('total');
        $totalOrders = Sale::count();
        $avgOrderValue = $totalOrders > 0 ? $totalRevenue / $totalOrders : 0;

        $totalProducts = Product::count();
        $inventoryTurnover = $totalProducts > 0 ? round($totalOrders / max($totalProducts, 1), 2) : 0;

        return response()->json([
            'total_revenue' => round($totalRevenue, 2),
            'total_orders' => $totalOrders,
            'avg_order_value' => round($avgOrderValue, 2),
            'inventory_turnover' => $inventoryTurnover,
            'trends' => [
                'revenue' => '+12.5%',
                'orders' => '+8.2%',
                'avg_order_value' => '-2.1%',
                'inventory_turnover' => '+5.3%',
            ],
        ]);
    }

    // GET /api/analytics/monthly
public function monthly()
{
    $months = collect(range(0, 5))->map(function ($i) {
        $month = Carbon::now()->subMonths($i);

        // Start and end of month
        $start = $month->copy()->startOfMonth()->format('Y-m-d');
        $end = $month->copy()->endOfMonth()->format('Y-m-d');

        // Query MongoDB using string-based date comparisons
        $sales = Sale::where('date', '>=', $start)
            ->where('date', '<=', $end)
            ->get();

        return [
            'month' => $month->format('M'),
            'sales' => $sales->sum('quantity'),
            'revenue' => $sales->sum('total'),
        ];
    });

    return response()->json($months->reverse()->values());
}


    // GET /api/analytics/categories
    public function categories()
    {
        $categories = Category::with('products')->get();
        $totalSales = Sale::sum('total') ?: 1;

        $data = $categories->map(function ($cat) use ($totalSales) {
            $productIds = $cat->products->pluck('_id');
            $sales = Sale::whereIn('product_id', $productIds)->sum('total');

            return [
                'name' => $cat->name,
                'value' => round(($sales / $totalSales) * 100, 2),
                'fill' => fake()->randomElement(['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b']),
            ];
        });

        return response()->json($data);
    }

    // GET /api/analytics/top-products
public function topProducts()
{
    $currentMonth = now()->month;
    $previousMonth = now()->subMonth()->month;
    $currentYear = now()->year;
    $previousYear = now()->subMonth()->year;

    $currentMonthSales = Sale::raw(function($collection) use ($currentMonth, $currentYear) {
        return $collection->aggregate([
            [
                '$addFields' => [
                    'dateObj' => ['$toDate' => '$date']
                ]
            ],
            [
                '$match' => [
                    '$expr' => [
                        '$and' => [
                            ['$eq' => [['$month' => '$dateObj'], $currentMonth]],
                            ['$eq' => [['$year' => '$dateObj'], $currentYear]]
                        ]
                    ]
                ]
            ],
            [
                '$group' => [
                    '_id' => '$product_id',
                    'totalRevenue' => ['$sum' => '$total'],
                    'totalUnits' => ['$sum' => '$quantity']
                ]
            ]
        ]);
    });

    // Previous month sales
    $previousMonthSales = Sale::raw(function($collection) use ($previousMonth, $previousYear) {
        return $collection->aggregate([
            [
                '$addFields' => [
                    'dateObj' => ['$toDate' => '$date']
                ]
            ],
            [
                '$match' => [
                    '$expr' => [
                        '$and' => [
                            ['$eq' => [['$month' => '$dateObj'], $previousMonth]],
                            ['$eq' => [['$year' => '$dateObj'], $previousYear]]
                        ]
                    ]
                ]
            ],
            [
                '$group' => [
                    '_id' => '$product_id',
                    'totalRevenue' => ['$sum' => '$total']
                ]
            ]
        ]);
    });

    // Map & calculate growth
    $currentMonthData = collect($currentMonthSales)->keyBy('_id');
    $previousMonthData = collect($previousMonthSales)->keyBy('_id');

    $data = $currentMonthData->map(function ($item, $productId) use ($previousMonthData) {
        $product = Product::find($productId);
        $currentRevenue = $item->totalRevenue ?? 0;
        $previousRevenue = $previousMonthData[$productId]->totalRevenue ?? 0;

        $growth = 0;
        if ($previousRevenue > 0) {
            $growth = (($currentRevenue - $previousRevenue) / $previousRevenue) * 100;
        }

        return [
            'name' => $product->name ?? 'Unknown',
            'sales' => $item->totalUnits ?? 0,
            'revenue' => $currentRevenue,
            'growth' => ($growth >= 0 ? '+' : '') . round($growth, 2) . '%',
        ];
    })->sortByDesc('revenue')->take(5)->values();

    return response()->json($data);
}



    // GET /api/analytics/all
    public function all()
    {
        return response()->json([
            'summary' => $this->summary()->original,
            'monthly' => $this->monthly()->original,
            'categories' => $this->categories()->original,
            'top_products' => $this->topProducts()->original,
        ]);
    }
}
