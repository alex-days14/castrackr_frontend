"use client"
import { validateToken } from "@/actions/validate-token-action";
import { PinInput, PinInputField } from "@chakra-ui/pin-input";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";

type ValidateTokenFormProps = {
    setIsValidToken: Dispatch<SetStateAction<boolean>>
    token: string
    setToken: Dispatch<SetStateAction<string>>
}
export default function ValidateTokenForm({ setIsValidToken, token, setToken }: ValidateTokenFormProps) {

    const [isComplete, setIsComplete] = useState(false)

    const validateTokenInput = validateToken.bind(null, token)
    const [{ errors, success }, dispatch] = useFormState(validateTokenInput, {
        errors: [],
        success: ""
    })

    useEffect(() => {
        if(isComplete){
            dispatch()
        }
    }, [isComplete, dispatch])

    useEffect(() => {
        if(errors.length){
            errors.forEach(error => {
                toast.error(error)
            })
        }
        if(success){
            setIsValidToken(true)
            toast.success(success)
        }
    }, [errors, success, setIsValidToken])

    const handleChange = (token: string) => {
        setIsComplete(false)
        setToken(token)
    }

    const handleComplete = () => {
        setIsComplete(true)
    }

    return (
        <>
            <p className="text-3xl font-bold">Ingresa el código que recibiste
                <span className="text-amber-500"> por email</span>
            </p>
            <div className="flex justify-center gap-5 my-10">
                <PinInput
                    value={token}
                    onChange={handleChange}
                    onComplete={handleComplete}
                >
                    <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
                    <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
                    <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
                    <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
                    <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
                    <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
                </PinInput>
            </div>
        </>
    )
}