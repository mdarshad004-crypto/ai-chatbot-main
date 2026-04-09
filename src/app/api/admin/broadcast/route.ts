import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import Notification from "@/models/Notification";
import mongoose from "mongoose";

export async function POST(req: Request) {
    // Dynamically import auth to avoid executing NextAuth setup at module-eval time
    // which can cause build-time failures when Next collects route data.
    const authModule = await import("@/auth");
    const session = authModule?.auth ? await authModule.auth() : null;
    const { searchParams } = new URL(req.url);
    const userId = session?.user?.id || searchParams.get("userId");

    // Basic security: Only allow specific admin (you can change this to your email)
    // For demo, I'll allow all authenticated users, but you should restrict this.
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, message, type, link } = await req.json();

    if (!title || !message) {
        return NextResponse.json({ error: "Title and Message are required" }, { status: 400 });
    }

    try {
    const client = await clientPromise;
    if (!client) return NextResponse.json({ error: 'Missing or invalid MONGODB_URI' }, { status: 500 });
    const db = client.db();

        // Create one global notification instead of individual ones
        // This is more efficient since we don't have a 'users' collection yet
        const globalNotification = new Notification({
            userId: "GLOBAL",
            title,
            message,
            type: type || "info",
            link: link || "",
            isRead: false,
        });

        // Connect mongoose if not already
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGODB_URI!);
        }

        await globalNotification.save();

        return NextResponse.json({ success: true, count: 1 });
    } catch (error: any) {
        console.error("Broadcast failed:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
