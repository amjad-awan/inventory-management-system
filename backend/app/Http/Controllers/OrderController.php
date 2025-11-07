<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;

class OrderController extends Controller
{
    // List all orders with related product and user
    public function index()
    {
        $orders = Order::with(['product', 'user'])->get();

        // Transform for frontend
        $data = $orders->map(function($order) {
            return [
                'id' => (string) $order->_id,
                'status' => $order->status,
                'total' => $order->quantity * ($order->product->price ?? 0),
                'items' => [
                    [
                        'name' => $order->product->name ?? 'N/A',
                        'quantity' => $order->quantity,
                        'price' => $order->product->price ?? 0,
                    ]
                ],
                'user' => $order->user ? $order->user->name : 'Guest',
                'created_at' => $order->created_at->toDateTimeString(),
            ];
        });

        return response()->json($data);
    }
}
