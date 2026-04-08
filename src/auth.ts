import NextAuth from "next-auth"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import clientPromise from "@/lib/mongodb"

if (!process.env.MONGODB_URI) {
    console.warn("MONGODB_URI is missing. Database features will not work.");
}

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: process.env.MONGODB_URI ? MongoDBAdapter(clientPromise) : undefined,
    callbacks: {
        session: ({ session, user }) => ({
            ...session,
            user: {
                ...session.user,
                id: user.id,
            },
        }),
    },
    secret: process.env.AUTH_SECRET,
    providers: [], // Add your providers here
})
