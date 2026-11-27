<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Chamado extends Model
{
    protected $table = 'chamados';

    protected $primaryKey = 'cod_chamado';

    // A migration atual não configura auto incremento
    public $incrementing = false;

    protected $keyType = 'int';

    protected $fillable = [
        'cod_chamado',
        'descricao',
        'categoria',
        'status',
        'data',
        'id_usuario',
        'num_equipamento',
    ];

    protected $casts = [
        'data' => 'datetime',
    ];

    public function usuario(): BelongsTo
    {
        return $this->belongsTo(
            Usuario::class,
            'id_usuario',
            'id_usuario'
        );
    }
}