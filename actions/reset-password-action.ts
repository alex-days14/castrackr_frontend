"use server"
import { errorResponseSchema, ResetPasswordFormData, resetPasswordSchema, successSchema } from "@/src/schemas"
import { parse } from "path"


type AllowedKeys = keyof ResetPasswordFormData
type Errors = {
    [k in AllowedKeys]?: string
}
type ActionStateType = {
    success: string,
    error: string
}
export async function resetPassword(token: string, prevState: ActionStateType, formData: FormData): Promise<ActionStateType> {

    const resetPasswordData = Object.fromEntries(formData)
    const parsed = resetPasswordSchema.safeParse(resetPasswordData)
    if(!parsed.success){
        return {
            success: "",
            error: "Invalid data"
        }
    }

    const url = `${process.env.API_URL}/auth/reset-password/${token}`
    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ password: parsed.data.password })
    })
    const json = await req.json()
    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            success: "",
            error: message
        }
    }

    const { message } = successSchema.parse(json)

    return {
        success: message,
        error: ""
    }
}