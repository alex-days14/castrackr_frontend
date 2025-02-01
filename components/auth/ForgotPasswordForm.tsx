"use client"

import { forgotPassword } from "@/actions/forgot-password-action"
import { useFormState } from "react-dom"
import ErrorMessage from "../ui/ErrorMessage"
import { useEffect, useRef } from "react"
import { toast } from "react-toastify"

export default function ForgotPasswordForm() {

    const ref = useRef<HTMLFormElement>(null)

    const [{ errors, success, error }, dispatch] = useFormState(forgotPassword, {
        errors: {},
        success: "",
        error: ""
    })

    useEffect(() => {
        if(error){
            toast.error(error)
        }
        if(success){
            ref.current?.reset()
            toast.success(success)
        }
    }, [success, error])

    return (
        <form 
            action={dispatch}
            className=" mt-14 space-y-5"
            noValidate
            ref={ref}
        >
            <div className="flex flex-col gap-2 mb-10">
                <label
                className="font-bold text-2xl"
                >Email</label>
        
                <input
                    type="email"
                    placeholder="Email de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg"
                    name="email"
                />
                {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
            </div>
        
            <input 
                type="submit"
                value='Enviar Instrucciones'
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-black  text-xl cursor-pointer "
            />
        </form>
    )
}