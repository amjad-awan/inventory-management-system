<?php

namespace App\Services;

use App\Models\Media;
use Illuminate\Http\Request;

class MediaService
{
    public function getAll()
    {
        return Media::all();
    }

    public function getById($id)
    {
        return Media::find($id);
    }

    public function create(Request $request)
    {
        $media = new Media();
        $media->title = $request->title;
        $media->description = $request->description;

        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $media->file_type = $file->getClientMimeType();
            $media->file_data = base64_encode(file_get_contents($file));
        }

        $media->save();
        return $media;
    }

    public function update(Request $request, $id)
    {
        $media = Media::find($id);
        if (!$media) {
            return null;
        }

        $media->title = $request->title;
        $media->description = $request->description;

        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $media->file_type = $file->getClientMimeType();
            $media->file_data = base64_encode(file_get_contents($file));
        }

        $media->save();
        return $media;
    }

    public function delete($id)
    {
        $media = Media::find($id);
        if (!$media) {
            return false;
        }

        $media->delete();
        return true;
    }
}
