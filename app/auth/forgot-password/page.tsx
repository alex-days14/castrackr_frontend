import type { Metadata } from "next";
import Link from "next/link";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "CashTrackr - Olvidé mi contraseña",
  description:
    "Recupera tu contraseña de CashTrackr y controla tus finanzas personales",
};

export default function page() {
  return (
    <>
      <h1 className="font-black text-6xl text-purple-950">
        ¿Olvidaste tu contraseña?
      </h1>
      <p className="text-3xl font-bold">
        con tu email puedes{" "}
        <span className="text-amber-500">reestablecerla</span>
      </p>

      <ForgotPasswordForm />

      <nav className="flex flex-col items-center mt-10 space-y-4">
        <Link href={"/auth/register"} className="text-gray-700">¿Aún no tienes una cuenta? Crear Cuenta</Link>

        <Link href={"/auth/login"} className="text-gray-700">¿Ya tienes una cuenta? Iniciar Sesión</Link>
      </nav>
    </>
  );
}
