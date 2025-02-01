import { cache } from "react"
import { Budget, budgetAPIResponseSchema, idSchema } from "../schemas"
import { notFound, redirect } from "next/navigation"
import getToken from "../auth/token"


export const getBudgetById = cache(async (budgetId: Budget["id"]) => {
    const parsedBudgetId = idSchema.safeParse(budgetId)
    if(!parsedBudgetId.success){
        redirect("/admin")
    }
    const token = getToken()
    const url = `${process.env.API_URL}/budgets/${budgetId}`
    const req = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`
        },
        next: {
            tags: ["budget", String(budgetId)]
        }
    })
    const json = await req.json()
    if(!req.ok){
        notFound()
    }
    const budget = budgetAPIResponseSchema.parse(json)
    return budget
})