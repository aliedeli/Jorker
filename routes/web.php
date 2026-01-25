<?php

use App\Controllers\HomeController;
use Sectheater\Http\Response;
use Sectheater\Http\Route;

Route::get("/", [HomeController::class,"index"]);
Route::get("/login", [HomeController::class,"login"]);
Route::get("/users", [HomeController::class,"users"]);
Route::get("/products", [HomeController::class,'Products']);
Route::get('/category', [HomeController::class,'category']);
Route::get('/supplier', [HomeController::class,'Supplier']);
Route::get('/customers', [HomeController::class,'Customers']);
Route::get('/orders', [HomeController::class,'Orders']);
Route::get('/employees',[HomeController::class,'Employees']);
Route::get('/p',[HomeController::class , 'p']);
Route::get('/warehouses',[HomeController::class,'Warehouses']);
Route::get('/report',[HomeController::class,'Report']);
Route::post("/post", function()
{
    return app()->post->resolve();
});
