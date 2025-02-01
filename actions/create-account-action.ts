"use server"

import { errorResponseSchema, registerSchema, RegisterSchema, successSchema } from "@/src/schemas"

type Register = keyof RegisterSchema
type Errors = {
    [k in Register]?: string
}
type ActionStateType = {
    errors: object,
    success: string,
    error: string
}

export async function register(prevState: ActionStateType, formData: FormData) {
    const registerFormData = {
        email: formData.get("email"),
        name: formData.get("name"),
        password: formData.get("password"),
        password_confirmation: formData.get("password_confirmation"),
    }
    
    // ? validar
    const register = registerSchema.safeParse(registerFormData)
    if(!register.success){
        const errors: Errors = Object.fromEntries(register.error.errors.map(({ path, message }) => [path[0], message]))
        return {
            errors: register.error.flatten().fieldErrors,
            success: "",
            error: ""
        }
    }

    // ? registrar al usuario
    const url = `${process.env.API_URL}/auth/register`
    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: register.data.name,
            email: register.data.email,
            password: register.data.password,
        })
    })
    const json = await req.json()
    if(req.status == 409){
        const error = errorResponseSchema.parse(json)
        return {
            errors: {},
            success: "",
            error: error.message
        }
    }
    const { message } = successSchema.parse(json)

    return { 
        errors: {},
        success: message,
        error: ""
    }
}