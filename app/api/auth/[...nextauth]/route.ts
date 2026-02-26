import NextAuth, { type AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { db } from "@/lib/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "email", type: "email" },
                password: { label: "password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                const user = await db.select().from(users).where(eq(users.email, credentials.email)).then(res => res[0]);

                if (!user) return null;

                const passwordMatch = await bcrypt.compare(credentials.password, user.password);

                if (!passwordMatch) return null;

                return {
                    id: user.id.toString(),
                    email: user.email,
                    name: user.name,
                }
            },
        })
    ],
    callbacks: {
        async jwt({ user, token }) {

            if (user) {
                token.id = user.id;
            }
            return token;
        },

        async session({ session, token }) {

            if (token && session.user) {
                session.user.id = Number(token.id);
            }

            return session;
        },
    },
    session: {
        strategy: 'jwt',
    },
    pages: {
        signIn: '/signin'
    },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST }