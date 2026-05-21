import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import bg from "@/images/conectaFondo.png";
import { Pyramid } from "lucide-react";

export default function Welcome() {

    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Conecta">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-white via-red-50 to-red-100">

                {/* shapes fondo */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute top-40 -right-40 w-96 h-96 bg-red-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                </div>

                <header className="flex justify-between items-center px-6 py-6 backdrop-blur-sm bg-white/70">

                    <h1 className="flex items-center gap-2 text-2xl font-bold text-red-700 tracking-wide">
                        <Pyramid className="w-6 h-6 text-red-700" />
                        Conecta
                    </h1>

                    <nav className="flex gap-6 items-center">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="inline-block rounded-md border border-transparent px-5 py-1.5 text-sm font-medium text-red-700 hover:border-red-300 hover:bg-red-50 transition"
                            >
                                Inicio
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="inline-block rounded-md border border-transparent px-5 py-1.5 text-sm font-medium text-red-700 hover:border-red-300 hover:bg-red-50 transition"
                                >
                                    Ingresar
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="inline-block rounded-md border border-transparent px-5 py-1.5 text-sm font-medium text-red-700 hover:border-red-300 hover:bg-red-50 transition"
                                >
                                    Registro
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">

                    {/* texto */}
                    <div>

                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">

                            Gestión inteligente de
                            <span className="text-red-700"> documentos y nómina</span>

                        </h1>

                        <p className="text-lg text-gray-600 mb-10 max-w-lg">
                            Centraliza, organiza y administra la documentación
                            de manera inteligente, segura y moderna.
                        </p>

                        <div className="flex gap-5">
                            {auth.user ? (

                                <Link
                                    href={route('dashboard')}
                                    className="px-8 py-4 bg-red-700 text-white rounded-xl shadow-xl hover:bg-red-800 transition transform hover:-translate-y-1"
                                >
                                    Inicio
                                </Link>

                            ) : (
                                <>

                                    <Link
                                        href={route('login')}
                                        className="px-8 py-4 bg-red-700 text-white rounded-xl shadow-xl hover:bg-red-800 transition transform hover:-translate-y-1"
                                    >
                                        Iniciar sesión
                                    </Link>

                                    <Link
                                        href={route('register')}
                                        className="px-8 py-4 border border-gray-300 rounded-xl hover:bg-white transition"
                                    >
                                        Crear cuenta
                                    </Link>
                                </>

                            )}

                        </div>

                    </div>

                    {/* imagen */}
                    <div className="flex justify-center">

                        <img
                            src={bg}
                            className="w-full max-w-lg drop-shadow-2xl animate-[float_6s_ease-in-out_infinite]"
                            alt="Conecta"
                        />

                    </div>

                </section >

                <footer className="text-center text-sm text-gray-500 py-6">
                    Palco © {new Date().getFullYear()}. Todos los derechos reservados.
                </footer>
                <div className="hidden h-14.5 lg:block"></div>
            </div >
        </>
    );
}
