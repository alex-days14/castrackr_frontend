import { z } from "zod";

export const registerSchema = z.object({
    email: z.string()
                .nonempty("El email no puede estar vacío")
                .email("El email no es válido"),
    name: z.string()
                .nonempty("El nombre es requerido"),
    password: z.string()
                .min(8, "La contraseña debe tener al menos 8 caracteres"),
    password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
    message: "Las contraseñas no coinciden",
    path: ["password_confirmation"]
})
export type RegisterSchema = z.infer<typeof registerSchema>

export const loginSchema = z.object({
    email: z.string()
                .nonempty("El email no puede estar vacío")
                .email("El email no es válido"),
    password: z.string()
                .nonempty("La contraseña es requerida")
})
export type LoginFormData = z.infer<typeof loginSchema>


export const userSchema = z.object({
    id: z.number(),
    name: z.string(),
    email: z.string().email()
})
export type User = z.infer<typeof userSchema>

export const forgotPasswordSchema = z.object({
    email: z.string()
    .email("El email no es válido")
    .nonempty("El email no puede estar vacío")
})

export const resetPasswordSchema = z.object({
    password: z.string()
            .min(8, {message: 'El Password debe ser de al menos 8 caracteres'}),
    password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
    message: "Los Passwords no son iguales",
    path: ["password_confirmation"]
});
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>

export const changePasswordSchema = z.object({
    prevPassword: z.string().nonempty("La contraseña actual es requerida"),
    password: z.string()
            .min(8, {message: 'La nueva contraseña debe ser de al menos 8 caracteres'}),
    password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
    message: "Los Passwords no son iguales",
    path: ["password_confirmation"]
}).refine((data) => data.prevPassword !== data.password && (data.prevPassword.length > 0), {
    message: "La nueva contraseña no puede ser igual a la anterior",
    path: ["prevPassword"]
});
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>

export const updateProfileSchema = z.object({
    email: z.string()
                .nonempty("El email no puede estar vacío")
                .email("El email no es válido"),
    name: z.string()
                .nonempty("El nombre es requerido"),
})
export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>

export const draftExpenseSchema = z.object({
    name: z.string()
            .min(1, {message: 'El Nombre del gasto es obligatorio'}),
    amount: z.coerce.
            number({message: 'Cantidad no válida'})
            .min(1, {message: 'Cantidad no válida'}),
})
export type ExpenseFormData = z.infer<typeof draftExpenseSchema>
export const expenseAPIResponseSchema = z.object({
    id: z.number(),
    name: z.string(),
    amount: z.string(),
    budgetId: z.number(),
    createdAt: z.string(),
    updatedAt: z.string()
})
export type Expense = z.infer<typeof expenseAPIResponseSchema>

export const draftBudgetSchema = z.object({
    name: z.string()
            .min(1, {message: 'El Nombre del presupuesto es obligatorio'}),
    amount: z.coerce.
            number({message: 'Cantidad no válida'})
            .min(1, {message: 'Cantidad no válida'}),
})

export const budgetAPIResponseSchema = z.object({
    id: z.number(),
    name: z.string(),
    amount: z.string(),
    userId: z.number(),
    createdAt: z.string(),
    updatedAt: z.string(),
    expenses: z.array(expenseAPIResponseSchema)
})
export type Budget = z.infer<typeof budgetAPIResponseSchema>

export const budgetsAPIResponseSchema = z.array(budgetAPIResponseSchema.omit({ expenses: true }))

export const passwordValidationSchema = z.string().nonempty("La contraseña es requerida")


export const successSchema = z.object({
    message: z.string()
})
export const errorResponseSchema = z.object({
    message: z.string()
})
export type ErrorResponse = z.infer<typeof errorResponseSchema>
export const tokenSchema = z.string({ message: "Token inválido" }).length(6, "Token inválido")
export const idSchema = z.number().int()

export type ActionStateType<T = object> = {
    fields?: {
        [k in keyof T]?: string[]
    }
    error: string
    success: string
}