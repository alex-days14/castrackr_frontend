"use client"
import { Budget } from "@/src/schemas";
import ErrorMessage from "../ui/ErrorMessage";


type BudgetFormProps = {
    errors?: {
        name?: string[] | undefined;
        amount?: string[] | undefined;
    },
    budget?: Budget
}
export default function BudgetForm({ errors, budget }: BudgetFormProps) {
    return (
        <>
            <div className="space-y-3">
                <label htmlFor="name" className="text-sm uppercase font-bold">
                    Nombre Presupuesto
                </label>
                <input
                    id="name"
                    className="w-full p-3  border border-gray-100 bg-slate-100"
                    type="text"
                    placeholder="Nombre del Presupuesto"
                    name="name"
                    defaultValue={budget?.name}
                />
                {errors?.name && <ErrorMessage>{errors.name[0]}</ErrorMessage>}
            </div>
            <div className="space-y-3">
                <label htmlFor="amount" className="text-sm uppercase font-bold">
                    Cantidad Presupuesto
                </label>
                <input
                    type="number"
                    id="amount"
                    className="w-full p-3  border border-gray-100 bg-slate-100"
                    placeholder="Cantidad Presupuesto"
                    name="amount"
                    defaultValue={budget?.amount}
                />
                {errors?.amount && <ErrorMessage>{errors.amount[0]}</ErrorMessage>}
            </div>
        </>
    );
}