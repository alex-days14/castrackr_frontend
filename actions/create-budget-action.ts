"use server"
import getToken from "@/src/auth/token"
import { draftBudgetSchema, errorResponseSchema, successSchema } from "@/src/schemas"
import { revalidatePath, revalidateTag } from "next/cache"

type ActionStateType = {
    errors: {},
    success: string,
    error: string
}
export async function createBudget(prevState: ActionStateType, formData: FormData) {

    const budget = draftBudgetSchema.safeParse({
        name: formData.get('name'),
        amount: formData.get('amount')
    })
    if (!budget.success) {
        const errors = budget.error.flatten().fieldErrors
        return {
            errors,
            success: '',
            error: ""
        }
    }

    const url = `${process.env.API_URL}/budgets`
    const req = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify(budget.data)
    })
    const json = await req.json()
    if(!req.ok){
        const { message } = errorResponseSchema.parse(json)
        return {
            errors: {},
            success: "",
            error: message
        }
    }

    revalidatePath("/admin")

    const { message } = successSchema.parse(json)

    return {
        errors: {},
        success: message,
        error: ""
    }
}