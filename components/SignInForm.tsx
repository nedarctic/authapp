"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function SignInForm() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const response = await signIn("credentials", {
            email,
            password,
            redirect: false,
            callbackUrl: "/chat"
        });

        console.log("Sign in response:", response);
        

        if (response?.error) {
            
            setLoginError("Invalid email or password");
            return;
        }

        router.push(response?.url || "/chat");        
    }

    return (
        <form onSubmit={handleLogin} className="flex flex-col items-start justify-center w-72 space-y-2">

            <div className="flex flex-col items-start space-y-2 w-full">
                <label className="text-black text-sm font-normal">Email</label>
                <input type="email" onChange={e => setEmail(e.target.value)} placeholder="email" required className="px-4 py-2 border-2 border-gray-500 focus:border-black rounded-lg w-full text-black text-sm font-medium" />
            </div>
            <div className="flex flex-col items-start space-y-2 w-full">
                <label className="text-black text-sm font-normal">Password</label>
                <input type="password" onChange={e => setPassword(e.target.value)} placeholder="password" required className="px-4 py-2 border-2 border-gray-500 focus:border-black rounded-lg w-full text-black text-sm font-medium" />
            </div>

            {loginError && (<p className="text-red-600 text-sm font-normal">{loginError}</p>)}

            <button type="submit" className="flex flex-col items-center justify-center px-4 py-2 rounded-full bg-black text-white text-md font-semibold w-full" >Sign In</button>

        </form>
    );
}