import Logo from "@/components/ui/Logo";
import ToastNotification from "@/components/ui/ToastNotification";
import { isAlreadyAuth } from "@/src/auth/dal";
import React from "react";

export default async function layout({ children }: { children: React.ReactNode }) {

    /* await isAlreadyAuth() */

    return (
        <>
        <div className="lg:grid lg:grid-cols-2 lg:min-h-screen">
            <div className="bg-purple-950 bg-auth bg-no-repeat bg-10 lg:bg-30 bg-left-bottom">
                <div className="w-96 mx-auto py-10 lg:py-20">
                    <Logo />
                </div>
            </div>

            <div className="p-10 lg:py-28">
                <div className="max-w-3xl mx-auto">
                    {children}
                </div>
            </div>
        </div>

        <ToastNotification />
        </>
    );
}
