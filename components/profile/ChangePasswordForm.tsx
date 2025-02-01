"use client"

import { changePassword } from "@/actions/change-password-action"
import { useFormWithToasts } from "@/hooks/useFormWithToasts"
import { ChangePasswordFormData } from "@/src/schemas"
import ErrorMessage from "../ui/ErrorMessage"
import { useRef } from "react"

export default function ChangePasswordForm() {

    const ref = useRef<HTMLFormElement>(null)

    const { state, dispatch } = useFormWithToasts<ChangePasswordFormData>(changePassword, {
        fields: {},
        error: "",
        success: "",
        onSuccess: () => ref.current?.reset()
    })

    return (
        <>
            <form
                action={dispatch}
                className="mt-14 space-y-5"
                noValidate
                ref={ref}
            >
                <div className="flex flex-col gap-5">
                    <label
                        className="font-bold text-2xl"
                        htmlFor="prevPassword"
                    >Password Actual</label>
                    <input
                        id="current_password"
                        type="password"
                        placeholder="Password Actual"
                        className="w-full border border-gray-300 p-3 rounded-lg"
                        name="prevPassword"
                    />
                    {state.fields?.prevPassword && <ErrorMessage>{state.fields.prevPassword[0]}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-5">
                    <label
                        className="font-bold text-2xl"
                        htmlFor="password"
                    >Nuevo Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Password de Registro"
                        className="w-full border border-gray-300 p-3 rounded-lg"
                        name="password"
                    />
                    {state.fields?.password && <ErrorMessage>{state.fields.password[0]}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-5">
                    <label
                        htmlFor="password_confirmation"
                        className="font-bold text-2xl"
                    >Repetir Password</label>

                    <input
                        id="password_confirmation"
                        type="password"
                        placeholder="Repite Password de Registro"
                        className="w-full border border-gray-300 p-3 rounded-lg"
                        name="password_confirmation"
                    />
                    {state.fields?.password_confirmation && <ErrorMessage>{state.fields.password_confirmation[0]}</ErrorMessage>}
                </div>

                <input
                type="submit"
                value='Cambiar Password'
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-black  text-xl cursor-pointer"
                />
            </form>
        </>
    )
}