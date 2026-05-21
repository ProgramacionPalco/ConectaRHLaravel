import AppLogoIcon from '@/components/app-logo-icon';
import { Link } from '@inertiajs/react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: AuthLayoutProps) {
    return (
        <div className="bg-gradient-to-br from-white via-red-50 to-red-100 flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 ">
            <div className="w-full max-w-sm ">
                
                <div className="flex flex-col gap-8 ">
                    <div className="flex flex-col items-center gap-4">
                        <Link href={route('home')} className="flex flex-col items-center gap-2 font-medium">
                            <div className="mb-1 flex items-center justify-center">
                                <AppLogoIcon className="w-70 h-auto drop-shadow-md" />
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className="text-4xl font-extrabold text-gray-900 text-center tracking-tight">
                                {title}
                            </h1>

                            <p className="mt-3 text-base text-gray-500 text-center max-w-sm">
                                {description}
                            </p>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
