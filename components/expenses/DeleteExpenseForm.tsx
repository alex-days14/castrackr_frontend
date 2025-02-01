import { useParams, useSearchParams } from "next/navigation";
import { DialogTitle } from "@headlessui/react";
import { useEffect, useState } from "react";
import { ErrorResponse, Expense, ExpenseFormData } from "@/src/schemas";
import { useFormState } from "react-dom";
import deleteExpense from "@/actions/delete-expense-action";
import {
  /* useFormToasts, */ useFormWithToasts,
} from "@/hooks/useFormWithToasts";
import ErrorMessage from "../ui/ErrorMessage";

type DeleteExpenseForm = {
  closeModal: () => void;
};

export default function DeleteExpenseForm({ closeModal }: DeleteExpenseForm) {
  const params = useParams();
  const budgetId = +params.budgetId;
  const searchParams = useSearchParams();
  const expenseId = +searchParams.get("deleteExpenseId")!;

  const [expense, setExpense] = useState<ExpenseFormData>();
  useEffect(() => {
    if (!Number.isInteger(budgetId) || !Number.isInteger(expenseId)) {
      closeModal();
    }
  }, []);

  useEffect(() => {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/admin/api/budgets/${budgetId}/expenses/${expenseId}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => setExpense(data));
  }, []);

  useEffect(() => {
    if (expense && !expense?.amount && !expense?.name) {
      closeModal();
    }
  }, [expense]);

  const deleteExpenseWithIds = deleteExpense.bind(null, {
    budgetId,
    expenseId,
  });
  /* const [state, dispatch] = useFormState(deleteExpenseWithIds, {
        error: "",
        success: ""
    })
    useFormToasts(state) */

  const { state, dispatch } = useFormWithToasts(deleteExpenseWithIds, {
    error: "",
    success: "",
    onSuccess: () => closeModal(),
  });

  if (!expense)
    return (
      <>
        <div className="bg-gray-100 w-full p-4 my-5"></div>
        <div className="bg-gray-100 w-1/3 p-4"></div>
        <div className="flex justify-between gap-5 mt-10">
          <div className="bg-amber-100 p-6 w-full"></div>
          <div className="bg-red-100 p-6 w-full"></div>
        </div>
      </>
    );

  return (
    <>
      <DialogTitle as="h3" className="font-black text-4xl text-purple-950 my-5">
        Eliminar Gasto
      </DialogTitle>
      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}
      <p className="text-xl font-bold">
        Confirma para eliminar el gasto de {""}
        <span className="text-amber-500">{expense.name}</span>
      </p>
      <p className="text-gray-600 text-sm">
        (Un gasto eliminado no se puede recuperar)
      </p>
      <div className="grid grid-cols-2 gap-5 mt-10">
        <button
          className="bg-amber-500 w-full p-3 text-white uppercase font-bold hover:bg-amber-600 cursor-pointer transition-colors"
          onClick={closeModal}
        >
          Cancelar
        </button>
        <button
          type="button"
          className="bg-red-500 w-full p-3 text-white uppercase font-bold hover:bg-red-600 cursor-pointer transition-colors"
          onClick={() => dispatch()}
        >
          Eliminar
        </button>
      </div>
    </>
  );
}
