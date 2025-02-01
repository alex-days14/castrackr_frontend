"use server"

import { errorResponseSchema, forgotPasswordSchema, successSchema } from "@/src/schemas"

type ActionStateType = {
    errors: {
        email?: string
    },
    success: string,
    error: string
}
export async function forgotPassword(prevSate: ActionStateType, formData: FormData) : Promise<ActionStateType> {

    const forgotPassword = forgotPasswordSchema.safeParse({
        email: formData.get("email")
    })
    if(!forgotPassword.success){
        const errors = Object.fromEntries(forgotPassword.error.errors.map(({ path, message }) => [path[0], message]))
        return {
            errors,
            success: "",
            error: ""
        }
    }

    const url = `${process.env.API_URL}/auth/forgot-password`
    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(forgotPassword.data)
    })
    const json = await req.json()
    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            errors: {},
            success: "",
            error: message
        }
    }

    const { message } = successSchema.parse(json)

    return {
        errors: {},
        success: message,
        error: ""
    }
}