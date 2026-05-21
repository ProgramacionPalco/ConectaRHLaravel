import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { type SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import { FileText, Calendar, Download, Shield, Wallet, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Inicio',
        href: '/dashboard',
    },
];

export default function Dashboard() {

    const { auth } = usePage<SharedData>().props;
    const [totalDocumentos, setTotalDocumentos] = useState(0);
    const [totalComprobantes, setTotalComprobantes] = useState(0);
    const [documentosEmpleados, setDocumentosEmpleados] = useState([]);
    const [comprobantesEmpleados, setComprobantesEmpleados] = useState([]);
    const [documentosFotografias, setDocumentosFotografias] = useState([]);

    useEffect(() => {

        /*  const obtenerDocumentos = async () => {
             try {
 
                 const response = await fetch(route("contar.documentos"), {
                     credentials: "same-origin"
                 });
                 const data = await response.json();
                 setTotalDocumentos(data.total_documentos);
 
             } catch (error) {
                 console.error("Error obteniendo documentos:", error);
             }
         }; */

        /* const obtenerComprobantes = async () => {
            try {

                const response = await fetch(route("contar.comprobantes"), {
                    credentials: "same-origin"
                });
                const data = await response.json();
                setTotalComprobantes(data.total_comprobantes);

            } catch (error) {
                console.error("Error obteniendo comprobantes:", error);
            }
        }; */

        const obtenerDocumentosEmpleado = async () => {
            try {

                const response = await fetch(route("documentos.empleado"), {
                    credentials: "same-origin"
                });
                const data = await response.json();

                setTotalDocumentos(data.documentos.length);

                const documentoMasReciente = [...(data.documentos || [])]
                    .filter(x => x.documento_id === 1)
                    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0] || null;
                setDocumentosFotografias(documentoMasReciente);

                const primerosDocumentos = data.documentos.slice(0, 4);
                setDocumentosEmpleados(primerosDocumentos);

            } catch (error) {
                console.error("Error obteniendo comprobantes:", error);
            }
        };

        const obtenerComprobantesEmpleado = async () => {
            try {

                const response = await fetch(route("comprobantes.empleado"), {
                    credentials: "same-origin"
                });
                const data = await response.json();
                setTotalComprobantes(data.comprobantes.length);
                const primerosComprobantes = data.comprobantes.slice(0, 4);

                setComprobantesEmpleados(primerosComprobantes);

            } catch (error) {
                console.error("Error obteniendo comprobantes:", error);
            }
        };

        //obtenerDocumentos();
        //obtenerComprobantes();
        obtenerDocumentosEmpleado();
        obtenerComprobantesEmpleado();

    }, []);


    const obtenerProximoViernes = () => {

        const hoy = new Date();
        const dia = hoy.getDay();

        const diasHastaViernes = (5 - dia + 7) % 7 || 7;

        const proximoViernes = new Date();
        proximoViernes.setDate(hoy.getDate() + diasHastaViernes);

        return proximoViernes.toLocaleDateString("es-MX", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    };


    const fechaPago = obtenerProximoViernes();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Inicio" />
            <div className="flex flex-col gap-8 p-4">

                {/* HEADER DASHBOARD */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            ¡Hola, <span>{auth.user.name}</span>! 👋
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Bienvenido a tu portal personal
                        </p>
                    </div>

                    <div className="flex items-center">
                        <img
                            src={`/${documentosFotografias.ruta_ubicacion}`}
                            alt="Usuario"
                            className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover shadow-lg brightness-110 transition"
                        />
                    </div>
                </div>

                {/* TARJETAS RESUMEN */}
                <div className="grid gap-2 md:grid-cols-3">

                    {/* DOCUMENTOS */}
                    <div className="bg-white rounded-xl border-2 border-gray-200 p-3 sm:p-5">
                        <div className="flex items-center gap-3 sm:gap-4">
                            <div className="
                                            w-10 h-10
                                            sm:w-14 sm:h-14
                                            rounded-full
                                            bg-red-100
                                            flex items-center justify-center
                                        ">
                                <FileText className="w-5 h-5 sm:w-7 sm:h-7 text-red-600" />
                            </div>

                            <div>
                                <p className="text-xs sm:text-sm text-gray-500">
                                    Documentos

                                </p>

                                <p className="text-xl sm:text-2xl font-semibold text-gray-900">
                                    {totalDocumentos}
                                </p>

                                <p className="text-xs sm:text-sm text-gray-400 flex items-center gap-1 sm:gap-2">
                                    Tus documentos disponibles
                                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RECIBOS */}
                    <div className="bg-white rounded-xl border-2 border-gray-200 p-3 sm:p-5">
                        <div className="flex items-center gap-3 sm:gap-4">

                            <div className="
                                            w-10 h-10
                                            sm:w-14 sm:h-14
                                            rounded-full
                                            bg-red-100
                                            flex items-center justify-center
                                        ">
                                <Wallet className="w-5 h-5 sm:w-7 sm:h-7 text-red-600" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-xs sm:text-sm text-gray-500 truncate">
                                    Recibos de nómina
                                </p>

                                <p className="text-xl sm:text-2xl font-semibold text-gray-900">
                                    {totalComprobantes}
                                </p>

                                <p className="text-xs sm:text-sm text-gray-400 flex items-center gap-1 sm:gap-2">
                                    Recibos disponibles
                                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* PROXIMO PAGO */}
                    <div className="bg-white rounded-xl border-2 border-gray-200 p-3 sm:p-5">
                        <div className="flex items-center gap-3 sm:gap-4">

                            <div className="
                                                w-10 h-10
                                                sm:w-14 sm:h-14
                                                rounded-full
                                                bg-red-100
                                                flex items-center justify-center
                                            ">
                                <Calendar className="w-5 h-5 sm:w-7 sm:h-7 text-red-600" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-xs sm:text-sm text-gray-500">
                                    Próximo pago
                                </p>

                                <p className="text-lg sm:text-2xl font-semibold text-gray-900 truncate">
                                    {fechaPago}
                                </p>

                                <p className="text-xs sm:text-sm text-gray-400 flex items-center gap-1 sm:gap-2">
                                    Fecha estimada de pago
                                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                                </p>
                            </div>

                        </div>
                    </div>
                </div>

                {/* SECCIÓN PRINCIPAL */}
                <div className="grid gap-6 lg:grid-cols-2">


                    {/* DOCUMENTOS RECIENTES */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">

                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Documentos recientes
                            </h2>
                            <a href="/documentos" className="text-sm text-red-600 hover:underline">
                                Ver todos
                            </a>
                        </div>

                        <div className="space-y-4">

                            {documentosEmpleados.map((doc) => (
                                <div key={doc.id} className="border rounded-lg m-1 shadow-sm flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition">

                                    <div>
                                        <div className="font-medium flex items-center gap-2">

                                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                                <FileText className="w-5 h-5 text-red-600" />
                                            </div>

                                            {doc.nombre_documento}

                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Actualizado el{" "}
                                            {new Date(doc.created_at).toLocaleDateString("es-MX", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric"
                                            })} </p>
                                    </div>
                                    <a
                                        href={`/documentos/${doc.id}`}
                                        title="Descargar documento"
                                        className="flex items-center justify-center w-8 h-8 rounded-md  hover:bg-red-600 text-white transition"
                                    >
                                        <Download className="w-5 h-5 text-red-500 cursor-pointer hover:text-white" />
                                    </a>
                                </div>

                            ))}

                        </div>

                        {/* mensaje seguridad */}
                        <div className="mt-6 bg-red-50 border border-red-100 text-red-700 text-sm px-4 py-3 rounded-lg flex items-center gap-2">
                            <Shield size={28} className="text-blue-500" />
                            Tu información está segura y protegida
                        </div>

                    </div>


                    {/* RECIBOS RECIENTES */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">

                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Recibos de nómina recientes
                            </h2>
                            <a href="/recibos" className="text-sm text-red-600 hover:underline">
                                Ver todos
                            </a>
                        </div>

                        <div className="space-y-4">

                            {comprobantesEmpleados.map((comprobante) => (
                                <div key={comprobante.id} className="border rounded-lg m-1 shadow-sm flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition">
                                    <div>
                                        <div className="font-medium flex items-center gap-2">

                                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                                <Wallet className="w-5 h-5 text-red-600" />
                                            </div>

                                            {new Date(comprobante.fecha_final_pago).toLocaleDateString("es-MX", {
                                                month: "long",
                                                year: "numeric"
                                            })}

                                        </div>
                                        <p className="text-sm text-gray-500">

                                            Nomina {" "}
                                            {new Date(comprobante.fecha_final_pago).toLocaleDateString("es-MX", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric"
                                            })}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">

                                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                            Pagado
                                        </span>

                                        <a
                                            href={`/generarPDF/${comprobante.id}`}
                                            download
                                            target="_blank"
                                            title="Descargar documento"
                                            className="flex items-center justify-center w-8 h-8 rounded-md  hover:bg-red-600 text-white transition"
                                        >
                                            <Download className="w-5 h-5 text-red-500 cursor-pointer hover:text-white" />
                                        </a>

                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>
                </div>


                {/* SECCIÓN AYUDA */}
                {/*    <div className="bg-red-50 border border-red-100 rounded-xl p-6 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            ¿Tienes dudas?
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                            Nuestro equipo de Recursos Humanos está disponible para ayudarte.
                        </p>
                    </div>
                    <a
                        href="/contacto"
                        className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition"
                    >
                        Contactar a RH
                    </a>
                </div> */}

            </div>
        </AppLayout>
    );
}