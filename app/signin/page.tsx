import { SignInForm } from "@/components/SignInForm";

export default function SignInPage () {
    return (
        <div className="h-screen flex p-10 bg-white">
            <div className="lg:w-1/2 hidden lg:flex flex-col items-start justify-between p-10 bg-black rounded-2xl">
                <div className="flex flex-col items-start space-y-2">
                    <h1 className="text-white text-4xl font-extrabold">SemaFacts</h1>
                    <p className="text-white text-md font-medium">Sign In to SemaFacts Dashboard</p>
                </div>
                <p className="text-white text-sm font-medium">SemaFacts</p>
            </div>
            <div className="lg:w-1/2 w-full flex flex-col items-center justify-center">
                <SignInForm />
            </div>
        </div>
    );
}