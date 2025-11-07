<?php

namespace App\Models;

use Jenssegers\Mongodb\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Photo extends Model
{
    use HasFactory;

    protected $connection = 'mongodb';
    protected $collection = 'photos';

    protected $fillable = [
        'filename',
        'data',
        'mime_type',
        'size',
        
    ];
}
