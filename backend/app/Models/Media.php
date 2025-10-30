<?php

namespace App\Models;

use Jenssegers\Mongodb\Eloquent\Model;

class Media extends Model
{
    protected $collection = 'media';
    protected $connection = 'mongodb';
    protected $fillable = ['title', 'description', 'image'];
}
