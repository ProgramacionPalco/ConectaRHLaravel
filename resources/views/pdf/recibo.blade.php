<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>PDF</title>
</head>
<style>
    body {
        font-family: Times New Roman;
        font-size: 8px;
    }

    td {
        padding: 2px;
    }

    table {
        margin: 5px;
    }
</style>

<body>

    <table cellspacing="0" cellpadding="1" style="background-color:#E0E0E0; border:1pt solid black; width:100%;">
        <tr>
            <td colspan="2">
                <b>{{ $Comprobante['Emisor']['Nombre'] }} </b><br />
                <b>RFC: </b>{{ $Comprobante['Emisor']['Rfc'] }} &nbsp;&nbsp;&nbsp;&nbsp;<b>Reg Pat:
                </b>{{ $Comprobante['Nomina']['Emisor']['RegistroPatronal'] ?? '' }}<br />
                <b>Reg Fiscal: </b> {{ $Comprobante['Emisor']['RegimenFiscal'] }} &nbsp;&nbsp;&nbsp;&nbsp;<b>Lugar
                    expedición: </b> {{ $Comprobante['LugarExpedicion'] }}
            </td>
            <td align="right">
                <b>Fecha: </b> {{ $Comprobante['Fecha'] }}
            </td>
        </tr>
    </table>


    <table cellspacing="0" cellpadding="1" style=" border:1pt solid black; width:100%;">
        <tr>
            <td style="border-right:1pt solid black;">
                <b>{{ $Comprobante['Nomina']['Receptor']['NumEmpleado'] . ' - ' . $Comprobante['Receptor']['Nombre'] }}</b><br />
                <b> RFC: </b> {{ $Comprobante['Receptor']['Rfc'] }}<b> NSS: </b>
                {{ $Comprobante['Nomina']['Receptor']['NumSeguridadSocial'] }}l<br />
                <b> CURP: </b> {{ $Comprobante['Nomina']['Receptor']['Curp'] }} <br />
                <b> Fecha Ini Relación Lab: </b> {{ $Comprobante['Nomina']['Receptor']['FechaInicioRelLaboral'] }}
            </td>
            <td>
                <b>Periodo: </b> {{ $Comprobante['Nomina']['Receptor']['PeriodicidadPago'] }} <b>Del: </b>
                {{ $Comprobante['fechasPago'] }}<br />
                <b> Días de Pago:</b> {{ $Comprobante['Nomina']['NumDiasPagados'] }} <b> Fecha Pago:</b>
                {{ $Comprobante['Nomina']['FechaPago'] }}<b>
                    Serie/Folio:</b> {{ $Comprobante['Serie'] . ' ' . $Comprobante['Folio'] }}
                <br />
                <b> Depto:</b> {{ $Comprobante['Nomina']['Receptor']['Departamento'] }} <b> Puesto:</b>
                {{ $Comprobante['Nomina']['Receptor']['Puesto'] }}<br />
                <b> SBC:</b> ${{ $Comprobante['Nomina']['Receptor']['SalarioBaseCotApor'] }}
            </td>
        </tr>
    </table>


    <table cellspacing="0" cellpadding="0" style="border:1pt solid black; width:100%;">
        <tr>
            <td width="6%" align="center" style="background-color:#E0E0E0;"><b>Agrup<br />SAT</b></td>
            <td width="5%" align="center" style="background-color:#E0E0E0;"><b>No.</b></td>
            <td width="20%" align="center" style="background-color:#E0E0E0;"><b>Concepto</b></td>
            <td width="8%" align="center" style="background-color:#E0E0E0;"><b>Gravado</b></td>
            <td width="8%" align="center" style="background-color:#E0E0E0;"><b>Exento</b></td>
            <td width="8%" align="right" style="background-color:#E0E0E0; border-right:1pt solid black;">
                <b>Total</b>
            </td>
            <td width="7%" align="center" style="background-color:#E0E0E0;"><b>Agrup<br />SAT</b></td>
            <td width="5%" align="center" style="background-color:#E0E0E0;"><b>No.</b></td>
            <td width="18%" align="center" style="background-color:#E0E0E0;"><b>Concepto</b></td>
            <td width="7%" align="right" style="background-color:#E0E0E0;"><b>Total</b></td>
        </tr>
        <tr>
            <td style="background-color:white;" colspan="7">
                <table style="width:88%;">

                    @foreach ($Comprobante['tablaPercepciones'] as $percepcion)
                        @php
                            $exento = floatval($percepcion['ImporteExento']);
                            $gravado = floatval($percepcion['ImporteGravado']);
                            $total = $exento + $gravado;
                        @endphp

                        <tr>
                            <td width="10%" align="left">{{ $percepcion['TipoPercepcion'] }}</td>
                            <td width="10%" align="left">{{ $percepcion['Clave'] }}</td>
                            <td width="35%" align="center">{{ $percepcion['Concepto'] }}</td>
                            <td width="15%" align="center">{{ $gravado }}</td>
                            <td width="15%" align="center">{{ $exento }}</td>
                            <td width="14%" align="right" style="border-right:1pt solid black;">{{ $total }}
                            </td>
                        </tr>
                    @endforeach
                    @foreach ($Comprobante['otrosPagos'] as $otroPago)
                        <tr>
                            <td width="10%" align="left">{{ $otroPago['TipoOtroPago'] }}</td>
                            <td width="10%" align="left">{{ $otroPago['Clave'] }}</td>
                            <td width="35%" align="center">{{ $otroPago['Concepto'] }}</td>
                            <td width="15%" align="center"></td>
                            <td width="15%" align="center"></td>
                            <td width="14%" align="right" style="border-right:1pt solid black;">
                                {{ $otroPago['Importe'] }}</td>
                        </tr>
                    @endforeach

                </table>
            </td>
            <td style="background-color:white;" colspan="3">
                <table style="width:100%;">

                    @foreach ($Comprobante['tablaDeducciones'] as $deduccion)
                        <tr>
                            <td width="19%" align="left">{{ $deduccion['TipoDeduccion'] }}</td>
                            <td width="21%" align="center">{{ $deduccion['Clave'] }}</td>
                            <td width="67%" align="left">{{ $deduccion['Concepto'] }}</td>
                            <td width="25%" align="right">{{ $deduccion['Importe'] }}</td>
                        </tr>
                    @endforeach

                </table>
            </td>
        </tr>
    </table>


    <table cellspacing="0" cellpadding="1" style=" border:1pt solid black; width:100%;">
        <tr>
            <td width="36%" align="left">
                <b>Total Percep. más Otros Pagos $</b>
            </td>
            <td width="7%" align="center">
                <b>{{ $Comprobante['Nomina']['Percepciones']['TotalGravado'] }}</b>
            </td>
            <td width="7%" align="center">
                <b>{{ $Comprobante['Nomina']['Percepciones']['TotalExento'] }}</b>
            </td>
            <td width="7%" align="center" style="border-right:1pt solid black;">
                <b>{{ $Comprobante['Nomina']['TotalPercepciones'] }}</b>
            </td>
            <td width="45%" align="right">
                <b>Subtotal: ${{ $Comprobante['Nomina']['TotalPercepciones'] }}</b><br />
                <b>Descuentos: ${{ $Comprobante['Nomina']['Deducciones']['TotalOtrasDeducciones'] }}</b><br />
                <b>Retenciones: ${{ $Comprobante['Nomina']['Deducciones']['TotalImpuestosRetenidos'] }}</b><br />
                <b>Total: ${{ $Comprobante['Total'] }} </b><br />

                @php
                    $total = floatval($Comprobante['Total']);
                    $bono = 0;

                    foreach ($Comprobante['Nomina']['Percepciones']['Percepcion'] as $percepcion) {
                        if ($percepcion['TipoPercepcion'] == '029') {
                            $bono = floatval($percepcion['ImporteGravado']);
                        }
                    }

                    $totalNetoRecibido = $total - $bono;
                    $netoRecibido = "<b> Neto del recibo: $" . $totalNetoRecibido . '</b>';

                    echo $netoRecibido;
                @endphp
            </td>
        </tr>
    </table>
    <table border="0" style="width:100%;">
        <tr>
            <td width="61%"></td>
            <td width="39%" align="center" style="background-color:#FFCC99;"><b> Importe con letra </b> </td>
        </tr>
        <tr>
            <td width="61%"></td>
            <td width="39%" align="center" style="color:gray"><b> {{ $Comprobante['totalLetras'] }} </b> </td>
        </tr>
        <tr>
            <td width="61%" align="justify" style="color:gray">
                <b>Se puso a mi disposición el archivo XML correspondiente y recibí de la empresa
                    arriba mencionada la cantidad neta a que este documento se refiere estando
                    conforme con las percepciones y deducciones que en él aparecen especificados.</b>
            </td>
            <td width="39%"></td>
        </tr>
        <tr>
            <td width="61%" align="rigth"><b>Forma de pago: 99 - Por definir</b></td>
            <td width="39%" style="border-bottom-color:#FFCC99;"><b> </b> </td>
        </tr>
        <tr>
            <td width="61%"></td>
            <td width="39%" align="center"><b> Firma del empleado </b> </td>
        </tr>
    </table>


    <table cellspacing="0" cellpadding="1" style="border:none; width:100%;">
        <tr>
            <td>
                <img width="136" height="139" src="data:image/png;base64,{{ $Comprobante['b64'] }}">
            </td>
            <td align="center" colspan="2">
                <table cellspacing="0" cellpadding="1" style="border:1pt solid black; font-size:80%">
                    <tr align="center" style="background-color:#E0E0E0; ">
                        <td colspan="2"><b>Este documento es una representación impresa de un CFDI</b></td>
                    </tr>
                    <tr style="color:gray border-bottom:1pt solid black;">
                        <td align="center" colspan="2"> {{ $Comprobante["MetodoPago"] }} <br /> Emitido desde palco.mx</td>
                    </tr>
                    <tr style="border-top:2pt solid black;">
                        <td align="right" style="border-right:1pt solid black;">Serie del Certificado del
                            emisor:&nbsp;</td>
                        <td align="left">&nbsp; {{ $Comprobante['NoCertificado'] }} </td>
                    </tr>
                    <tr>
                        <td align="right" style="border-right:1pt solid black;">Folio Fiscal UUID:&nbsp;</td>
                        <td align="left">&nbsp;{{ $Comprobante['Timbre']['UUID'] }}</td>
                    </tr>
                    <tr>
                        <td align="right" style="border-right:1pt solid black;">No. de serie del Certificado del
                            SAT:&nbsp;</td>
                        <td align="left">&nbsp; {{ $Comprobante['Timbre']['NoCertificadoSAT'] }} </td>
                    </tr>
                    <tr>
                        <td align="right" style="border-right:1pt solid black;">Fecha y hora de certificación:&nbsp;
                        </td>
                        <td align="left">&nbsp; {{ $Comprobante['Timbre']['FechaTimbrado'] }} </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>



    <table cellspacing="0" cellpadding="0" border="0" style="width:100%; table-layout: fixed;">
        <tr>
            <td align="left" style="background-color:#FFCC99;"><b> Sello digital del CFDI </b> </td>
        </tr>
        <tr>
            <td style="word-wrap: break-word; word-break: break-all;">{{ $Comprobante['Timbre']['SelloCFD'] }}</td>
        </tr>
        <tr>
            <td align="left" style="background-color:#FFCC99;"><b> Sello del SAT </b> </td>
        </tr>
        <tr>
            <td style="word-wrap: break-word; word-break: break-all;">{{ $Comprobante['Timbre']['SelloSAT'] }}</td>
        </tr>
        <tr>
            <td align="left" style="background-color:#FFCC99;"><b> Cadena original del complemento del certificación
                    digital del SAT </b> </td>
        </tr>
        <tr>
            <td style="word-wrap: break-word; word-break: break-all;">
                {{ '||' .
                    $Comprobante['Timbre']['Version'] .
                    '|' .
                    $Comprobante['Timbre']['UUID'] .
                    '|' .
                    $Comprobante['Timbre']['FechaTimbrado'] .
                    '|' .
                    $Comprobante['Timbre']['RfcProvCertif'] .
                    '|' .
                    $Comprobante['Timbre']['SelloCFD'] .
                    '|' .
                    $Comprobante['Timbre']['NoCertificadoSAT'] .
                    '||' }}
            </td>
        </tr>
    </table>


</body>

</html>
