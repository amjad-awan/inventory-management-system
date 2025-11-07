<?php

namespace App\Models;

use Jenssegers\Mongodb\Eloquent\Model;
use Jenssegers\Mongodb\Relations\HasMany; // ✅ Import this instead of Laravel's HasMany
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Category extends Model
{
    use HasFactory;

    protected $connection = 'mongodb';
    protected $collection = 'categories';

    protected $fillable = [
        'name',
        'slug',
        'description',
        'photo_id',
    ];

    // Relation to Photo
    public function photo()
    {
        return $this->belongsTo(Photo::class, 'photo_id');
    }

    // ✅ Fixed relationship
    public function products(): HasMany
    {
        return $this->hasMany(Product::class, 'category_id');
    }
}
