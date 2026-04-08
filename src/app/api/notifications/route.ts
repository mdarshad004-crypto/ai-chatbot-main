import { NextResponse } from "next/server";
import { auth } from "@/auth";
import Notification from "@/models/Notification";
import mongoose from "mongoose";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const session = await auth();
    const userId = searchParams.get("userId") || session?.user?.id;

    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGODB_URI!);
        }

        console.log(`[NotificationDB] Fetching for userId: ${userId}`);

        const rawNotifications = await Notification.find({
            $or: [{ userId }, { userId: "GLOBAL" }]
        })
            .sort({ createdAt: -1 })
            .limit(20);

        const notifications = rawNotifications.map(n => {
            const doc = n.toObject();
            const isRead = doc.userId === "GLOBAL"
                ? (Array.isArray(doc.readBy) && doc.readBy.includes(userId))
                : doc.isRead;
            return { ...doc, isRead };
        });

        const unreadCount = await Notification.countDocuments({
            $or: [
                { userId, isRead: false },
                { userId: "GLOBAL", readBy: { $nin: [userId] } }
            ]
        });

        console.log(`[NotificationDB] Found ${unreadCount} unread for ${userId}`);

        return NextResponse.json({ notifications, unreadCount });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// Mark as read
export async function PATCH(req: Request) {
    const { searchParams } = new URL(req.url);
    const session = await auth();
    const userId = searchParams.get("userId") || session?.user?.id;

    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id } = await req.json();
        if (mongoose.connection.readyState === 0) await mongoose.connect(process.env.MONGODB_URI!);

        console.log(`[NotificationDB] PATCH request - ID: ${id}, User: ${userId}`);

        if (id === 'all') {
            // Mark all personal as read
            const personalRes = await Notification.updateMany(
                { userId, isRead: false },
                { isRead: true }
            );
            // Mark all global as read by adding this user to readBy
            const globalRes = await Notification.updateMany(
                { userId: "GLOBAL", readBy: { $ne: userId } },
                { $addToSet: { readBy: userId } }
            );

            console.log(`[NotificationDB] Mark All Result - Personal: ${personalRes.modifiedCount}, Global: ${globalRes.modifiedCount}`);
        } else {
            const notif = await Notification.findById(id);
            if (!notif) {
                return NextResponse.json({ error: "Notification not found" }, { status: 404 });
            }

            if (notif.userId === "GLOBAL") {
                console.log(`[NotificationDB] Marking GLOBAL ${id} as read for ${userId}`);
                await Notification.updateOne({ _id: id }, { $addToSet: { readBy: userId } });
            } else {
                console.log(`[NotificationDB] Marking PERSONAL ${id} as read for ${userId}`);
                await Notification.updateOne({ _id: id, userId }, { isRead: true });
            }
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("[NotificationDB] PATCH Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
