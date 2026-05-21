<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Documento extends Model
{
    protected $table = 'dbo_documentos';

    protected $fillable = [
        'empleado_id',
        'documento_id',
        'ruta_ubicacion',
        'visible',
        'na',
        'created_by',
        'updated_by'
    ];


    public static function contarDocumentos($empleado_id)
    {
        return self::where('empleado_id', $empleado_id)
                    ->where('visible', 1)
                    ->count();
    }


    public static function documentosPorEmpleado($empleado_id)
    {
        return self::select(
                'dbo_documentos.id',
                'dbo_documentos.documento_id',
                'dbo_documentos.created_at',
                'dbo_documentos.ruta_ubicacion',
                'c_documentos.nombre_documento'
            )
            ->join('c_documentos', 'dbo_documentos.documento_id', '=', 'c_documentos.id')
            ->where('dbo_documentos.empleado_id', $empleado_id)
            ->where('dbo_documentos.visible', 1)
            ->orderBy('dbo_documentos.created_at', 'desc')
            ->get();
    }


}
