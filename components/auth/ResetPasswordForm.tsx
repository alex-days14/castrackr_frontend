"use client";

import { resetPassword } from "@/actions/reset-password-action";
import { Dispatch, FormEvent, SetStateAction, useEffect, useRef } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";
import ErrorMessage from "../ui/ErrorMessage";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ResetPasswordFormData, resetPasswordSchema } from "@/src/schemas";
import Loading from "../budgets/CreateBudgetLoader";
import { useRouter } from "next/navigation";

type ResetPasswordFormProps = {
  setIsValidToken: Dispatch<SetStateAction<boolean>>;
  token: string;
  setToken: Dispatch<SetStateAction<string>>;
};
export default function ResetPasswordForm({
  setIsValidToken,
  token,
  setToken,
}: ResetPasswordFormProps) {
  const ref = useRef<HTMLFormElement>(null);

  const router = useRouter();

  const resetPasswordWithToken = resetPassword.bind(null, token);
  const [state, dispatch] = useFormState(resetPasswordWithToken, {
    success: "",
    error: "",
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      password_confirmation: "",
    },
  });

  useEffect(() => {
    if (state.error) {
      toast.error(state.error);
    }
    if (state.success) {
      reset();
      toast.success(state.success);
      setTimeout(() => {
        router.push("/auth/login");
      }, 100);
    }
  }, [state]);

  const onSubmit = (data: ResetPasswordFormData) => {
    const formData = new FormData();
    formData.append("password", data.password);
    formData.append("password_confirmation", data.password_confirmation);
    dispatch(formData);
  };

  return (
    <>
      <p className="text-3xl font-bold">
        Introduce tu nueva
        <span className="text-amber-500"> contraseña</span>
      </p>
      <form
        ref={ref}
        action={dispatch}
        className="mt-14 space-y-5"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-5">
          <label className="font-bold text-2xl">Password</label>

          <input
            type="password"
            placeholder="Password de Registro"
            className="w-full border border-gray-300 p-3 rounded-lg"
            /* name="password" */
            {...register("password")}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <label className="font-bold text-2xl">Repetir Password</label>

          <input
            id="password_confirmation"
            type="password"
            placeholder="Repite Password de Registro"
            className="w-full border border-gray-300 p-3 rounded-lg"
            /* name="password_confirmation" */
            {...register("password_confirmation")}
          />
          {errors.password_confirmation && (
            <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
          )}
        </div>

        <input
          type="submit"
          value="Guardar Password"
          className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-black  text-xl cursor-pointer block"
        />
        <Loading />
      </form>
    </>
  );
}
