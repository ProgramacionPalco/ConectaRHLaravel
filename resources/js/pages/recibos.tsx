import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Download, Eye, IdCard, User, Hash, Wallet, Search, ArrowLeft, ArrowRight, FileCode2 } from "lucide-react";
import bg from "@/images/recibosPago.png";
import { useEffect, useState } from "react";
import { router } from '@inertiajs/react';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Recibos',
        href: '/recibos'
    }
];


export default function Documentos() {
    const [comprobantesEmpleados, setComprobantesEmpleados] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [pagina, setPagina] = useState(1);
    const porPagina = 5;
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {

        const obtenerComprobantesEmpleado = async () => {
            try {

                const response = await fetch(route("comprobantes.empleado"), {
                    credentials: "same-origin"
                });
                const data = await response.json();

                setComprobantesEmpleados(data.comprobantes);

            } catch (error) {
                console.error("Error obteniendo comprobantes:", error);
            }
        };

        obtenerComprobantesEmpleado();

    }, [])

    useEffect(() => {

        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);

    }, []);

    const normalizar = (texto) =>
        texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    const formatearFechaTexto = (fecha) => {
        return new Date(fecha).toLocaleDateString("es-MX", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    };

    const recibosFiltrados = comprobantesEmpleados.filter((comprobante) => {

        const fechaFormateada = formatearFechaTexto(comprobante.fecha_final_pago);

        return normalizar(fechaFormateada).includes(normalizar(busqueda));
    });

    const recibosPaginados = recibosFiltrados.slice(
        (pagina - 1) * porPagina,
        pagina * porPagina
    );

    const totalPaginas = Math.ceil(recibosFiltrados.length / porPagina);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Inicio" />

            <div className="flex flex-col min-w-0 gap-4 md:gap-8 p-4 w-full max-w-full">

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Mis recibos de pago
                        </h1>
                        <p className="text-gray-500 text-sm">
                            Consulta y descarga tus recibos de nómina.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <div className="relative w-full sm:w-72">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                placeholder="Buscar recibo..."
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm
                            focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
                            transition"
                            />
                        </div>
                    </div>
                </div>


                <div className="mb-6">
                    <div className="relative overflow-hidden rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 to-white p-4 
                    md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-red-100 text-red-600 p-3 rounded-xl">
                                <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
                                    <Wallet className="w-7 h-7 text-red-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-red-700">
                                    Tus recibos siempre disponibles
                                </h3>
                                <p className="text-sm text-gray-500 mt-1 max-w-md">
                                    Consulta y descarga todos tus recibos de nómina de forma segura en cualquier momento.
                                </p>
                            </div>
                        </div>
                        <div className="hidden md:block opacity-90">
                            <img
                                src={bg}
                                alt="Documentos"
                                className="w-42 absolute p-2 right-6 bottom-0"
                            />
                        </div>
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-200 rounded-full blur-3xl opacity-30"></div>
                    </div>
                </div>


                <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-x-auto">

                    <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
                        <h2 className="font-semibold text-gray-700">Recibos nomina</h2>
                        <span className="text-sm text-gray-500">
                            {recibosFiltrados.length} registros
                        </span>
                    </div>
                    {!isMobile ? (

                        <div className=" hidden md:block bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">

                            <table className="  w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wide">
                                    <tr>
                                        <th className="p-4 text-center">Acciones</th>
                                        <th className="p-4">Fecha pago</th>
                                        <th className="p-4">UUID</th>
                                        <th className="p-4">Serie</th>
                                        <th className="p-4">Total neto</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recibosPaginados.map((recibo) => (
                                        <tr
                                            key={recibo.id}
                                            className="border-t hover:bg-gray-50 transition"
                                        >
                                            <td className="p-4 break-all">
                                                <div className="flex justify-center gap-2">

                                                    <button
                                                        onClick={() =>
                                                            router.visit(`/pdfdownload/${recibo.id}`)
                                                        }
                                                        className="p-2 border rounded-lg hover:bg-gray-100 transition"
                                                    >
                                                        <Eye size={16} />
                                                    </button>

                                                    <a
                                                        href={`/generarPDF/${recibo.id}`}
                                                        download
                                                        target="_blank"
                                                        className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                                    >
                                                        <Download size={16} />
                                                    </a>
                                                    <a
                                                        href={recibo.directorio}
                                                        download
                                                        className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                                    >
                                                        <FileCode2 size={16} />
                                                    </a>

                                                </div>
                                            </td>

                                            <td className="p-4">
                                                <div className="flex items-center gap-3">

                                                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                                        <Wallet className="w-5 h-5 text-red-600" />
                                                    </div>

                                                    <span className="font-medium text-gray-800">
                                                        Nomina {" "}
                                                        {new Date(recibo.fecha_final_pago).toLocaleDateString("es-MX", {
                                                            day: "2-digit",
                                                            month: "long",
                                                            year: "numeric"
                                                        })}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="p-4 text-gray-500">
                                                {recibo.uuid}
                                            </td>

                                            <td className="p-4 text-gray-500">
                                                {recibo.serie} {" - "} {recibo.folio}
                                            </td>

                                            <td className="p-4 text-gray-500">
                                                {recibo.total}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                    ) : (

                        < div className="grid gap-2 md:hidden">
                            {recibosPaginados.map((recibo) => (
                                <div
                                    key={recibo.id}
                                    className="bg-white rounded-2xl border p-4 shadow-sm"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <p className="font-semibold">
                                                <span className="font-semibold text-gray-800">Serie:</span>{" "} {recibo.serie} - {recibo.folio}
                                            </p>
                                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                                <Wallet className="w-5 h-5 text-red-600" />
                                            </div>
                                            <p className="text-sm text-gray-500">
                                                <span className="font-semibold text-gray-800">Total neto:</span> {" "} {recibo.total}
                                            </p>
                                        </div>

                                        <div className="flex justify-end gap-2">

                                            <button
                                                onClick={() =>
                                                    router.visit(`/pdfdownload/${recibo.id}`)
                                                }
                                                className="p-2 border rounded-lg hover:bg-gray-100 transition"
                                            >
                                                <Eye size={16} />
                                            </button>

                                            <a
                                                href={`/generarPDF/${recibo.id}`}
                                                download
                                                target="_blank"
                                                className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                            >
                                                <Download size={16} />
                                            </a>

                                            <a
                                                href={recibo.directorio}
                                                download
                                                className="p-2 bg-red-600 text-white rounded-lg hover:bg-gray-800 transition"
                                            >
                                                <FileCode2 size={16} />
                                            </a>

                                        </div>
                                    </div>

                                    <div className="space-y-2 text-sm">
                                        <p>
                                            <span className="font-semibold text-gray-800">Nomina:</span>{" "}
                                            {new Date(recibo.fecha_final_pago).toLocaleDateString(
                                                "es-MX",
                                                {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric",
                                                }
                                            )}
                                        </p>

                                        <p className="break-all">
                                            <span className="font-semibold text-gray-800">UUID:</span>{" "}
                                            {recibo.uuid}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="flex justify-between items-center px-6 py-4 border-t">
                        <span className="text-sm text-gray-500">
                            Página {pagina} de {totalPaginas}
                        </span>

                        <div className="flex gap-2">

                            <button
                                onClick={() => setPagina(pagina - 1)}
                                disabled={pagina === 1}
                                className="px-3 py-1 border rounded-lg disabled:opacity-40"
                            >
                                <ArrowLeft size={16} />

                            </button>

                            <button
                                onClick={() => setPagina(pagina + 1)}
                                disabled={pagina === totalPaginas}
                                className="px-3 py-1 border rounded-lg disabled:opacity-40"
                            >
                                <ArrowRight size={16} />

                            </button>

                        </div>
                    </div>

                </div>

            </div>

        </AppLayout >
    );
}