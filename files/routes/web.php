<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/ringkasan')->name('home');

// Login: role + username + password. "Publik" never posts here; the login
// page sends public visitors straight to the `publik` route.
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store'])->name('login.store');
});

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

// Internal dashboard: login required for every page.
// Placeholder routes: backend owners swap these for real controllers.
Route::middleware(['auth', 'active'])->group(function () {
    Route::inertia('/ringkasan', 'ringkasan/index')->name('ringkasan');
    Route::inertia('/realisasi-anggaran', 'realisasi-anggaran/index')->name('realisasi-anggaran');
    Route::inertia('/pajak-pbb', 'pajak-pbb/index')->name('pajak-pbb');
    Route::inertia('/aset-daerah', 'aset-daerah/index')->name('aset-daerah');

    // Upload: Admin BKAD and Wilayah/OPD only. Pimpinan → 403.
    Route::middleware('role:admin,wilayah')->group(function () {
        Route::inertia('/admin/impor', 'admin/impor/index')->name('admin.impor');
    });
});

// Public page: no login, 60 requests per minute per IP (see AppServiceProvider).
// Shows only data marked public; never aset or catatan.
Route::middleware('throttle:publik')->group(function () {
    Route::inertia('/publik', 'publik/index')->name('publik');
});
