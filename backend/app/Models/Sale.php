<?php

namespace App\Models;

use Jenssegers\Mongodb\Eloquent\Model;

class Sale extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'sales';

    protected $fillable = [
        'product_id',
        'quantity',
        'price',
        'total',
        'date',
        'salesperson',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class, 'product_id');
    }
}
