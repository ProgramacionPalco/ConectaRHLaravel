import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { ArrowLeft, Download } from "lucide-react";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Ver PDF',
        href: '/verPdf'
    }
];


export default function DocumentoPDF({ pdfUrl, nombre  }) {

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Documento" />

            <div className="h-screen flex flex-col bg-gray-50">

                <div className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">
                    <div>
                        <h1 className="text-lg font-semibold text-gray-800">
                            {nombre}
                        </h1>
                        <p className="text-sm text-gray-500">
                            Visualización del archivo
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => window.history.back()}
                            className="flex items-center gap-2 px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
                        >
                             <ArrowLeft size={16} /> Regresar
                        </button>
                        <a
                            href={pdfUrl}
                            download
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                        >
                            <Download size={16} /> Descargar
                        </a>
                    </div>
                </div>

                <div className="flex-1 p-4">
                    <div className="w-full h-full bg-white rounded-xl shadow-sm overflow-hidden border">
                        <iframe
                            src={pdfUrl}
                            className="w-full h-full"
                        />
                    </div>
                </div>

            </div>
        </AppLayout>
    );

}