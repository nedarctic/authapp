"use client";

import { useActionState } from "react";
import { SignUpAction } from "@/actions/auth.actions";
import Link from "next/link";

export function SignUpForm() {

    const initialState = {
        success: false,
        error: undefined,
    }
    const [state, formAction, pending] = useActionState(SignUpAction, initialState);

    return (
        <form action={formAction}
            className="flex flex-col items-start justify-center w-72 space-y-2">
                <div className="flex flex-col items-start w-full">
                <label className="text-black text-sm font-normal">Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder="name"
                    required
                    className="px-4 py-2 border-2 border-gray-500 focus:border-black rounded-lg w-full text-black text-sm font-medium" />
            </div>
            <div className="flex flex-col items-start w-full">
                <label className="text-black text-sm font-normal">Email</label>
                <input
                    type="email"
                    name="email"
                    placeholder="email"
                    required
                    className="px-4 py-2 border-2 border-gray-500 focus:border-black rounded-lg w-full text-black text-sm font-medium" />
            </div>
            <div className="flex flex-col items-start w-full">
                <label className="text-black text-sm font-normal">Password</label>
                <input type="password"
                    name="password1"
                    placeholder="password"
                    required
                    className="px-4 py-2 border-2 border-gray-500 focus:border-black rounded-lg w-full text-black text-sm font-medium" />
            </div>
            <div className="flex flex-col items-start w-full">
                <label className="text-black text-sm font-normal">Password (again)</label>
                <input type="password"
                    name="password2"
                    placeholder="Re-type password"
                    required
                    className="px-4 py-2 border-2 border-gray-500 focus:border-black rounded-lg w-full text-black text-sm font-medium" />
            </div>
            {state.error && (<p className="text-red-600 text-sm font-normal">{state.error}</p>)}
            {state.success && (<p className="text-green-600 text-sm font-normal">Signed up successfully!</p>)}
            <button type="submit"
                className="mt-2 flex flex-col items-center justify-center px-4 py-2 rounded-full bg-black text-white text-md font-semibold w-full" >
                {pending ? "Signing in..." : "Sign Up"}
            </button>
            <p className="font-normal text-sm text-gray-700 underline-offset-1">Already have an account? <Link className="text-sm font-bold text-black underline" href={"/signin"}>Sign In</Link></p>
        </form>
    );
}