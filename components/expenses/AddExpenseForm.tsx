import { DialogTitle } from "@headlessui/react";
import ExpenseForm from "./ExpenseForm";
import { useFormState } from "react-dom";
import createExpense from "@/actions/create-expense-action";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useFormToasts, useFormWithToasts } from "@/hooks/useFormWithToasts";
import { ExpenseFormData } from "@/src/schemas";

type AddExpenseFormProps = {
  closeModal: () => void;
};
export default function AddExpenseForm({ closeModal }: AddExpenseFormProps) {
  const params = useParams();
  const budgetId = +params.budgetId;

  const createExpenseWithBudgetId = createExpense.bind(null, budgetId);
  const { state, dispatch } = useFormWithToasts<ExpenseFormData>(createExpenseWithBudgetId, {
    fields: { },
    error: "",
    success: "",
    onSuccess: () => closeModal()
  })

  return (
    <>
      <DialogTitle as="h3" className="font-black text-4xl text-purple-950 my-5">
        Agregar Gasto
      </DialogTitle>

      <p className="text-xl font-bold">
        Llena el formulario y crea un {""}
        <span className="text-amber-500">gasto</span>
      </p>
      <form
        action={dispatch}
        className="bg-gray-100 shadow-lg rounded-lg p-10 mt-10 border"
        noValidate
      >
        <ExpenseForm errors={state.fields} />
        <input
          type="submit"
          className="bg-amber-500 w-full p-3 text-white uppercase font-bold hover:bg-amber-600 cursor-pointer transition-colors"
          value="Registrar Gasto"
        />
      </form>
    </>
  );
}
