import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

export default async function ChatPage() {
    const session = await getServerSession(authOptions);
    console.log("session at the chat page:", session);

    if (!session) {
        redirect("/signin");
    }

    return <div className="h-screen w-full flex justify-between p-10 bg-white">

        <p className="text-black text-md font-medium">Chat App</p>
        <LogoutButton />
    </div>;
}