import { verifySession } from "@/src/auth/dal";
import getToken from "@/src/auth/token";
import { notFound } from "next/navigation";


export async function GET(req: Request, { params }: {params: { budgetId: string, expenseId: string }} ) {
    await verifySession()

    const token = getToken()
    const url = `${process.env.API_URL}/budgets/${params.budgetId}/expenses/${params.expenseId}`
    const response = await fetch(url, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
    const json = await response.json()
    if(!response.ok){
        return  Response.json(json, {status: response.status})
    }

    return Response.json(json)
}