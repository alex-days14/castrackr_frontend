import { resetPassword } from "@/actions/reset-password-action";
import { ActionStateType } from "@/src/schemas";
import { useEffect, useRef } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";

type FormState = {
    success: string,
    error: string
}
type Options = {
    onSuccess?: () => void
    onError?: () => void
}

export function useFormToasts(state: FormState, options?: Options) {
    useEffect(() => {
        if(state?.error){
            options?.onError?.()
            toast.error(state.error)
        }
        if(state?.success){
            options?.onSuccess?.()
            toast.success(state.success)
        }
    }, [state?.error, state?.success])
}

/* type ActionFunction<T> = 
  | ((prevState: T) => Promise<T>) 
  | ((prevState: T, formData: FormData) => Promise<T>) */

type ActionFunction<T> = ((prevState: ActionStateType<T>) => Promise<ActionStateType<T>>)
| ((prevState: ActionStateType<T>, formData: FormData) => Promise<ActionStateType<T>>)

type Dispatch<T> = T extends (prevState: infer S, formData: FormData) => Promise<infer R> ? (formData: FormData) => void : () => void

export function useFormWithToasts<T>(action: ActionFunction<T>, initialState: ActionStateType<T> & Options/* , options?: Options */) {
    const { onError, onSuccess, ...formState } = initialState
    const options = { onError, onSuccess }
    const [state, dispatch] = useFormState(action as any, formState)
    useEffect(() => {
        if(state?.error){
            options?.onError?.()
            toast.error(state.error)
            console.log(state.error)
        }
        if(state?.success){
            options?.onSuccess?.()
            toast.success(state.success)
            console.log(state.success)
        }
    }, [state?.error, state?.success])
    return { state, dispatch }
}