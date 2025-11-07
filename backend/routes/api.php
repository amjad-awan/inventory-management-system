<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\PhotoController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\StatsController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\SaleController;
use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\LowStockController;




Route::apiResource('media', MediaController::class);

Route::apiResource('categories', CategoryController::class);
Route::get('/products/search', [ProductController::class, 'search']);
Route::apiResource('products', ProductController::class);
Route::apiResource('photos', PhotoController::class);

Route::get('/stats', [StatsController::class, 'index']);

Route::apiResource('orders', OrderController::class);

Route::get('/sales', [SaleController::class, 'index']);
Route::get('/sales/{id}', [SaleController::class, 'show']);
Route::post('/sales', [SaleController::class, 'store']);
Route::put('/sales/{id}', [SaleController::class, 'update']);
Route::delete('/sales/{id}', [SaleController::class, 'destroy']);




Route::prefix('analytics')->group(function () {
    Route::get('/summary', [AnalyticsController::class, 'summary']);
    Route::get('/monthly', [AnalyticsController::class, 'monthly']);
    Route::get('/categories', [AnalyticsController::class, 'categories']);
    Route::get('/top-products', [AnalyticsController::class, 'topProducts']);
    Route::get('/all', [AnalyticsController::class, 'all']); // optional unified endpoint
});


Route::get('/inventory/low-stock', [LowStockController::class, 'lowStock']);
Route::get('/inventory/summary', [LowStockController::class, 'summary']);




