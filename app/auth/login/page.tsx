import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CashTrackr - Iniciar Sesión",
  description: "Inicia sesión en CashTrackr y controla tus finanzas personales",
};

export default function page() {
  return (
    <>
      <h1 className="font-black text-6xl text-purple-950">Iniciar Sesión</h1>
      <p className="text-3xl font-bold">
        y controla tus <span className="text-amber-500">finanzas</span>
      </p>

      <LoginForm />

      <nav className="flex flex-col items-center mt-10 space-y-4">
        <Link href={"/auth/register"} className="text-gray-700">¿Aún no tienes una cuenta? Crear Cuenta</Link>

        <Link href={"/auth/forgot-password"} className="text-gray-700">¿Olvidaste tu contraseña?</Link>
      </nav>
    </>
  );
}
