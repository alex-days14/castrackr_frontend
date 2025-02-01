"use client";
import { confirmAccount } from "@/actions/confirm-account-action";
import { PinInput, PinInputField } from "@chakra-ui/pin-input";
import { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function ConfirmAccountForm() {
    const [token, setToken] = useState("");
    const [isComplete, setIsComplete] = useState(false);

    const router = useRouter();

    const confirmAccountWithToken = confirmAccount.bind(null, token);
    const [state, dispatch] = useFormState(confirmAccountWithToken, {
        errors: [],
        success: "",
    });

    useEffect(() => {
        if (isComplete) {
            dispatch();
        }
    }, [isComplete, dispatch]);

    useEffect(() => {
        if (state.errors) {
            state.errors.forEach((error) => {
                toast.error(error);
            });
        }
        if (state.success) {
            setToken("");
            toast.success(state.success);
            setTimeout(() => {
                router.push("/auth/login");
            }, 100);
        }
    }, [state, router]);

    const handleChange = (value: string) => {
        setIsComplete(false);
        setToken(value);
    };

    const handleComplete = () => {
        setIsComplete(true);
    };

    return (
        <>
            <div className="flex justify-center gap-5 my-10">
                <PinInput
                    value={token}
                    onChange={handleChange}
                    onComplete={handleComplete}
                    autoFocus
                >
                    <PinInputField className="h-10 w-10 rounded-lg border border-gray-300 placeholder-white text-center" />
                    <PinInputField className="h-10 w-10 rounded-lg border border-gray-300 placeholder-white text-center" />
                    <PinInputField className="h-10 w-10 rounded-lg border border-gray-300 placeholder-white text-center" />
                    <PinInputField className="h-10 w-10 rounded-lg border border-gray-300 placeholder-white text-center" />
                    <PinInputField className="h-10 w-10 rounded-lg border border-gray-300 placeholder-white text-center" />
                    <PinInputField className="h-10 w-10 rounded-lg border border-gray-300 placeholder-white text-center" />
                </PinInput>
            </div>
        </>
    );
}
