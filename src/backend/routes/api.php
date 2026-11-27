<?php



use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ChamadoController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
});

// Apenas coordenador
Route::get('/teste-coordenador', function () {
    return response()->json([
        'mensagem' => 'Acesso permitido ao coordenador.'
    ]);
})->middleware('role:coordenador');

// Apenas TI
Route::get('/teste-ti', function () {
    return response()->json([
        'mensagem' => 'Acesso permitido ao setor de TI.'
    ]);
})->middleware('role:ti');

// Coordenador ou TI
Route::get('/teste-mestres', function () {
    return response()->json([
        'mensagem' => 'Acesso permitido.'
    ]);
})->middleware('role:coordenador,ti');



Route::post('/registro', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Chamados
    Route::get('/chamados', [ChamadoController::class, 'index']);

    Route::post('/chamados', [ChamadoController::class, 'store']);

    Route::patch('/chamados/{id}/validar', [
        ChamadoController::class,
        'validar'
    ]);

    Route::patch('/chamados/{id}/status', [
        ChamadoController::class,
        'atualizarStatus'
    ]);
});