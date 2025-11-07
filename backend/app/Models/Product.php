<?php
namespace App\Models;

use Jenssegers\Mongodb\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    use HasFactory;

    protected $connection = 'mongodb';

    protected $fillable = [
        'name',
        'sku',
        'category_id',
        'quantity',
        'reorder_level',
        'price',
        'description',
        'photo_id',
        'reorder_quantity',
    ];

    // ✅ Cast numeric fields
    protected $casts = [
        'quantity'       => 'integer',
        'reorder_level'  => 'integer',
        'reorder_quantity'=> 'integer',
        'price'          => 'float',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function photo()
    {
        return $this->belongsTo(Photo::class, 'photo_id');
    }
}
