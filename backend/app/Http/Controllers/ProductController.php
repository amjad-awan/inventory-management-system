<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use App\Models\Photo;

class ProductController extends Controller
{
    // GET /api/products
   // GET /api/products
public function index()
{
    $products = Product::with([
        'category' => function ($query) {
            $query->select('_id', 'name', 'photo_id');
        }
    ])->get(['_id', 'name', 'sku', 'category_id', 'quantity', 'reorder_level', 'price', 'description', 'photo_id']);

    return response()->json($products, 200);
}


    // POST /api/products
  public function store(Request $request)
{
    $request->validate([
        'name'          => 'required|string|max:255',
        'sku'           => 'required|string|max:100|unique:products,sku',
        'category_id'   => 'required|string|exists:categories,_id',
        'quantity'      => 'required|numeric|min:0',
        'reorder_level' => 'nullable|numeric|min:0',
        'price'         => 'required|numeric|min:0',
        'description'   => 'nullable|string',
        'photo'         => 'nullable|file|mimes:jpg,jpeg,png,webp|max:2048',
    ]);

    $photoId = null;

    // ✅ Handle photo upload (if provided)
    if ($request->hasFile('photo')) {
        $file = $request->file('photo');

        $photo = Photo::create([
            'filename'   => $file->getClientOriginalName(),
            'mime_type'  => $file->getMimeType(),
            'data'       => base64_encode(file_get_contents($file->getRealPath())),
        ]);

        $photoId = $photo->_id;
    }

    // ✅ Create product record
    $product = Product::create([
        'name'          => $request->name,
        'sku'           => $request->sku,
        'category_id'   => $request->category_id,
        'quantity'      => $request->quantity,
        'reorder_level' => $request->reorder_level,
        'price'         => $request->price,
        'description'   => $request->description,
        'photo_id'      => $photoId, // link uploaded photo
    ]);

    return response()->json($product->load('category'), 201);
}

    // GET /api/products/{id}
    public function show($id)
    {
        $product = Product::with('category')->find($id);
        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }
        return response()->json($product, 200);
    }

    // PUT /api/products/{id}
 public function update(Request $request, $id)
{
    $product = Product::find($id);
    if (!$product) {
        return response()->json(['message' => 'Product not found'], 404);
    }

    $request->validate([
        'name'          => 'required|string|max:255',
        'sku'           => 'required|string|max:100|unique:products,sku,' . $id . ',_id',
        'category_id'   => 'required|string|exists:categories,_id',
        'quantity'      => 'required|numeric|min:0',
        'reorder_level' => 'nullable|numeric|min:0',
        'price'         => 'required|numeric|min:0',
        'description'   => 'nullable|string',
    ]);

    $product->update([
        'name'          => $request->name,
        'sku'           => $request->sku,
        'category_id'   => $request->category_id,
        'quantity'      => $request->quantity,
        'reorder_level' => $request->reorder_level,
        'price'         => $request->price,
        'description'   => $request->description,
    ]);

    return response()->json($product->load('category'), 200);
}


    // DELETE /api/products/{id}
    public function destroy($id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        $product->delete();
        return response()->json(['message' => 'Product deleted successfully'], 200);
    }

public function search(Request $request)
{
    $query = $request->query('q', '');

    if (empty($query)) {
        return response()->json([], 200);
    }

    $products = Product::with('category')
        ->where('name', 'LIKE', "%{$query}%")
        ->orWhere('sku', 'LIKE', "%{$query}%")
        ->limit(10)
        ->get();

    if ($products->isEmpty()) {
        return response()->json([], 200); // <-- return empty array, not an error
    }

    return response()->json($products, 200);
}


}


