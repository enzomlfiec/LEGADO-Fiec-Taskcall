<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class Usuario extends Authenticatable
{
    use HasApiTokens, Notifiable;

    // Nome da tabela no banco
    protected $table = 'usuarios';

    // Chave primária personalizada
    protected $primaryKey = 'id_usuario';

    // A chave é numérica e auto-incrementável
    public $incrementing = true;
    protected $keyType = 'int';


    // Campos que podem ser preenchidos
    protected $fillable = [
    'iuid_usuario',
    'nome',
    'email',
    'senha',
    'cod_responsavel',
    'funcao',
    'perfil',
    ];

    // Não expor a senha nas respostas da API
    protected $hidden = [
        'senha',
    ];

    // Informar ao Laravel que a senha está na coluna "senha"
    public function getAuthPasswordName()
    {
        return 'senha';
    }
}