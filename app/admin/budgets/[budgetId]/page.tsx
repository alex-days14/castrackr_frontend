import ProgressBar from "@/components/budgets/ProgressBar";
import AddExpenseButton from "@/components/expenses/AddExpenseButton";
import ExpenseMenu from "@/components/expenses/ExpenseMenu";
import Amount from "@/components/ui/Amount";
import ModalContainer from "@/components/ui/ModalContainer";
import { getBudgetById } from "@/src/services/budgets";
import { cashify, formatDate } from "@/src/utils";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: { budgetId: string } }): Promise<Metadata> {
    const budget = await getBudgetById(+params.budgetId)
    return {
        title: `CashTrackr - ${budget.name}`,
        description: `Administra tus gastos en ${budget.name}`,
    }
}

export default async function page({ params }: { params: { budgetId: string } }) {
    
    const budget = await getBudgetById(+params.budgetId)

    const totalSpent = budget.expenses.reduce((acc, expense) => acc + +expense.amount, 0)
    const remaining = +budget.amount - totalSpent
    const percentageUsed = +((totalSpent/+budget.amount) * 100).toPrecision(3)

    return (
        <>
            <div className='flex justify-between items-center'>
                <div>
                    <h1 className="font-black text-4xl text-purple-950">{budget.name}</h1>
                    <p className="text-xl font-bold">Administra tus {''} <span className="text-amber-500">gastos</span></p>
                </div>

                <AddExpenseButton />
            </div>

            {budget.expenses.length ? (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 mt-10">
                        <ProgressBar percentage={percentageUsed} />
                        <div className="flex flex-col justify-center items-center md:items-start gap-5">
                            <Amount label="Presupuesto Inicial" amount={+budget.amount}/>
                            <Amount label="Disponible" amount={remaining}/>
                            <Amount label="Gastado" amount={totalSpent}/>
                        </div>
                    </div>

                    <h2 className="font-bold text-xl text-purple-950 mt-10 ">Gastos en este presupuesto</h2>

                    <ul role="list" className="divide-y divide-gray-300 border shadow-lg mt-10 ">
                        {budget.expenses.map((expense) => (
                            <li key={expense.id} className="flex justify-between gap-x-6 p-5">
                                <div className="flex min-w-0 gap-x-4">
                                    <div className="min-w-0 flex-auto space-y-2">
                                        <p className="text-2xl font-semibold text-gray-900">
                                            {expense.name}
                                        </p>
                                        <p className="text-xl font-bold text-amber-500">
                                            {cashify(+expense.amount)}
                                        </p>
                                        <p className='text-gray-500  text-sm'>
                                            Agregado; <span className="font-bold">{formatDate(expense.createdAt)}</span>
                                        </p>
                                    </div>

                                </div>

                                <ExpenseMenu expenseId={expense.id} />
                            </li>
                        ))}
                    </ul>
                </>
            ) : (
                <p>No hay gastos en este presupuesto</p>
            )}

            <ModalContainer />
        </>
    );
}