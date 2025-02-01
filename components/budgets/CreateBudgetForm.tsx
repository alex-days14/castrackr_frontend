"use client";

import { createBudget } from "@/actions/create-budget-action";
import { useFormState } from "react-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";
import Loading from "./CreateBudgetLoader";
import { useRouter } from "next/navigation";
import BudgetForm from "./BudgetForm";

export default function CreateBudgetForm() {

    const router = useRouter()

    const [state, dispatch] = useFormState(createBudget, {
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
            }, 100)
        }
    }, [state, router]);

    const errors = state.errors;

    return (
        <form action={dispatch} className="mt-10 space-y-3" noValidate>
            <BudgetForm errors={errors} />

            <Loading options={{ pendingValue: "Creando...", value: "Crear Presupuesto" }} />
        </form>
    );
}
