<?php

namespace Database\Seeders;

use App\Models\Usuario;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class MasterUsersSeeder extends Seeder
{
    public function run(): void
    {
        // Conta do coordenador
        Usuario::updateOrCreate(
            ['email' => 'coordenador@fiec.edu.br'],
            [
                'nome' => 'Coordenador',
                'iuid_usuario' => 900001,
                'senha' => Hash::make('coordenador123'),
                'cod_responsavel' => 0,
                'funcao' => 'Coordenador',
                'perfil' => 'coordenador',
            ]
        );

        // Conta da TI
        Usuario::updateOrCreate(
            ['email' => 'setorti@fiec.edu.br'],
            [
                'nome' => 'Setor de TI',
                'iuid_usuario' => 900002,
                'senha' => Hash::make('setorti123'),
                'cod_responsavel' => 0,
                'funcao' => 'Analista de TI',
                'perfil' => 'ti',
            ]
        );
    }
}