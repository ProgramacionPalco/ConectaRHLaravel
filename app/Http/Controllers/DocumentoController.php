<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Documento;
use App\Models\Contactos;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DocumentoController extends Controller
{

    public function contarDocumentos()
    {
        $user = Auth::user();
        $tin = $user->tin;

        $userId = Contactos::obtenerIdEmpleadoRFC($tin);
        $total = Documento::contarDocumentos($userId);

        return response()->json([
            'empleado_id' => $userId,
            'total_documentos' => $total,
        ]);
    }

    public function documentosPorEmpleado()
    {
        $user = Auth::user();
        $tin = $user->tin;

        $userId = Contactos::obtenerIdEmpleadoRFC($tin);
        $documentos = Documento::documentosPorEmpleado($userId);

        return response()->json([
            'documentos' => $documentos
        ]);
    }

    public function verDocumento($id)
    {
        $doc = Documento::findOrFail($id);
        //dd($doc -> ruta_ubicacion);
   
        $ruta = str_replace(['/', '\\'], DIRECTORY_SEPARATOR, $doc->ruta_ubicacion);

        /* return response()->file(public_path($ruta)); */
         return Inertia::render('visualizarDocumentos/verDocumento', [
            'url' => asset($doc->ruta_ubicacion),
            'nombre' => request('nombre')
        ]);
    }

    
}
