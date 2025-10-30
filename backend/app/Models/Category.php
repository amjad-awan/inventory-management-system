<?php

namespace App\Models;

use Jenssegers\Mongodb\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Category extends Model
{
    use HasFactory;

    protected $connection = 'mongodb';

    protected $fillable = [
        'name',
        'slug',
        'description',
        'photo_id', // 👈 new field
    ];

    // Relation to Photo
    public function photo()
    {
        return $this->belongsTo(Photo::class, 'photo_id');
    }
}
