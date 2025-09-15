<?php

use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\PickupRequestController;
use App\Http\Controllers\QrScanController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// QR scan route (public access for kiosks)
Route::post('/employee/scan', [QrScanController::class, 'store'])->name('employee.scan');

// Pickup request routes (public access for kiosks)
Route::post('/pickup-requests', [PickupRequestController::class, 'store'])->name('pickup-requests.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // Employee management (admin only)
    Route::resource('employees', EmployeeController::class);
    
    // Pickup request management (admin only)
    Route::get('/pickup-requests', [PickupRequestController::class, 'index'])->name('pickup-requests.index');
    Route::get('/pickup-requests/pending', function() { 
        return app(PickupRequestController::class)->index(request()->merge(['pending' => true])); 
    })->name('pickup-requests.pending');
    Route::patch('/pickup-requests/{pickupRequest}/verify', [PickupRequestController::class, 'update'])->name('pickup-requests.verify');
    Route::delete('/pickup-requests/{pickupRequest}', [PickupRequestController::class, 'destroy'])->name('pickup-requests.cancel');
    Route::get('/pickup-requests/download', [PickupRequestController::class, 'show'])->name('pickup-requests.download');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
