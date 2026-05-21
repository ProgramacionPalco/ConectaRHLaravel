// Components
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <AuthLayout title="Olvidaste tu contraseña" description="Introduce tu correo para recibir un enlace de restablecimiento.">
            <Head title="Olvidaste tu contraseña" />
            {/* shapes fondo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="absolute top-40 -right-40 w-96 h-96 bg-red-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            </div>

            <div className="flex justify-center mt-3 mb-6">
                <div className="w-16 h-1 bg-red-600 rounded-full"></div>
            </div>
            {status && <div className="mb-4 text-center text-sm font-medium text-green-600">{status}</div>}

            <div className="space-y-6">
                <form onSubmit={submit}>
                    <div className="grid gap-2">
                        <Label htmlFor="email"
                            className='text-sm font-medium text-gray-700'
                        >Correo</Label>
                        <Input
                            id="email"
                            type="email"
                            className="space-y-4 shadow-sm"

                            name="email"
                            autoComplete="off"
                            value={data.email}
                            autoFocus
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="correo@ejemplo.com"
                        />

                        <InputError message={errors.email} />
                    </div>

                    <div className="my-6 flex items-center justify-start">
                        <Button className="px-8 py-4 bg-red-700 text-white rounded-xl shadow-xl hover:bg-red-800 transition transform hover:-translate-y-1" disabled={processing}>
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            Link para restablecer la contraseña
                        </Button>
                    </div>
                </form>

                <div className="text-muted-foreground space-x-1 text-center text-sm">
                    <span>O bien, regresar a</span>
                    <TextLink href={route('login')}>Iniciar sesion</TextLink>
                </div>
            </div>
        </AuthLayout>
    );
}
