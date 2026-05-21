<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Comprobantes extends Model
{
    protected $table = 'nms_comprobantes';
    
    protected $fillable = [
        'emisor_rfc',
        'receptor_rfc',
        'serie',
        'folio',
        'subtotal',
        'descuento',
        'total',
        'fecha_inicial_pago',
        'fecha_final_pago',
        'uuid',
        'directorio',
        'created_at',
        'created_by',
        'updated_at',
        'updated_by',
        'paquete_origen'
    ];

     public static function contarComprobantes($empleado_rfc)
    {
        return self::where('receptor_rfc', $empleado_rfc)->count();
    }

    public static function comprobantesPorEmpleado($empleado_rfc)
    {
        return self::where('receptor_rfc', $empleado_rfc)
                    ->orderBy('fecha_final_pago', 'desc')
                    ->get();
    }


    public static function comprobantePorId($id)
    {
        return self::where('id', $id)->first();
    }

}
