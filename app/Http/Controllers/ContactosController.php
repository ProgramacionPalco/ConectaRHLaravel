<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Contactos;
use Illuminate\Support\Facades\Auth;


class ContactosController extends Controller
{
    public function datosPorEmpleado() {
        $user = Auth::user();
        $tin = $user->tin;

        $empleado = Contactos::empleadoPorRFC($tin);

        return response()->json([
            'empleado' => $empleado,
        ]);
    }


}
