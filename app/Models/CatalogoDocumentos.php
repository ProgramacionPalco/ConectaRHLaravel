<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatalogoDocumentos extends Model
{
     protected $table = 'c_documentos';

    protected $fillable = [
        'nombre_documento',
        'comentario',
        'vigente',
        'id_cat_documento',
        'created_at',
        'updated_at',
        'create_by',
        'update_by',
        'doc_salida',
        'auditable',
        'chofer',
        'foraneo',
        'choferCruce'
    ];

    
}
