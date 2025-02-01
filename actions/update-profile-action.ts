"use server"

import getToken from "@/src/auth/token";
import { ActionStateType, errorResponseSchema, successSchema, UpdateProfileFormData, updateProfileSchema } from "@/src/schemas";
import { revalidatePath } from "next/cache";

export async function updateProfile(prevState: ActionStateType<UpdateProfileFormData>, formData: FormData): Promise<ActionStateType<UpdateProfileFormData>> {

    const data = Object.fromEntries(formData)
    const updateProfile = updateProfileSchema.safeParse(data)
    if(!updateProfile.success){
        return {
            fields: updateProfile.error.flatten().fieldErrors,
            error: '',
            success: ''
        }
    }

    const token = getToken()
    const url = `${process.env.API_URL}/auth/user/`
    const req = await fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ email: updateProfile.data.email, name: updateProfile.data.name})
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

    revalidatePath("/admin/profile/settings")

    const { message } = successSchema.parse(json)

    return {
        fields: {},
        error: '',
        success: message,
    }
}