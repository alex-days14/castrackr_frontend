"use server"
import getToken from "@/src/auth/token";
import { ActionStateType, ChangePasswordFormData, changePasswordSchema, errorResponseSchema, successSchema } from "@/src/schemas";

export async function changePassword(prevState: ActionStateType<ChangePasswordFormData>, formData: FormData): Promise<ActionStateType<ChangePasswordFormData>> {

    const data = Object.fromEntries(formData);
    const changePassword = changePasswordSchema.safeParse(data)
    if(!changePassword.success){
        console.log(changePassword.error.flatten().fieldErrors)
        return {
            fields: changePassword.error.flatten().fieldErrors,
            error: "",
            success: ""
        }
    }

    const token = getToken()
    const url = `${process.env.API_URL}/auth/user/change-password`
    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ prevPassword: changePassword.data.prevPassword, password: changePassword.data.password })
    })
    const json = await req.json()
    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            fields: {},
            error: message,
            success: ""
        }
    }

    const { message } = successSchema.parse(json)

    return {
        fields: {},
        error: "",
        success: message
    }
}