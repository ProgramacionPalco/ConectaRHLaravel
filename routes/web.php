<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\DocumentoController;
use App\Http\Controllers\ComprobantesController;
use App\Http\Controllers\ContactosController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {

    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('/documentos', function () {
        return Inertia::render('documentos');
    })->name('documentos');

    Route::get('/recibos', function () {
        return Inertia::render('recibos');
    })->name('recibos');

    Route::get('/verDocumento/{id}', [DocumentoController::class, 'verDocumento'])
        ->name('verDocumento');

    Route::get('contar-documentos', [DocumentoController::class, 'contarDocumentos'])
        ->name('contar.documentos');

    Route::get('documentosEmpleado', [DocumentoController::class, 'documentosPorEmpleado'])
        ->name('documentos.empleado');

    Route::get('contar-comprobantes', [ComprobantesController::class, 'contarComprobantes'])
        ->name('contar.comprobantes');

    Route::get('comprobantesPorEmpleado', [ComprobantesController::class, 'comprobantesPorEmpleado'])
        ->name('comprobantes.empleado');

    Route::get('pdfdownload/{id}', [ComprobantesController::class, 'pdfdownload'])
        ->name('comprobantes.pdfdownload');

    Route::get('generarPDF/{id}', [ComprobantesController::class, 'generarPDF'])
        ->name('comprobantes.generarPDF');

    Route::get('datosPorEmpleado', [ContactosController::class, 'datosPorEmpleado'])
        ->name('contacto.empleado');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
