import PasswordResetHandler from "@/components/auth/PasswordResetHandler";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "CashTrackr - Reestablecer Contraseña",
    description: "Recupera el acceso a tu cuenta de CashTrackr y sigue controlando tus finanzas",
};

export default function page() {
    return (
        <>
            <h1 className="font-black text-6xl text-purple-950">Reestablecer Password</h1>

            <PasswordResetHandler />

            <nav className="flex flex-col items-center mt-10 space-y-4">
                <Link href={"/auth/register"} className="text-gray-700">¿Aún no tienes una cuenta? Crear Cuenta</Link>

                <Link href={"/auth/login"} className="text-gray-700">¿Ya tienes una cuenta? Iniciar Sesión</Link>
            </nav>
        </>
    );
}