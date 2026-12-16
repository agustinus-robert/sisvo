<?php

use Illuminate\Support\Facades\Route;
use Modules\Master\App\Http\Controllers\CategoryController;
use Modules\Master\App\Http\Controllers\VideoController;


Route::middleware('web')
    ->prefix('master')
    ->as('master.')
    ->group(function () {
        Route::resource('category', CategoryController::class);
        Route::resource('video', VideoController::class);

        Route::post('video/{video}/upload', [VideoController::class, 'upload'])
            ->name('video.upload');

        Route::post('video/{video}/complete-upload', [VideoController::class, 'completeUpload'])
            ->name('video.complete-upload');
    });