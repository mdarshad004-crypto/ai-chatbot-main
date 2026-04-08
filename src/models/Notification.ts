import mongoose, { Schema, model, models } from "mongoose";

const NotificationSchema = new Schema(
    {
        userId: { type: String, required: false }, // if null, it's global
        title: { type: String, required: true },
        message: { type: String, required: true },
        type: { type: String, enum: ["info", "warning", "success", "error"], default: "info" },
        isRead: { type: Boolean, default: false },
        readBy: [{ type: String, default: [] }], // Array of user IDs who have read this
        link: { type: String },
        createdAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

const Notification = models.Notification || model("Notification", NotificationSchema);
export default Notification;
