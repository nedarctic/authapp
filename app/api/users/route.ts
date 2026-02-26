import { users } from "@/db/schema";
import { db } from "@/lib/db";
import { eq } from "drizzle-orm";
import { NextResponse, NextRequest } from "next/server";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route"
// import { redirect } from "next/navigation";
// import { getServerSession } from "next-auth";

export async function GET() {

    // const session = await getServerSession(authOptions);

    // if (!session) {
    //     redirect("/signin")
    // }

    try {
        const allUsers = await db.select().from(users);

        return NextResponse.json(allUsers);
    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" });
    }
}

export async function DELETE(req: NextRequest) {

    // const session = await getServerSession(authOptions);

    // if (!session) {
    //     redirect("/signin")
    // }

    const body = await req.json();

    const { id } = body;

    if (!id) {
        return NextResponse.json({
            error: "ID was not provided",
            status: 400
        })
    }

    try {
        const user = await db.select().from(users).where(eq(users.id, id))
        console.log("user to be deleted:", user)

        await db.delete(users).where(eq(users.id, id))
        return NextResponse.json({ success: true, data: user })
    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Unkown error" })
    }
}