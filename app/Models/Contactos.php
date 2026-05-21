<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contactos extends Model
{
    protected $table = 'dbo_contactos';

    protected $fillable = [
        'empresa_id',
        'direccion_id',
        'rfc',
        'curp',
        'nombre',
        'no_empleado',
        'no_seguro_social',
        'fecha_nacimiento',
        'fecha_inicio_rel_laboral',
        'departamento',
        'puesto',
        'activo',
        'created_at',
        'created_by',
        'updated_at',
        'updated_by',
        'empresa_nombre',
        'extension',
        'checador',
        'cat_empleado',
        'infonavit',
        'sueldo',
        'cuenta_bancaria',
        'clave_interbancaria',
        'tipo_contrato',
        'turno',
        'factura_cliente',
        'nombre_requisitor_sustituye',
        'cuenta_correo',
        'sucursal',
        'comentarios',
        'tipo_renuncia',
        'motivo_renuncia',
        'fecha_salida',
        'fonacot',
        'fecha_baja',
        'foraneo',
        'telefono'
    ];

    public static function obtenerIdEmpleadoRFC($empleado_rfc)
    {
        return self::where('rfc', $empleado_rfc)->value('id');
    }

    public static function empleadoPorRFC($empleado_rfc)
    {
        return self::where('rfc', $empleado_rfc)->get();
    }

}
