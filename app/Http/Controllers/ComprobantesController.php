<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Comprobantes;
use App\Models\Contactos;
use App\Models\MetodoPago;
use App\ReciboNominaData;
use Illuminate\Support\Facades\Auth;
use Barryvdh\DomPDF\Facade\Pdf;
use Inertia\Inertia;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class ComprobantesController extends Controller
{
    public function contarComprobantes()
    {
        $user = Auth::user();
        $tin = $user->tin;

        $total = Comprobantes::contarComprobantes($tin);

        return response()->json([
            'empleado_rfc' => $tin,
            'total_comprobantes' => $total,
        ]);
    }

    public function comprobantesPorEmpleado()
    {
        $user = Auth::user();
        $tin = $user->tin;

        $comprobantes = Comprobantes::comprobantesPorEmpleado($tin);

        return response()->json([
            'comprobantes' => $comprobantes
        ]);
    }

    public function pdfdownload($id)
    {
        return Inertia::render('visualizarDocumentos/verPdf', [
            'pdfUrl' => route('comprobantes.generarPDF', $id)
        ]);
    }

    public function generarPDF($id)
    {
        $comprobante = Comprobantes::comprobantePorId($id);

        $recibo = new ReciboNominaData();

        //local
        $file = public_path($comprobante->directorio);

        //produccion 
        //$file = base_path($comprobante->directorio);

        $array_xml = $recibo->leerxml(
            $file
        );

        $array_xml['Comprobante']['Fecha'] = $recibo->strToDateFormat(
            $array_xml['Comprobante']['Fecha']
        );

        $array_xml["Comprobante"]["Nomina"]["FechaPago"] = $recibo->strToDateFormat(
            $array_xml["Comprobante"]["Nomina"]["FechaPago"]
        );

        $array_xml["Comprobante"]["Nomina"]["Receptor"]["FechaInicioRelLaboral"] = $recibo->strToDateFormat(
            $array_xml["Comprobante"]["Nomina"]["Receptor"]["FechaInicioRelLaboral"]
        );

        $array_xml['Comprobante']['fechasPago'] =
            $recibo->strToDateFormat($array_xml["Comprobante"]["Nomina"]["FechaInicialPago"])
            . ' al ' .
            $recibo->strToDateFormat($array_xml["Comprobante"]["Nomina"]["FechaFinalPago"]);

        $array_xml['Comprobante']['tablaPercepciones'] =
            $array_xml["Comprobante"]["Nomina"]["Percepciones"]["Percepcion"];

        $array_xml['Comprobante']['tablaDeducciones'] =
            $array_xml["Comprobante"]["Nomina"]["Deducciones"]["Deduccion"] ?? [];

        $array_xml['Comprobante']['otrosPagos'] =
            $array_xml["Comprobante"]["Nomina"]["OtrosPagos"]["OtroPago"] ?? [];

        $totalLetras =  $recibo->convertir(floatval($array_xml["Comprobante"]["Total"]), 'PESOS', 'M.N.', true);
        $array_xml['Comprobante']['totalLetras'] = $totalLetras = strtolower($totalLetras);


        $metodoPago = $array_xml["Comprobante"]["MetodoPago"];
        $metodo = MetodoPago::obtenerMetodoPago($metodoPago);
        $metodoPago = $metodoPago . ' - ' . $metodo-> Descripción;
        $array_xml["Comprobante"]["MetodoPago"] = $metodoPago;
        $selloCfdi = $array_xml["Comprobante"]["Timbre"]["SelloCFD"];

        //generar QR 
        $leng = strlen($selloCfdi);
        $leng = $leng - 8;
        $ochoDigitos = substr($selloCfdi, $leng);
        $uuid = $array_xml["Comprobante"]["Timbre"]["UUID"];
        $url = "https://verificacfdi.facturaelectronica.sat.gob.mx/default.aspx?&id=" . $uuid;
        $codeContents = $url . '&re=' . $array_xml['Comprobante']['Emisor']['Rfc'] . '&rr=' . $array_xml['Comprobante']['Receptor']['Rfc'] . '&tt=' . str_pad(number_format($array_xml["Comprobante"]["Total"], 6), 17, "0", STR_PAD_LEFT) . '&fe=' . $ochoDigitos;

        config(['qr-code.image' => 'gd']);
        $b64 = base64_encode(
            QrCode::size(250)
                ->format('png')
                ->generate($codeContents)
        );

        $array_xml['Comprobante']['b64'] = $b64;

        $pdf = Pdf::loadView('pdf.recibo', $array_xml);

        return $pdf->stream($array_xml['Comprobante']['Timbre']['UUID'] . '.pdf');
    }



}
