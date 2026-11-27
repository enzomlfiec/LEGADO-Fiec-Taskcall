<?php

namespace App\Http\Controllers;

use App\Models\Chamado;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ChamadoController extends Controller
{
    // Listar chamados conforme o perfil
    public function index(Request $request)
    {
        $usuario = $request->user();

        if ($usuario->perfil === 'usuario') {
            $chamados = Chamado::where(
                'id_usuario',
                $usuario->id_usuario
            )->get();
        }

        elseif ($usuario->perfil === 'coordenador') {
            $chamados = Chamado::where(
                'status',
                'Aberto'
            )->get();
        }

        elseif ($usuario->perfil === 'ti') {
            $chamados = Chamado::whereIn(
                'status',
                ['Em Andamento', 'Concluído']
            )->get();
        }

        else {
            return response()->json(['erro' => 'Perfil inválido'], 403);
        }

        return response()->json($chamados);
    }

    // Criar chamado: somente usuário comum
    public function store(Request $request)
    {
        if ($request->user()->perfil !== 'usuario') {
            return response()->json(['erro' => 'Acesso negado'], 403);
        }

        $dados = $request->validate([
            'descricao' => 'required|string|max:150',
            'categoria' => 'required|string|max:15',
            'num_equipamento' => 'required|integer|exists:equipamentos,num_equipamentos',
        ]);

        $chamado = DB::transaction(function () use ($dados, $request) {

            $ultimoId = DB::table('chamados')
                ->lockForUpdate()
                ->max('cod_chamado');

            return Chamado::create([
                'cod_chamado' => ($ultimoId ?? 0) + 1,
                'descricao' => $dados['descricao'],
                'categoria' => $dados['categoria'],
                'num_equipamento' => $dados['num_equipamento'],
                'id_usuario' => $request->user()->id_usuario,
                'status' => 'Aberto',
                'data' => now(),
            ]);
        });

        return response()->json([
            'mensagem' => 'Chamado criado e enviado para análise.',
            'chamado' => $chamado,
        ], 201);
    }

    // Validar chamado: somente coordenador
    public function validar(Request $request, $id)
    {
        if ($request->user()->perfil !== 'coordenador') {
            return response()->json(['erro' => 'Acesso negado'], 403);
        }

        $chamado = Chamado::findOrFail($id);

        if ($chamado->status !== 'Aberto') {
            return response()->json([
                'erro' => 'Este chamado já foi analisado.'
            ], 422);
        }

        $chamado->update([
            'status' => 'Em Andamento',
        ]);

        return response()->json([
            'mensagem' => 'Chamado validado.',
            'chamado' => $chamado,
        ]);
    }

    // Alterar status: somente TI
    public function atualizarStatus(Request $request, $id)
    {
        if ($request->user()->perfil !== 'ti') {
            return response()->json(['erro' => 'Acesso negado'], 403);
        }

        $dados = $request->validate([
            'status' => 'required|in:Em Andamento,Concluído',
        ]);

        $chamado = Chamado::findOrFail($id);

        if ($chamado->status === 'Aberto') {
            return response()->json([
                'erro' => 'O coordenador precisa validar o chamado primeiro.'
            ], 403);
        }

        $chamado->update([
            'status' => $dados['status'],
        ]);

        return response()->json([
            'mensagem' => 'Status atualizado.',
            'chamado' => $chamado,
        ]);
    }
}