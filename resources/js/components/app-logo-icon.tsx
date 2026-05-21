import { SVGAttributes } from 'react';
import bg from "@/images/imagenLogin.png";

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
    
        <img src={bg}
        className="w-full max-w-lg drop-shadow-2xl animate-[float_6s_ease-in-out_infinite]" {...props}
        alt="Conecta" />
   
    );
}
