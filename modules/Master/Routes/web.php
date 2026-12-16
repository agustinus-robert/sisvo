<?php

use Illuminate\Support\Facades\Route;
use Modules\Master\App\Http\Controllers\CategoryController;


Route::middleware('web')
    ->prefix('master')
    ->as('master.')
    ->group(function () {
        Route::resource('category', CategoryController::class);
    });