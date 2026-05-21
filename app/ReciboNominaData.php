<?php

namespace App;

class ReciboNominaData
{

    private static $UNIDADES = [
        '',
        'UN ',
        'DOS ',
        'TRES ',
        'CUATRO ',
        'CINCO ',
        'SEIS ',
        'SIETE ',
        'OCHO ',
        'NUEVE ',
        'DIEZ ',
        'ONCE ',
        'DOCE ',
        'TRECE ',
        'CATORCE ',
        'QUINCE ',
        'DIECISEIS ',
        'DIECISIETE ',
        'DIECIOCHO ',
        'DIECINUEVE ',
        'VEINTE '
    ];
    private static $DECENAS = [
        'VENTI',
        'TREINTA ',
        'CUARENTA ',
        'CINCUENTA ',
        'SESENTA ',
        'SETENTA ',
        'OCHENTA ',
        'NOVENTA ',
        'CIEN '
    ];
    private static $CENTENAS = [
        'CIENTO ',
        'DOSCIENTOS ',
        'TRESCIENTOS ',
        'CUATROCIENTOS ',
        'QUINIENTOS ',
        'SEISCIENTOS ',
        'SETECIENTOS ',
        'OCHOCIENTOS ',
        'NOVECIENTOS '
    ];

    //leer archivo XML de nomina
    public function leerxml($file)
    {
        //dd($file);
        $xml = simplexml_load_file($file);
        $ns = $xml->getNamespaces(true);

        $xml->registerXPathNamespace("c", $ns["cfdi"]);
        $xml->registerXPathNamespace("n", "http://www.sat.gob.mx/nomina12");
        $xml->registerXPathNamespace("t", $ns["tfd"]);

        foreach ($xml->xpath('//cfdi:Comprobante') as $cfdiComprobante) {
            $c['Comprobante']['Version'] = (string)$cfdiComprobante['Version'];
            $c['Comprobante']['Fecha'] = (string)$cfdiComprobante['Fecha'];
            $c['Comprobante']['Sello'] = (string)$cfdiComprobante['Sello'];
            $c['Comprobante']['FormaPago'] = (string)$cfdiComprobante['FormaPago'];
            $c['Comprobante']['NoCertificado'] = (string)$cfdiComprobante['NoCertificado'];
            $c['Comprobante']['Certificado'] = (string)$cfdiComprobante['Certificado'];
            $c['Comprobante']['Moneda'] = (string)$cfdiComprobante['Moneda'];
            $c['Comprobante']['TipoDeComprobante'] =  (string)$cfdiComprobante['TipoDeComprobante'];
            $c['Comprobante']['MetodoPago'] = (string)$cfdiComprobante['MetodoPago'];
            $c['Comprobante']['Serie'] = (string)$cfdiComprobante['Serie'];
            $c['Comprobante']['Folio'] = (string)$cfdiComprobante['Folio'];
            $c['Comprobante']['LugarExpedicion'] = intval($cfdiComprobante['LugarExpedicion']);
            $c['Comprobante']['SubTotal'] = floatval($cfdiComprobante['SubTotal']);
            $c['Comprobante']['Descuento'] = floatval($cfdiComprobante['Descuento']);
            $c['Comprobante']['Total'] = floatval($cfdiComprobante['Total']);
        }

        foreach ($xml->xpath('//cfdi:Comprobante//cfdi:Receptor') as $Receptor) {
            $c['Comprobante']["Receptor"]["Rfc"] = (string)$Receptor['Rfc'];
            $c['Comprobante']["Receptor"]["Nombre"] = (string)$Receptor['Nombre'];
            $c['Comprobante']["Receptor"]["UsoCFDI"] = (string)$Receptor['UsoCFDI'];
        }

        foreach ($xml->xpath('//cfdi:Comprobante//cfdi:Emisor') as $Emisor) {
            $c['Comprobante']["Emisor"]["RegimenFiscal"] = (string)$Emisor['RegimenFiscal'];
            $c['Comprobante']["Emisor"]["Rfc"] = (string)$Emisor['Rfc'];
            $c['Comprobante']["Emisor"]["Nombre"] = (string)$Emisor['Nombre'];
        }

        $co = 0;
        foreach ($xml->xpath('//cfdi:Comprobante//cfdi:Conceptos//cfdi:Concepto') as $Concepto) {
            $c['Comprobante']["Concepto"][$co]["ClaveProdServ"] = (string)$Concepto['ClaveProdServ'];
            $c['Comprobante']["Concepto"][$co]["Cantidad"] = floatval($Concepto['Cantidad']);
            $c['Comprobante']["Concepto"][$co]["ClaveUnidad"] = (string)$Concepto['ClaveUnidad'];
            $c['Comprobante']["Concepto"][$co]["Descripcion"] = (string)$Concepto['Descripcion'];
            $c['Comprobante']["Concepto"][$co]["ValorUnitario"] = floatval($Concepto['ValorUnitario']);
            $c['Comprobante']["Concepto"][$co]["Importe"] = floatval($Concepto['Importe']);
            $c['Comprobante']["Concepto"][$co]["Descuento"] = floatval($Concepto['Descuento']);
            $co++;
        }

        foreach ($xml->xpath('//n:Nomina') as $Nomina) {
            $c["Comprobante"]["Nomina"]["Version"] = (string)$Nomina["Version"];
            $c["Comprobante"]["Nomina"]["TipoNomina"] = (string)$Nomina["TipoNomina"];
            $c["Comprobante"]["Nomina"]["FechaPago"] = (string)$Nomina["FechaPago"];
            $c["Comprobante"]["Nomina"]["FechaInicialPago"] = (string)$Nomina["FechaInicialPago"];
            $c["Comprobante"]["Nomina"]["FechaFinalPago"] = (string)$Nomina["FechaFinalPago"];
            $c["Comprobante"]["Nomina"]["NumDiasPagados"] = floatval($Nomina["NumDiasPagados"]);
            $c["Comprobante"]["Nomina"]["TotalPercepciones"] = floatval($Nomina["TotalPercepciones"]);
            $c["Comprobante"]["Nomina"]["TotalDeducciones"] = floatval($Nomina["TotalDeducciones"]);
            $c["Comprobante"]["Nomina"]["TotalOtrosPagos"] = floatval($Nomina["TotalOtrosPagos"]);
        }

        foreach ($xml->xpath('//n:Emisor') as $Emisor) {
            $c["Comprobante"]["Nomina"]["Emisor"]["RegistroPatronal"] = (string)$Emisor["RegistroPatronal"];
        }

        foreach ($xml->xpath('//n:Receptor') as $Receptor) {
            $c["Comprobante"]["Nomina"]["Receptor"]["Curp"] = (string)$Receptor["Curp"];
            $c["Comprobante"]["Nomina"]["Receptor"]["NumSeguridadSocial"] = (string)$Receptor["NumSeguridadSocial"];
            $c["Comprobante"]["Nomina"]["Receptor"]["FechaInicioRelLaboral"] = (string)$Receptor["FechaInicioRelLaboral"];
            $c["Comprobante"]["Nomina"]["Receptor"]["Antigüedad"] = (string)$Receptor["Antigüedad"];
            $c["Comprobante"]["Nomina"]["Receptor"]["TipoContrato"] = (string)$Receptor["TipoContrato"];
            $c["Comprobante"]["Nomina"]["Receptor"]["Sindicalizado"] = (string)$Receptor["Sindicalizado"];
            $c["Comprobante"]["Nomina"]["Receptor"]["TipoJornada"] = (string)$Receptor["TipoJornada"];
            $c["Comprobante"]["Nomina"]["Receptor"]["TipoRegimen"] = (string)$Receptor["TipoRegimen"];
            $c["Comprobante"]["Nomina"]["Receptor"]["NumEmpleado"] = (string)$Receptor["NumEmpleado"];
            $c["Comprobante"]["Nomina"]["Receptor"]["Departamento"] = (string)$Receptor["Departamento"];
            $c["Comprobante"]["Nomina"]["Receptor"]["Puesto"] = (string)$Receptor["Puesto"];
            $c["Comprobante"]["Nomina"]["Receptor"]["RiesgoPuesto"] = (string)$Receptor["RiesgoPuesto"];
            $c["Comprobante"]["Nomina"]["Receptor"]["PeriodicidadPago"] = (string)$Receptor["PeriodicidadPago"];
            $c["Comprobante"]["Nomina"]["Receptor"]["CuentaBancaria"] = (string)$Receptor["CuentaBancaria"];
            $c["Comprobante"]["Nomina"]["Receptor"]["SalarioBaseCotApor"] = floatval($Receptor["SalarioBaseCotApor"]);
            $c["Comprobante"]["Nomina"]["Receptor"]["SalarioDiarioIntegrado"] = floatval($Receptor["SalarioDiarioIntegrado"]);
            $c["Comprobante"]["Nomina"]["Receptor"]["ClaveEntFed"] = (string)$Receptor["ClaveEntFed"];
        }

        foreach ($xml->xpath('//n:Percepciones') as $Percepciones) {
            $c["Comprobante"]["Nomina"]["Percepciones"]["TotalSueldos"] = floatval($Percepciones["TotalSueldos"]);
            $c["Comprobante"]["Nomina"]["Percepciones"]["TotalGravado"] = floatval($Percepciones["TotalGravado"]);
            $c["Comprobante"]["Nomina"]["Percepciones"]["TotalExento"] = floatval($Percepciones["TotalExento"]);
        }

        $p = 0;
        foreach ($xml->xpath('//n:Percepcion') as $Percepcion) {
            $c["Comprobante"]["Nomina"]["Percepciones"]["Percepcion"][$p]["TipoPercepcion"] = (string)$Percepcion["TipoPercepcion"];
            $c["Comprobante"]["Nomina"]["Percepciones"]["Percepcion"][$p]["Clave"] = (string)$Percepcion["Clave"];
            $c["Comprobante"]["Nomina"]["Percepciones"]["Percepcion"][$p]["Concepto"] = (string)$Percepcion["Concepto"];
            $c["Comprobante"]["Nomina"]["Percepciones"]["Percepcion"][$p]["ImporteGravado"] = floatval($Percepcion["ImporteGravado"]);
            $c["Comprobante"]["Nomina"]["Percepciones"]["Percepcion"][$p]["ImporteExento"] = floatval($Percepcion["ImporteExento"]);
            $p++;
        }

        foreach ($xml->xpath('//n:Deducciones') as $Deducciones) {
            $c["Comprobante"]["Nomina"]["Deducciones"]["TotalOtrasDeducciones"] = floatval($Deducciones["TotalOtrasDeducciones"]);
            $c["Comprobante"]["Nomina"]["Deducciones"]["TotalImpuestosRetenidos"] = floatval($Deducciones["TotalImpuestosRetenidos"]);
        }

        $d = 0;
        foreach ($xml->xpath('//n:Deduccion') as $Deduccion) {
            $c["Comprobante"]["Nomina"]["Deducciones"]["Deduccion"][$d]["TipoDeduccion"] = (string)$Deduccion["TipoDeduccion"];
            $c["Comprobante"]["Nomina"]["Deducciones"]["Deduccion"][$d]["Clave"] = (string)$Deduccion["Clave"];
            $c["Comprobante"]["Nomina"]["Deducciones"]["Deduccion"][$d]["Concepto"] = (string)$Deduccion["Concepto"];
            $c["Comprobante"]["Nomina"]["Deducciones"]["Deduccion"][$d]["Importe"] = floatval($Deduccion["Importe"]);
            $d++;
        }

        $o = 0;
        foreach ($xml->xpath('//n:OtroPago') as $OtroPago) {
            $c["Comprobante"]["Nomina"]["OtrosPagos"]["OtroPago"][$o]["TipoOtroPago"] = (string)$OtroPago["TipoOtroPago"];
            $c["Comprobante"]["Nomina"]["OtrosPagos"]["OtroPago"][$o]["Clave"] = (string)$OtroPago["Clave"];
            $c["Comprobante"]["Nomina"]["OtrosPagos"]["OtroPago"][$o]["Concepto"] = $OtroPago["Concepto"];
            $c["Comprobante"]["Nomina"]["OtrosPagos"]["OtroPago"][$o]["Importe"] = floatval($OtroPago["Importe"]);
            $o++;
        }

        foreach ($xml->xpath('//t:TimbreFiscalDigital') as $TimbreFiscalDigital) {
            $c["Comprobante"]["Timbre"]["Version"] = (string)$TimbreFiscalDigital['Version'];
            $c["Comprobante"]["Timbre"]["UUID"] = (string)$TimbreFiscalDigital['UUID'];
            $c["Comprobante"]["Timbre"]["RfcProvCertif"] = (string)$TimbreFiscalDigital['RfcProvCertif'];
            $c["Comprobante"]["Timbre"]["FechaTimbrado"] = (string)$TimbreFiscalDigital['FechaTimbrado'];
            $c["Comprobante"]["Timbre"]["SelloCFD"] = (string)$TimbreFiscalDigital['SelloCFD'];
            $c["Comprobante"]["Timbre"]["NoCertificadoSAT"] = (string)$TimbreFiscalDigital['NoCertificadoSAT'];
            $c["Comprobante"]["Timbre"]["SelloSAT"] = (string)$TimbreFiscalDigital['SelloSAT'];
        }

        return $c;
    }


