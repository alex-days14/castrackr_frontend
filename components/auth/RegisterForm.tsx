"use client"

import { register } from "@/actions/create-account-action";
import { useFormState } from "react-dom";
import ErrorMessage from "../ui/ErrorMessage";
import AlertMessage from "../ui/AlertMessage";
import { useEffect, useRef } from "react";

export default function RegisterForm() {

    const ref = useRef<HTMLFormElement>(null);
    const [state, dispatch] = useFormState(register, {
        errors: {},
        success: "",
        error: ""
    }); // ! Las nuevas versiones de Next.js usan useActionState en lugar de useFormState

    useEffect(() => {
        if(state.success){
            ref.current?.reset();
        }
    }, [state])

    return (
        <form
            ref={ref}
            action={dispatch}
            className="mt-14 space-y-5"
            noValidate
        >
            {state.success && <AlertMessage>{state.success}</AlertMessage>}
            {state.error && <AlertMessage error>{state.error}</AlertMessage>}
            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-2xl"
                    htmlFor="email"
                >Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Email de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg"
                    name="email"
                />
                {state.errors.email && <ErrorMessage>{state.errors.email}</ErrorMessage>}
            </div>

            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-2xl"
                >Nombre</label>
                <input
                    type="name"
                    placeholder="Nombre de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg"
                    name="name"
                />
                {state.errors.name && <ErrorMessage>{state.errors.name}</ErrorMessage>}
            </div>

            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-2xl"
                >Password</label>
                <input
                    type="password"
                    placeholder="Password de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg"
                    name="password"
                />
                {state.errors.password && <ErrorMessage>{state.errors.password}</ErrorMessage>}
            </div>

            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-2xl"
                >Repetir Password</label>
                <input
                    id="password_confirmation"
                    type="password"
                    placeholder="Repite Password de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg"
                    name="password_confirmation"
                />
                {state.errors.password_confirmation && <ErrorMessage>{state.errors.password_confirmation}</ErrorMessage>}
            </div>

            <input
                type="submit"
                value='Registrarme'
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-black  text-xl cursor-pointer block disabled:opacity-50 transition-colors"
            />
        </form>
    );
}