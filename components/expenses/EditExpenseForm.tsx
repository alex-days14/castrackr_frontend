import { DialogTitle } from "@headlessui/react";
import ExpenseForm from "./ExpenseForm";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { ExpenseFormData } from "@/src/schemas";
import { useFormState } from "react-dom";
import editExpense from "@/actions/edit-expense-action";
import { useFormToasts } from "@/hooks/useFormWithToasts";

export default function EditExpenseForm({
  closeModal,
}: {
  closeModal: () => void;
}) {
  const params = useParams();
  const budgetId = +params.budgetId;

  const searchParams = useSearchParams();
  const expenseId = +searchParams.get("editExpenseId")!;

  const [expense, setExpense] = useState<ExpenseFormData>();

  const editExpenseWithId = editExpense.bind(null, { budgetId, expenseId });
  const [state, dispatch] = useFormState(editExpenseWithId, {
    fields: {},
    error: "",
    success: "",
  });

  useEffect(() => {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/admin/api/budgets/${budgetId}/expenses/${expenseId}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => setExpense(data));
  }, [budgetId, expenseId]);

  useFormToasts(state, {
    onSuccess: () => {
      closeModal();
    },
  });

  if (!expense)
    return (
      <>
        <div className="bg-gray-100 w-full p-4 my-5"></div>
        <div className="bg-gray-100 w-full p-4"></div>
        <div className="bg-gray-200 w-full shadow-lg rounded-lg p-40 mt-10 border"></div>
      </>
    );

  return (
    <>
      <DialogTitle as="h3" className="font-black text-4xl text-purple-950 my-5">
        Editar Gasto
      </DialogTitle>
      <p className="text-xl font-bold">
        Edita los detalles de un {""}
        <span className="text-amber-500">gasto</span>
      </p>
      <form
        action={dispatch}
        className="bg-gray-100 shadow-lg rounded-lg p-10 mt-10 border"
        noValidate
      >
        <ExpenseForm expense={expense} errors={{}} />
        <input
          type="submit"
          className="bg-amber-500 w-full p-3 text-white uppercase font-bold hover:bg-amber-600 cursor-pointer transition-colors"
          value="Guardar Cambios"
        />
      </form>
    </>
  );
}
