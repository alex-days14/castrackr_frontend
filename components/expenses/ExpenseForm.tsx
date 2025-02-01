import { ExpenseFormData } from "@/src/schemas"
import ErrorMessage from "../ui/ErrorMessage"


type ExpenseFormProps = {
    errors?: {
        name?: string[]
        amount?: string[]
    },
    expense?: ExpenseFormData
}
export default function ExpenseForm({ errors, expense }: ExpenseFormProps) {
    return (
        <>
            <div className="mb-5">
                <label htmlFor="name" className="text-sm uppercase font-bold">
                    Nombre Gasto
                </label>
                <input
                    id="name"
                    className="w-full p-3  border border-gray-100  bg-white"
                    type="text"
                    placeholder="Nombre del Gasto"
                    name="name"
                    defaultValue={expense?.name}
                />
                {errors?.name && <ErrorMessage>{errors.name[0]}</ErrorMessage>}
            </div>

            <div className="mb-5">
                <label htmlFor="amount" className="text-sm uppercase font-bold">
                    Cantidad Gasto
                </label>
                <input
                    id="amount"
                    className="w-full p-3  border border-gray-100 bg-white"
                    type="number"
                    placeholder="Cantidad Gasto"
                    name="amount"
                    defaultValue={expense?.amount}
                />
                {errors?.amount && <ErrorMessage>{errors.amount[0]}</ErrorMessage>}
            </div>
        </>
    )
}