"use server"

import { errorResponseSchema, loginSchema } from "@/src/schemas"
import type { LoginFormData } from "@/src/schemas"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

type AllowedKeys = keyof LoginFormData
type ErrorsLogin = {
    [k in AllowedKeys]?: string
}
type ActionStateType = {
    errors: ErrorsLogin
    success: string
    error: string
}
export async function authenticateUser(prevState: ActionStateType, formData: FormData) {
    
    const loginData = {
        email: formData.get("email"),
        password: formData.get("password")
    }

    const { success, error, data } = loginSchema.safeParse(loginData)
    if(!success){
        const errors: ErrorsLogin = Object.fromEntries(error.errors.map(({ path, message }) => [path[0], message]))
        return {
            errors,
            success: "",
            error: ""
        }
    }
    const url = `${process.env.API_URL}/auth/login`
    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    })
    const json = await req.json()
    if(!req.ok){
        const { message } =  errorResponseSchema.parse(json)
        return {
            errors: {},
            success: "",
            error: message
        }
    }

    cookies().set({
        name: "CASHTRACKR_TOKEN",
        value: json,
        httpOnly: true,
        path: "/",
    })

    redirect("/admin")
}