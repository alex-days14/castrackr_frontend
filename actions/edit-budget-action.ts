"use server"

import getToken from "@/src/auth/token"
import { Budget, draftBudgetSchema, errorResponseSchema, successSchema } from "@/src/schemas"
import { revalidateTag } from "next/cache"

const defaultValues = {
    errors: {},
    success: "",
    error: "",
}
type ActionStateType = {
    errors: {},
    success: string,
    error: string
}
export async function editBudget(budgetId: Budget["id"], prevState: ActionStateType, formData: FormData) {

    const editData = Object.fromEntries(formData)
    const editBudget = draftBudgetSchema.safeParse(editData)
    if(!editBudget.success){
        return {
            ...defaultValues,
            errors: editBudget.error.flatten().fieldErrors
        }
    }

    const url = `${process.env.API_URL}/budgets/${budgetId}`
    const req = await fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify(editBudget.data)
    })
    const json = await req.json()
    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            ...defaultValues,
            error: message
        }
    }

    revalidateTag(String(budgetId))

    const { message } = successSchema.parse(json)
    
    return {
        ...defaultValues,
        success: message,
    }
}