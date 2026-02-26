"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
    return (
        <div className="h-10">
            <button className="flex flex-col items-center justify-center px-4 py-2 rounded-full bg-black text-white text-md font-semibold" onClick={() => signOut({ callbackUrl: "/signin" })}>
                Logout
            </button>
        </div>

    );
}