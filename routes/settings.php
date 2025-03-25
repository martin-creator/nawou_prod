<?php

use App\Http\Controllers\Settings\PasswordController;
use App\Http\Controllers\Settings\ProfileController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware('auth')->group(function () {
    Route::redirect('settings', 'settings/profile');

    Route::get('/panel/settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/panel/settings/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/panel/settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/panel/settings/password', [PasswordController::class, 'edit'])->name('password.edit');
    Route::put('/panel/settings/password', [PasswordController::class, 'update'])->name('password.update');

    Route::get('/panel/settings/appearance', function () {
        return Inertia::render('settings/appearance');
    })->name('appearance');
});
