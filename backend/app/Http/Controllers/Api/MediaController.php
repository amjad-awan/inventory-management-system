<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\MediaService;
use Illuminate\Http\Request;

class MediaController extends Controller
{
    protected $mediaService;

    public function __construct(MediaService $mediaService)
    {
        $this->mediaService = $mediaService;
    }

    public function index()
    {
        return response()->json($this->mediaService->getAll());
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'title' => 'required|string',
                'description' => 'nullable|string',
                'file' => 'nullable|file|mimes:jpg,jpeg,png|max:20480',
            ]);

            $media = $this->mediaService->create($request);

            return response()->json([
                'message' => 'Media created successfully',
                'data' => $media,
            ], 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function show($id)
    {
        $media = $this->mediaService->getById($id);
        return $media
            ? response()->json($media)
            : response()->json(['message' => 'Not found'], 404);
    }

    public function update(Request $request, $id)
    {
        try {
            $request->validate([
                'title' => 'required|string',
                'description' => 'nullable|string',
                'file' => 'nullable|file|mimes:jpg,jpeg,png|max:20480',
            ]);

            $media = $this->mediaService->update($request, $id);
            if (!$media) {
                return response()->json(['message' => 'Not found'], 404);
            }

            return response()->json([
                'message' => 'Media updated successfully',
                'data' => $media,
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function destroy($id)
    {
        $deleted = $this->mediaService->delete($id);
        return $deleted
            ? response()->json(['message' => 'Deleted'])
            : response()->json(['message' => 'Not found'], 404);
    }
}
