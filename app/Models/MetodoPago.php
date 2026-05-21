<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MetodoPago extends Model
{
    protected $table = 'c_metodopago';

    protected $fillable = [
        'c_MetodoPago',
        'Descripción'
    ];


    public static function obtenerMetodoPago($metodoPago)
    {

        return self::where('c_MetodoPago', $metodoPago)
                    ->first();
                    
    }

}
