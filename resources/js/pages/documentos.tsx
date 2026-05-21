import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from "react";
import bg from "@/images/documentos.png";
import { router } from '@inertiajs/react';
import { Download, Eye, IdCard, User, Hash, FileText, Search, ArrowLeft, ArrowRight } from "lucide-react";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Documentos',
        href: '/documentos'
    }
];

export default function Documentos() {
    const [documentosEmpleados, setDocumentosEmpleados] = useState([]);
    const [datosEmpleado, setDatosEmpleado] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [pagina, setPagina] = useState(1);
    const porPagina = 5;
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {

        const obtenerDocumentosEmpleado = async () => {
            try {

                const response = await fetch(route("documentos.empleado"), {
                    credentials: "same-origin"
                });
                const data = await response.json();

                setDocumentosEmpleados(data.documentos);

            } catch (error) {
                console.error("Error obteniendo comprobantes:", error);
            }
        };

        const obtenerDatosPorEmpleado = async () => {
            try {

                const response = await fetch(route("contacto.empleado"), {
                    credentials: "same-origin"
                });
                const data = await response.json();

                setDatosEmpleado(data.empleado[0]);

            } catch (error) {
                console.error("Error obteniendo empleado:", error);
            }
        }

        obtenerDatosPorEmpleado();
        obtenerDocumentosEmpleado();

    }, []);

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

    const documentosFiltrados = documentosEmpleados.filter((doc) =>
        normalizar(doc.nombre_documento).includes(normalizar(busqueda))
    );

    const documentosPaginados = documentosFiltrados.slice(
        (pagina - 1) * porPagina,
        pagina * porPagina
    );

    const totalPaginas = Math.ceil(documentosFiltrados.length / porPagina);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Inicio" />

            <div className="flex flex-col gap-8 p-4">

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Mis documentos
                    </h1>

                    <div className="relative w-full sm:w-72">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Buscar documento..."
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm
                   focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
                   transition"
                        />

                    </div>
                </div>



                <div className="relative overflow-hidden rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 to-white p-4 
                    md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <h3 className="font-semibold text-red-700">
                            Todos tus documentos en un solo lugar
                        </h3>

                        <p className="text-sm text-gray-600">
                            Aquí puedes consultar y descargar los documentos que la empresa ha compartido contigo.
                        </p>
                    </div>
                    <div className="hidden md:block opacity-90">
                        <img
                            src={bg}
                            alt="Documentos"
                            className="w-42 absolute p-2 right-6 bottom-0"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-1">

                    <div className="flex items-center gap-3 bg-white border rounded-xl p-2 hover:shadow-md transition">
                        <IdCard className="text-red-500" />
                        <div>
                            <p className="text-xs text-gray-500">RFC</p>
                            <p className="font-semibold break-all">{datosEmpleado.rfc}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white border rounded-xl p-2 hover:shadow-md transition">
                        <User className="text-blue-500" />
                        <div>
                            <p className="text-xs text-gray-500">CURP</p>
                            <p className="font-semibold break-all">{datosEmpleado.curp}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white border rounded-xl p-2 hover:shadow-md transition">
                        <Hash className="text-green-500" />
                        <div>
                            <p className="text-xs text-gray-500">NSS</p>
                            <p className="font-semibold break-all">{datosEmpleado.no_seguro_social}</p>
                        </div>
                    </div>

                </div>

                <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">

                    <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
                        <h2 className="font-semibold text-gray-700">Documentos</h2>
                        <span className="text-sm text-gray-500">
                            {documentosFiltrados.length} registros
                        </span>
                    </div>

                    {!isMobile ? (

                        <div className="hidden lg:block overflow-x-auto">
                            <table className="w-full text-sm text-left">

                                <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wide">
                                    <tr>
                                        <th className="p-4">Documento</th>
                                        <th className="p-4">Fecha de carga</th>
                                        <th className="p-4 text-center">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {documentosPaginados.map((doc) => (
                                        <tr
                                            key={doc.id}
                                            className="border-t hover:bg-gray-50 transition"
                                        >

                                            <td className="p-4">
                                                <div className="flex items-center gap-3">

                                                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                                        <FileText className="w-5 h-5 text-red-600" />
                                                    </div>

                                                    <span className="font-medium text-gray-800">
                                                        {doc.nombre_documento}
                                                    </span>

                                                </div>
                                            </td>

                                            {/* FECHA */}
                                            <td className="p-4 text-gray-500">
                                                {new Date(doc.created_at).toLocaleDateString("es-MX", {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric"
                                                })}
                                            </td>

                                            <td className="p-4">
                                                <div className="flex justify-center gap-2">

                                                    <button
                                                        onClick={() =>
                                                            router.visit(`/verDocumento/${doc.id}`, {
                                                                data: {
                                                                    nombre: doc.nombre_documento
                                                                }
                                                            })
                                                        }
                                                        className="p-2 border rounded-lg hover:bg-gray-100 transition"
                                                    >
                                                        <Eye size={16} />
                                                    </button>

                                                    <a
                                                        href={doc.ruta_ubicacion}
                                                        download
                                                        className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                                    >
                                                        <Download size={16} />
                                                    </a>

                                                </div>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (

                        <div className="lg:hidden space-y-3">

                            {documentosPaginados.map((doc) => (

                                <div
                                    key={doc.id}
                                    className="bg-white border w-full rounded-xl p-2 shadow-sm"
                                >

                                    <div className="flex items-start gap-2">

                                        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                                            <FileText className="w-5 h-5 text-red-600" />
                                        </div>

                                        <div className="flex-1 min-w-0">

                                            <p className="font-medium text-gray-800 line-clamp-2 break-words">
                                                {doc.nombre_documento}
                                            </p>

                                            <p className="text-sm text-gray-500 mt-1">
                                                {new Date(doc.created_at).toLocaleDateString("es-MX", {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric"
                                                })}
                                            </p>

                                            <div className="gap-2 mt-4">

                                                <button
                                                    onClick={() =>
                                                        router.visit(`/verDocumento/${doc.id}`, {
                                                            data: {
                                                                nombre: doc.nombre_documento
                                                            }
                                                        })
                                                    }
                                                    className="flex-1 p-2 w-50 mb-2 border rounded-lg hover:bg-gray-100 transition flex items-center justify-center"
                                                >
                                                    <Eye size={12} />
                                                </button>

                                                <a
                                                    href={doc.ruta_ubicacion}
                                                    download
                                                    className="flex-1 p-2 w-50 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center"
                                                >
                                                    <Download size={12} />
                                                </a>

                                            </div>

                                        </div>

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

        </AppLayout>

    );
}