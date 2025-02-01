import { useFormStatus } from "react-dom";

type CreateBudgetLoaderProps = {
    options: {
        pendingValue: string,
        value: string
    }
}
export default function CreateBudgetLoader({ options }: CreateBudgetLoaderProps) {
    const { pending } = useFormStatus()
    const { pendingValue, value } = options
    return (
        <button
            type="submit"
            className={`bg-amber-500 w-full p-3 text-white uppercase font-bold hover:bg-amber-600 cursor-pointer transition-colors disabled:opacity-50`}
            value='Crear Presupuesto'
            disabled={pending}
        >
            {pending ? pendingValue : value}
        </button>
    );
}