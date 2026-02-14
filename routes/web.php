<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RecommendationController;

Route::get('/', [RecommendationController::class, 'index']);

Route::post('/recommend', [RecommendationController::class, 'recommend'])->name('recommend');
