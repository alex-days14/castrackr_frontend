"use server"

import getToken from "@/src/auth/token";
import { ActionStateType, Budget, draftExpenseSchema, errorResponseSchema, Expense, ExpenseFormData, successSchema } from "@/src/schemas";
import { revalidatePath } from "next/cache";

type Fields = {
    [k in keyof ExpenseFormData]?: string[]
}
type EditState = ActionStateType<Fields>
export default async function editExpense({ budgetId, expenseId }: { budgetId: Budget["id"], expenseId: Expense["id"] }, prevState: EditState, formData: FormData): Promise<EditState> {

    const expenseData = Object.fromEntries(formData)
    const expense = draftExpenseSchema.safeParse(expenseData)
    if(!expense.success){
        return {
            fields: expense.error.flatten().fieldErrors,
            error: '',
            success: ''
        }
    }

    const token = getToken()
    const url = `${process.env.API_URL}/budgets/${budgetId}/expenses/${expenseId}`
    const req = await fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(expense.data)
    })
    const json = await req.json()

    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            fields: {},
            error: message,
            success: ''
        }
    }

    revalidatePath(`/admin/budgets/${budgetId}`)

    const { message } = successSchema.parse(json)

    return {
        fields: {},
        error: '',
        success: message
    }
}