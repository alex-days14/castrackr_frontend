"use client"
import { editBudget } from "@/actions/edit-budget-action";
import BudgetForm from "./BudgetForm";
import CreateBudgetLoader from "./CreateBudgetLoader";
import { useRouter } from "next/navigation";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { Budget } from "@/src/schemas";

type EditBudgetFormProps = {
    budget: Budget
}
export default function EditBudgetForm({ budget }: EditBudgetFormProps) {

    const router = useRouter()

    const editBudgetWithId = editBudget.bind(null, budget.id)
    const [state, dispatch] = useFormState(editBudgetWithId, { 
        errors: {},
        success: "",
        error: "",
     });

    useEffect(() => {
        if (state.error) {
            toast.error(state.error);
        }
        if (state.success) {
            toast.success(state.success);
            setTimeout(() => {
                router.push("/admin");
            }, 1)
        }
    }, [state, router]);

    const errors = state.errors;

    return (
        <form action={dispatch} className="mt-10 space-y-3" noValidate>
            <BudgetForm budget={budget} errors={errors} />

            <CreateBudgetLoader options={{ pendingValue: "Guardando...", value: "Editar Presupuesto" }} />
        </form>
    );
}