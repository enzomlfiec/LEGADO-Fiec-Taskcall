<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // Cadastro de usuário comum
    public function register(Request $request)
    {
        $dados = $request->validate([
            'nome' => 'required|string|max:100',
            'iuid_usuario' => 'required|integer',
            'email' => [
                'required',
                'email',
                'unique:usuarios,email',
                'regex:/@fiec\.edu\.br$/',
            ],
            'senha' => 'required|string|min:8',
            'cod_responsavel' => 'required|integer',
            'funcao' => 'required|string|max:30',
        ]);

        $usuario = Usuario::create([
            ...$dados,
            'senha' => Hash::make($dados['senha']),
            'perfil' => 'usuario',
        ]);

        return response()->json([
            'mensagem' => 'Cadastro realizado com sucesso.',
            'usuario' => $usuario,
        ], 201);
    }

    // Login
    public function login(Request $request)
    {
        $dados = $request->validate([
            'email' => 'required|email',
            'senha' => 'required|string',
        ]);

        $usuario = Usuario::where('email', $dados['email'])->first();

        if (!$usuario || !Hash::check($dados['senha'], $usuario->senha)) {
            throw ValidationException::withMessages([
                'email' => ['Email ou senha incorretos.'],
            ]);
        }

        $token = $usuario->createToken('taskcall')->plainTextToken;

        return response()->json([
            'mensagem' => 'Login realizado com sucesso.',
            'token' => $token,
            'usuario' => $usuario,
        ]);
    }

    // Logout
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'mensagem' => 'Logout realizado com sucesso.',
        ]);
    }

    // Dados do usuário autenticado
    public function me(Request $request)
    {
        return response()->json($request->user());
    }
}