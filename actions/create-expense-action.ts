"use server"

import getToken from "@/src/auth/token"
import { Budget, draftExpenseSchema, errorResponseSchema, ExpenseFormData, successSchema, ActionStateType } from "@/src/schemas"
import { revalidatePath } from "next/cache"

type AllowedKeys = keyof ExpenseFormData
/* type ActionStateType = {
    fields: {
        [key in AllowedKeys]?: string[]
    }
    error: string
    success: string
} */
export default async function createExpense(budgetId: Budget["id"], prevSate: ActionStateType<ExpenseFormData>, formData: FormData): Promise<ActionStateType<ExpenseFormData>> {

    const expenseData = Object.fromEntries(formData)
    const parsed = draftExpenseSchema.safeParse(expenseData)
    if(!parsed.success){
        const fields = parsed.error.flatten().fieldErrors
        return {
            fields: {},
            error: "",
            success: ""
        }
    }

    const token = getToken()
    const url = `${process.env.API_URL}/budgets/${budgetId}/expenses`
    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(parsed.data)
    })
    const json = await req.json()
    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            fields: { },
            error: message,
            success: ""
        }
    }

    revalidatePath(`/admin/budgets/${budgetId}`)

    const { message } = successSchema.parse(json)

    return {
        fields: { },
        error: "",
        success: message
    }
}