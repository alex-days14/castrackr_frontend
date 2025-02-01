import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CashTrackr - Crear Cuenta",
  description:
    "Crea una cuenta en CashTrackr y controla tus finanzas personales"
};

export default function page() {
    return (
        <>
            <h1 className="font-black text-6xl text-purple-950">Crear una cuenta</h1>
            <p className="text-3xl font-bold">
                y controla tus <span className="text-amber-500">finanzas</span>
            </p>

            <RegisterForm />

            <nav className="flex flex-col items-center mt-10 space-y-4">
                <Link href={"/auth/login"} className="text-gray-700">¿Ya tienes una cuenta? Iniciar Sesión</Link>

                <Link href={"/auth/forgot-password"} className="text-gray-700">¿Olvidaste tu contraseña?</Link>
            </nav>
        </>
    );
}
