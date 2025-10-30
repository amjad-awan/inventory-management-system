<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Photo;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    // GET /api/categories
    public function index()
    {
        $categories = Category::with('photo')->get();

        // Append base64 photo preview if exists
        $categories->transform(function ($cat) {
            if ($cat->photo) {
                $cat->photo_preview = 'data:' . $cat->photo->mime_type . ';base64,' . $cat->photo->data;
            }
            return $cat;
        });

        return response()->json($categories, 200);
    }

    // POST /api/categories
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name',
            'description' => 'nullable|string',
            'photo' => 'nullable|image|max:5120',
            'photo_id' => 'nullable|string', // for existing photo
        ]);

        $photoId = null;

        // If new photo uploaded, save it first
        if ($request->hasFile('photo')) {
            $file = $request->file('photo');
            $imageData = base64_encode(file_get_contents($file));

            $photo = Photo::create([
                'filename' => $file->getClientOriginalName(),
                'data' => $imageData,
                'mime_type' => $file->getClientMimeType(),
                'size' => $file->getSize(),
            ]);

            $photoId = $photo->_id;
        } elseif ($request->photo_id) {
            $photoId = $request->photo_id;
        }

        $category = Category::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
            'description' => $request->description,
            'photo_id' => $photoId,
        ]);

        return response()->json($category->load('photo'), 201);
    }

    // GET /api/categories/{id}
    public function show($id)
    {
        $category = Category::with('photo')->find($id);
        if (!$category) {
            return response()->json(['message' => 'Category not found'], 404);
        }

        if ($category->photo) {
            $category->photo_preview = 'data:' . $category->photo->mime_type . ';base64,' . $category->photo->data;
        }

        return response()->json($category);
    }

    // PUT /api/categories/{id}
 public function update(Request $request, $id)
{
    $category = Category::find($id);
    if (!$category) {
        return response()->json(['message' => 'Category not found'], 404);
    }

    // Manual uniqueness check (fix for MongoDB)
    $existing = Category::where('name', $request->name)
        ->where('_id', '!=', $id)
        ->first();

    if ($existing) {
        return response()->json([
            'message' => 'The name has already been taken.',
            'errors' => ['name' => ['The name has already been taken.']],
        ], 422);
    }

    $request->validate([
        'name' => 'required|string|max:255',
        'description' => 'nullable|string',
        'photo' => 'nullable|image|max:5120',
        'photo_id' => 'nullable|string',
    ]);

    $photoId = $category->photo_id;

    // Handle new or existing photo
    if ($request->hasFile('photo')) {
        $file = $request->file('photo');
        $imageData = base64_encode(file_get_contents($file));

        $photo = Photo::create([
            'filename' => $file->getClientOriginalName(),
            'data' => $imageData,
            'mime_type' => $file->getClientMimeType(),
            'size' => $file->getSize(),
        ]);

        $photoId = $photo->_id;
    } elseif ($request->photo_id) {
        $photoId = $request->photo_id;
    }

    $category->update([
        'name' => $request->name,
        'slug' => Str::slug($request->name),
        'description' => $request->description,
        'photo_id' => $photoId,
    ]);

    return response()->json($category->load('photo'), 200);
}


    // DELETE /api/categories/{id}
    public function destroy($id)
    {
        $category = Category::find($id);
        if (!$category) {
            return response()->json(['message' => 'Category not found'], 404);
        }

        $category->delete();
        return response()->json(['message' => 'Category deleted successfully'], 200);
    }
}
