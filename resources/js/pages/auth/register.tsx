import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

interface RegisterForm {
    name: string;
    email: string;
    rfc: string;
    password: string;
    password_confirmation: string;
}

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<RegisterForm>({
        name: '',
        email: '',
        rfc: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout title="Crea una cuenta" description="Introduce tus datos a continuación para crear tu cuenta.">
            <Head title="Registro" />
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute top-40 -right-40 w-96 h-96 bg-red-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                </div>

             <div className="flex justify-center mt-1 mb-2">
                <div className="w-16 h-1 bg-red-600 rounded-full"></div>
            </div>
            <form className="flex flex-col gap-6" onSubmit={submit}>
                <div className="grid gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="name"
                            className='text-sm font-medium text-gray-700'
                        >Nombre</Label>
                        <Input
                            id="name"
                            type="text"
                            className="space-y-4 shadow-sm"

                            required
                            autoFocus
                            tabIndex={1}
                            autoComplete="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            disabled={processing}
                            placeholder="Nombre completo"
                        />
                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email"
                            className='text-sm font-medium text-gray-700'
                        >Correo</Label>
                        <Input
                            id="email"
                            type="email"
                            className="space-y-4 shadow-sm"

                            required
                            tabIndex={2}
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            disabled={processing}
                            placeholder="correo@ejemplo.com"
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="rfc"
                            className='text-sm font-medium text-gray-700'
                        >Rfc</Label>
                        <Input
                            id="rfc"
                            type="text"
                            className="space-y-4 shadow-sm"

                            required
                            tabIndex={3}
                            autoComplete="rfc"
                            value={data.rfc}
                            onChange={(e) => setData('rfc', e.target.value)}
                            disabled={processing}
                            placeholder="Rfc"
                        />
                        <InputError message={errors.rfc} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password"
                            className='text-sm font-medium text-gray-700'
                        >Contraseña</Label>
                        <Input
                            id="password"
                            type="password"
                            className="space-y-4 shadow-sm"

                            required
                            tabIndex={4}
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            disabled={processing}
                            placeholder="Contraseña"
                        />
                        <InputError message={errors.password} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password_confirmation"
                            className='text-sm font-medium text-gray-700'
                        >Confirmar contraseña</Label>
                        <Input
                            id="password_confirmation"
                            type="password"
                            className="space-y-4 shadow-sm"

                            required
                            tabIndex={5}
                            autoComplete="new-password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            disabled={processing}
                            placeholder="Confirmar contraseña"
                        />
                        <InputError message={errors.password_confirmation} />
                    </div>

                    <Button type="submit" className="px-8 py-4 bg-red-700 text-white rounded-xl shadow-xl hover:bg-red-800 transition transform hover:-translate-y-1" 
                        tabIndex={6} disabled={processing}>
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        Crear cuenta
                    </Button>
                </div>

                <div className="text-muted-foreground text-center text-sm">
                    Ya tienes una cuenta?{' '}
                    <TextLink href={route('login')} tabIndex={7}>
                        Iniciar sesion
                    </TextLink>
                </div>
            </form>
        </AuthLayout>
    );
}
