"use server";

import { users } from "@/db/schema";
import { db } from "@/lib/db";
import { z } from "zod";
import bcrypt from 'bcrypt';

// 1. schema for validation
const SignInSchema = z.object({
    name: z.string().min(1, "name is required"),
    email: z.email({ error: "email is required" }),
    password1: z.string().min(6, "Password must be at least 6 characters"),
    password2: z.string().min(6, "Password confirmation is required"),

}).refine((data) => data.password1 === data.password2, {
    message: "Passwords do not match",
    path: ["password2"], // points the error to password2
});


// 2. state type for action return
type SignInState = {
    success?: boolean;
    error?: string;
}

export async function SignUpAction(prevState: SignInState, formData: FormData): Promise<SignInState> {

    // 3. parse data
    const parsedData = SignInSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        password1: formData.get("password1"),
        password2: formData.get("password2"),
    });

    console.log("parsed data", parsedData);

    // 4. if parsing fails return error
    if (!parsedData.success) {
        console.log(parsedData.error);
        return ({ error: JSON.parse(parsedData.error.message)[0].message});
    }

    // 5. sign in the user - try/catch

    try {
        const hashedPassword = await bcrypt.hash(parsedData.data.password1, 10)
        
        await db.insert(users).values({
            name: parsedData.data.name,
            email: parsedData.data.email,
            password: hashedPassword,
        })

        return ({ success: true })

    } catch (error) {
        return ({ error: error?.toString() })
    }
}