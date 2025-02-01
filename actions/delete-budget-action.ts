"use server"

import getToken from "@/src/auth/token"
import { Budget, errorResponseSchema, passwordValidationSchema, successSchema } from "@/src/schemas"
import { revalidatePath, revalidateTag } from "next/cache"

type ActionStateType = {
    fieldError: string
    error: string
    success: string
}
export async function deleteBudget(id: Budget["id"], prevState: ActionStateType, formData: FormData) {

    const parsed = passwordValidationSchema.safeParse(formData.get("password"))
    if(!parsed.success){
        return {
            fieldError: parsed.error?.errors[0].message,
            error: "",
            success: ""
        }
    }

    const token = getToken()
    const checkPasswordUrl = `${process.env.API_URL}/auth/user/check-password`
    const checkPasswordReq = await fetch(checkPasswordUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ password: parsed.data })
    })
    const checkPassword = await checkPasswordReq.json()
    if(!checkPasswordReq.ok){
        const { message } = errorResponseSchema.parse(checkPassword)
        return {
            fieldError: "",
            error: message,
            success: ""
        }
    }

    const deleteBudgetUrl = `${process.env.API_URL}/budgets/${id}`
    const deleteBudgetReq = await fetch(deleteBudgetUrl, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`,
        }
    })
    const deleteBudgetJson = await deleteBudgetReq.json()
    if(!deleteBudgetReq.ok){
        const { message } = errorResponseSchema.parse(deleteBudgetJson)
        return {
            fieldError: "",
            error: message,
            success: ""
        }
    }

    revalidatePath("/admin")
    
    const { message } = successSchema.parse(deleteBudgetJson)

    return {
        fieldError: "",
        error: "",
        success: message
    }
}