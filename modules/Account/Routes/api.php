<?php

use Illuminate\Support\Facades\Route;
use Modules\Account\App\Http\Controllers\Api\AccountController;
use Modules\Account\App\Http\Controllers\Api\AuthController;


Route::post('/login-api', [AuthController::class, 'login']);
Route::prefix('account')
    ->middleware('auth:api')
    ->group(function () {
        Route::get('/account-api', [AccountController::class, 'index']);
    });