    public static function strToDateFormat($fecha)
    {
        $d = date('d', strtotime($fecha));
        $m = date('m', strtotime($fecha));
        $y = date('Y', strtotime($fecha));

        $mm = "";
        switch (intval($m)) {
            case 1:
                $mm = "Enero";
                break;
            case 2:
                $mm = "Febrero";
                break;
            case 3:
                $mm = "Marzo";
                break;
            case 4:
                $mm = "Abril";
                break;
            case 5:
                $mm = "Mayo";
                break;
            case 6:
                $mm = "Junio";
                break;
            case 7:
                $mm = "Julio";
                break;
            case 8:
                $mm = "Agosto";
                break;
            case 9:
                $mm = "Septiembre";
                break;
            case 10:
                $mm = "Octubre";
                break;
            case 11:
                $mm = "Noviembre";
                break;
            case 12:
                $mm = "Diciembre";
                break;
            default:
                break;
        }

        $f = $d . ' de ' . $mm . ' del ' . $y;
        return $f;
    }

     
     public static function convertir($number, $moneda = '', $centimos = '', $forzarCentimos = false)
    {
        $converted = '';
        $decimales = '';
        if (($number < 0) || ($number > 999999999)) {
            return 'No es posible convertir el numero a letras';
        }
        $div_decimales = explode('.',$number);
        if(count($div_decimales) > 1){
            $number = $div_decimales[0];
            $decNumberStr = (string) $div_decimales[1];
            if(strlen($decNumberStr) == 2){
                $decNumberStrFill = str_pad($decNumberStr, 9, '0', STR_PAD_LEFT);
                $decCientos = substr($decNumberStrFill, 6);
                $decimales = self::convertGroup($decCientos);
            }
        }
        else if (count($div_decimales) == 1 && $forzarCentimos){
            $decimales = 'CERO ';
        }
        $numberStr = (string) $number;
        $numberStrFill = str_pad($numberStr, 9, '0', STR_PAD_LEFT);
        $millones = substr($numberStrFill, 0, 3);
        $miles = substr($numberStrFill, 3, 3);
        $cientos = substr($numberStrFill, 6);
        if (intval($millones) > 0) {
            if ($millones == '001') {
                $converted .= 'UN MILLON ';
            } else if (intval($millones) > 0) {
                $converted .= sprintf('%sMILLONES ', self::convertGroup($millones));
            }
        }
        if (intval($miles) > 0) {
            if ($miles == '001') {
                $converted .= 'MIL ';
            } else if (intval($miles) > 0) {
                $converted .= sprintf('%sMIL ', self::convertGroup($miles));
            }
        }
        if (intval($cientos) > 0) {
            if ($cientos == '001') {
                $converted .= 'UN ';
            } else if (intval($cientos) > 0) {
                $converted .= sprintf('%s ', self::convertGroup($cientos));
            }
        }
        if(empty($div_decimales[1])){
            $valor_convertido = $converted . strtoupper($moneda);
        } else {
            //$valor_convertido = $converted . strtoupper($moneda) . ' CON ' . $decimales . ' ' . strtoupper($centimos);
            $decNumberStr = (string) $div_decimales[1];
            if($div_decimales[1]<=9){
                $decNumberStr = (string)$div_decimales[1]."0";
            }
            $valor_convertido = $converted . strtoupper($moneda) . ' ' . $decNumberStr . '/100 ' . strtoupper($centimos);
        }
        return $valor_convertido;
    }

    private static function convertGroup($n)
    {
        $output = '';
        if ($n == '100') {
            $output = "CIEN ";
        } else if ($n[0] !== '0') {
            $output = self::$CENTENAS[$n[0] - 1];
        }
        $k = intval(substr($n,1));
        if ($k <= 20) {
            $output .= self::$UNIDADES[$k];
        } else {
            if(($k > 30) && ($n[2] !== '0')) {
                $output .= sprintf('%sY %s', self::$DECENAS[intval($n[1]) - 2], self::$UNIDADES[intval($n[2])]);
            } else {
                $output .= sprintf('%s%s', self::$DECENAS[intval($n[1]) - 2], self::$UNIDADES[intval($n[2])]);
            }
        }
        return $output;
    }




}
