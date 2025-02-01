"use server"

import { errorResponseSchema, successSchema, tokenSchema } from "@/src/schemas"

type ActionStateType = {
    errors: string[],
    success: string
}
export async function validateToken(token: string, prevState: ActionStateType): Promise<ActionStateType> {

    const resetPasswordToken = tokenSchema.safeParse(token)
    if(!resetPasswordToken.success){
        return {
            errors: resetPasswordToken.error.errors.map(error => error.message),
            success: ""
        }
    }

    const url = `${process.env.API_URL}/auth/validate-token`
    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ token: resetPasswordToken.data })
    })
    const json = await req.json()
    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            errors: [message],
            success: ""
        }
    }

    const { message } = successSchema.parse(json)

    return {
        errors: [],
        success: message
    }
}