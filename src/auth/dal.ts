import "server-only"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { userSchema } from "../schemas"
import { cache } from "react"
import getToken from "./token"

// ? Data Access Layer

export const verifySession = cache(async () => {
    const token = getToken()
    if(!token){
        redirect("/auth/login")
    }
    const url = `${process.env.API_URL}/auth/user`
    const req = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    const session = await req.json()
    const result = userSchema.safeParse(session)
    if(!result.success){
        /* cookies().delete("CASHTRACKR_TOKEN") */
        redirect("/auth/login")
    }

    return {
        user: result.data,
        isAuth: true
    }
})

export const isAlreadyAuth = cache(async () => {
    const { isAuth } = await verifySession()
    if(isAuth){
        redirect("/admin")
    }
})