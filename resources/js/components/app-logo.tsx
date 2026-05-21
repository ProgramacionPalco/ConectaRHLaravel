import AppLogoIcon from './app-logo-icon';
import bg from "@/images/logoPalcoLb.png";

export default function AppLogo() {
    return (
        <>
            <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-md">
                <img src={bg}
                className="w-full max-w-lg drop-shadow-2xl"
                alt="Conecta" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-none font-semibold">Conecta Palco</span>
            </div>
        </>
    );
}
