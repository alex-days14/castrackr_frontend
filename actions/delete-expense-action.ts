"use server"

import getToken from "@/src/auth/token";
import { ActionStateType, Budget, errorResponseSchema, Expense, idSchema, successSchema } from "@/src/schemas";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export default async function deleteExpense({ budgetId, expenseId}: { budgetId: Budget["id"], expenseId: Expense["id"] }, prevState: ActionStateType): Promise<ActionStateType> {

    const parsedBudgetId = idSchema.safeParse(budgetId)
    const parsedExpenseId = idSchema.safeParse(expenseId)
    console.log(parsedBudgetId, parsedExpenseId)
    if(!parsedBudgetId.success || !parsedExpenseId.success){
        redirect(`/admin/budgets/${budgetId}`)
    }

    const token = getToken()
    const url = `${process.env.API_URL}/budgets/${budgetId}/expenses/${expenseId}`
    const req = await fetch(url, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    const json = await req.json()
    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            error: message,
            success: ""
        }
    }

    revalidatePath(`/admin/budgets/${budgetId}`)

    const { message } = successSchema.parse(json)

    return {
        error: "",
        success: message
    }
}