"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X, Check, ExternalLink, Inbox } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

interface Notification {
    _id: string;
    title: string;
    message: string;
    type: "info" | "warning" | "success" | "error";
    isRead: boolean;
    link?: string;
    createdAt: string;
}

export default function NotificationDropdown({ onClose, onUpdateUnread }: { onClose: () => void, onUpdateUnread: (count: number) => void }) {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [unreadCount, setUnreadCount] = useState(0);
    const { user } = useAuth();

    const fetchNotifications = async () => {
        if (!user?.uid) return;
        try {
            const res = await fetch(`/api/notifications?userId=${user.uid}`);
            const data = await res.json();
            if (data.notifications) {
                setNotifications(data.notifications);
                setUnreadCount(data.unreadCount);
                onUpdateUnread(data.unreadCount);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, [user?.uid]);

    const markAsRead = async (id: string) => {
        if (!user?.uid) return;
        try {
            await fetch(`/api/notifications?userId=${user.uid}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });

            if (id === 'all') {
                setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
                setUnreadCount(0);
                onUpdateUnread(0);
            } else {
                setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
                setUnreadCount(prev => {
                    const next = Math.max(0, prev - 1);
                    onUpdateUnread(next);
                    return next;
                });
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="fixed md:absolute inset-x-4 md:inset-auto md:right-0 top-[70px] md:top-full md:mt-2 w-auto md:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl md:rounded-3xl shadow-2xl p-0 overflow-hidden z-[201]"
        >
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/20">
                <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">Recent Alerts</h3>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Stay updated with Aura</p>
                </div>
                {unreadCount > 0 && (
                    <button
                        onClick={() => markAsRead('all')}
                        className="text-[10px] text-primary-600 hover:text-primary-700 font-bold flex items-center gap-1"
                    >
                        <Check size={12} />
                        Mark all read
                    </button>
                )}
            </div>

            <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                {isLoading ? (
                    <div className="p-12 flex flex-col items-center justify-center gap-4">
                        <div className="w-8 h-8 border-3 border-primary-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Checking Inbox...</span>
                    </div>
                ) : notifications.length > 0 ? (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {notifications.map((notif) => (
                            <div
                                key={notif._id}
                                className={`p-5 transition-all hover:bg-slate-50 dark:hover:bg-slate-800/40 relative group ${!notif.isRead ? 'bg-primary-50/30 dark:bg-primary-900/5' : ''}`}
                            >
                                {!notif.isRead && (
                                    <span className="absolute left-2 top-6 w-1.5 h-1.5 bg-primary-500 rounded-full" />
                                )}
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className={`text-sm font-bold truncate pr-6 ${!notif.isRead ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                                        {notif.title}
                                    </h4>
                                    <span className="text-[10px] text-slate-400 whitespace-nowrap">
                                        {new Date(notif.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                                    {notif.message}
                                </p>
                                <div className="flex items-center justify-between">
                                    {notif.link ? (
                                        <Link
                                            href={notif.link}
                                            onClick={onClose}
                                            className="text-[10px] font-bold text-primary-600 flex items-center gap-1 hover:underline"
                                        >
                                            View Details
                                            <ExternalLink size={12} />
                                        </Link>
                                    ) : <div />}

                                    {!notif.isRead && (
                                        <button
                                            onClick={() => markAsRead(notif._id)}
                                            className="text-[10px] p-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary-600 opacity-0 group-hover:opacity-100 transition-all font-bold"
                                        >
                                            Dismiss
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-12 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-300">
                            <Inbox size={32} />
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">All caught up!</h4>
                        <p className="text-xs text-slate-500 px-8">You have no new notifications at the moment.</p>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 text-center">
                <button
                    onClick={onClose}
                    className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors"
                >
                    Close Panel
                </button>
            </div>
        </motion.div>
    );
}
