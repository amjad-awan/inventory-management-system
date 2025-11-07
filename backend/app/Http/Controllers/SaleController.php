<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Sale;
use App\Models\Product;

class SaleController extends Controller
{
    // ✅ Get all sales with product details
    public function index()
    {
        $sales = Sale::with('product')->orderBy('date', 'desc')->get();
        return response()->json($sales);
    }

    // ✅ Create a new sale
    public function store(Request $request)
    {
        $request->validate([
            'product_id'   => 'required|string',
            'quantity'     => 'required|numeric|min:1',
            'price'        => 'required|numeric|min:0',
            'salesperson'  => 'required|string',
        ]);

        $product = Product::find($request->product_id);
        if (!$product) {
            return response()->json(['message' => 'Invalid product selected'], 404);
        }

        // Ensure stock is enough
        $currentQuantity = (int) $product->quantity;
        if ($request->quantity > $currentQuantity) {
            return response()->json([
                'message' => 'Not enough stock available',
                'available_quantity' => $currentQuantity
            ], 400);
        }

        // Create sale
        $sale = Sale::create([
            'product_id'  => $request->product_id,
            'quantity'    => $request->quantity,
            'price'       => $request->price,
            'total'       => $request->quantity * $request->price,
            'salesperson' => $request->salesperson,
            'date'        => now()->toDateString(),
        ]);

        // Decrease product quantity
        $product->quantity = max(0, $currentQuantity - (int) $request->quantity);
        $product->save();

        $sale->load('product');

        return response()->json($sale, 201);
    }

    // ✅ Update a sale
    public function update(Request $request, $id)
    {
        $sale = Sale::findOrFail($id);

        $request->validate([
            'product_id'   => 'required|string',
            'quantity'     => 'required|numeric|min:1',
            'price'        => 'required|numeric|min:0',
            'salesperson'  => 'required|string',
        ]);

        $product = Product::find($request->product_id);
        if (!$product) {
            return response()->json(['message' => 'Invalid product selected'], 404);
        }

        // Adjust stock: add old sale quantity back, then subtract new quantity
        $newStock = ((int) $product->quantity) + ((int) $sale->quantity) - ((int) $request->quantity);
        if ($newStock < 0) {
            return response()->json([
                'message' => 'Not enough stock available to update sale',
                'available_quantity' => ((int) $product->quantity) + ((int) $sale->quantity)
            ], 400);
        }

        $product->quantity = $newStock;
        $product->save();

        $sale->update([
            'product_id'  => $request->product_id,
            'quantity'    => $request->quantity,
            'price'       => $request->price,
            'total'       => $request->quantity * $request->price,
            'salesperson' => $request->salesperson,
        ]);

        $sale->load('product');

        return response()->json($sale);
    }

    // ✅ Delete a sale
    public function destroy($id)
    {
        $sale = Sale::findOrFail($id);

        // Restore product quantity
        $product = Product::find($sale->product_id);
        if ($product) {
            $product->quantity = ((int) $product->quantity) + ((int) $sale->quantity);
            $product->save();
        }

        $sale->delete();

        return response()->json(['message' => 'Sale deleted successfully']);
    }

    // ✅ Show a single sale with product details
    public function show($id)
    {
        $sale = Sale::with('product')->findOrFail($id);
        return response()->json($sale);
    }
}
