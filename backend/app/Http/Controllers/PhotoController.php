<?php

namespace App\Http\Controllers;

use App\Models\Photo;
use Illuminate\Http\Request;

class PhotoController extends Controller
{
    // GET /api/photos
    public function index()
    {
        return response()->json(Photo::all(), 200);
    }

    // POST /api/photos (upload and store directly in DB)
    public function store(Request $request)
    {
        $request->validate([
            'photo' => 'required|image|max:5120', // max 5MB
        ]);

        $file = $request->file('photo');
        $imageData = base64_encode(file_get_contents($file));

        $photo = Photo::create([
            'filename' => $file->getClientOriginalName(),
            'data' => $imageData, // stored directly in DB
            'mime_type' => $file->getClientMimeType(),
            'size' => $file->getSize(),
        ]);

        return response()->json($photo, 201);
    }

    // GET /api/photos/{id}
    // public function show($id)
    // {
    //     $photo = Photo::find($id);

    //     if (!$photo) {
    //         return response()->json(['message' => 'Photo not found'], 404);
    //     }

    //     // Return Base64 data as a viewable URL
    //     return response()->json([
    //         'id' => $photo->id,
    //         'filename' => $photo->filename,
    //         'mime_type' => $photo->mime_type,
    //         'size' => $photo->size,
    //         'base64' => 'data:' . $photo->mime_type . ';base64,' . $photo->data,
    //     ]);
    // }

    // GET /api/photos/{id}
public function show($id)
{
    $photo = Photo::find($id);

    if (!$photo) {
        return response()->json(['message' => 'Photo not found'], 404);
    }

    // Return actual image bytes, not JSON
    return response(base64_decode($photo->data))
        ->header('Content-Type', $photo->mime_type)
        ->header('Cache-Control', 'public, max-age=31536000');
}


    // DELETE /api/photos/{id}
    public function destroy($id)
    {
        $photo = Photo::find($id);
        if (!$photo) {
            return response()->json(['message' => 'Photo not found'], 404);
        }

        $photo->delete();

        return response()->json(['message' => 'Photo deleted successfully'], 200);
    }
}
