import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
    try {
        const client = await clientPromise;
        if (!client) return NextResponse.json({ error: 'Missing or invalid MONGODB_URI' }, { status: 500 });
        const db = client.db();
        const collections = await db.listCollections().toArray();
        const names = collections.map(c => c.name);

        // Check 'users' count
        let usersCount = 0;
        if (names.includes("users")) {
            usersCount = await db.collection("users").countDocuments();
        }

        return NextResponse.json({ collections: names, usersCount });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
