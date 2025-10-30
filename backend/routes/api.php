<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\PhotoController;

Route::apiResource('media', MediaController::class);

Route::apiResource('categories', CategoryController::class);


Route::apiResource('photos', PhotoController::class);

