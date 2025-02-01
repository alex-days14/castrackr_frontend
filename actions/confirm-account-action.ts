"use server"

import { errorResponseSchema, successSchema, tokenSchema } from "@/src/schemas"

type ActionStateType = {
    errors: string[]
    success: string
}
export async function confirmAccount(token: string, prevState: ActionStateType) {

    const confirmToken = tokenSchema.safeParse(token)
    if(!confirmToken.success){
        return {
            errors: confirmToken.error.errors.map(error => error.message),
            success: ""
        }
    }

    // ? confirmar el usuario
    const url = `${process.env.API_URL}/auth/confirm-account`
    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            token: confirmToken.data
        })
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