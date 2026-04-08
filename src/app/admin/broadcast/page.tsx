"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import { Megaphone, Send, AlertCircle, CheckCircle2, Shield } from "lucide-react";
import Link from "next/link";

export default function BroadcastPage() {
    const { user } = useAuth();
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");
    const [type, setType] = useState("info");
    const [link, setLink] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    // Admin Auth Layer
    const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPass, setLoginPass] = useState("");
    const [loginError, setLoginError] = useState("");

    useEffect(() => {
        const savedAuth = localStorage.getItem("aura_admin_auth");
        if (savedAuth === "true") {
            setIsAdminAuthenticated(true);
        }
    }, []);

    const handleAdminLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (loginEmail === "notification@aichat.com" && loginPass === "Team11+@@##") {
            setIsAdminAuthenticated(true);
            localStorage.setItem("aura_admin_auth", "true");
            setLoginError("");
        } else {
            setLoginError("Invalid Admin Credentials");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus(null);

        try {
            const res = await fetch(`/api/admin/broadcast?userId=${user?.uid}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, message, type, link }),
            });

            const data = await res.json();

            if (data.success) {
                setStatus({ type: 'success', message: `Broadcasted to ${data.count} users successfully!` });
                setTitle("");
                setMessage("");
                setLink("");
            } else {
                setStatus({ type: 'error', message: data.error || "Failed to broadcast" });
            }
        } catch (err: any) {
            setStatus({ type: 'error', message: "Something went wrong" });
        } finally {
            setIsLoading(false);
        }
    };

    if (!isAdminAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-10 shadow-2xl"
                >
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-4">
                            <Shield size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Access</h2>
                        <p className="text-slate-500 text-sm mt-1">Please verify your identity to proceed</p>
                    </div>

                    {loginError && (
                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-2xl text-xs text-red-600 font-bold flex items-center gap-2">
                            <AlertCircle size={14} />
                            {loginError}
                        </div>
                    )}

                    <form onSubmit={handleAdminLogin} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Admin Email</label>
                            <input
                                type="email"
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                placeholder="Enter admin email"
                                required
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-6 outline-none focus:border-primary-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
                            <input
                                type="password"
                                value={loginPass}
                                onChange={(e) => setLoginPass(e.target.value)}
                                placeholder="••••••••"
                                required
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-6 outline-none focus:border-primary-500 transition-all"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold py-5 rounded-2xl shadow-xl transition-all active:scale-[0.98] mt-4"
                        >
                            Authorize Access
                        </button>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 max-w-2xl mx-auto">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-2xl">
                        <Megaphone size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Global Broadcast</h1>
                        <p className="text-slate-500 text-sm">Send a notification to every user on the platform.</p>
                    </div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 shadow-xl"
            >
                {status && (
                    <div className={`mb-6 p-4 rounded-2xl flex items-center gap-3 ${status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
                        }`}>
                        {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                        <span className="text-sm font-medium">{status.message}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Notification Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. New Feature Update!"
                            required
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-6 outline-none focus:border-primary-500 transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Message Content</label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type your message here..."
                            required
                            rows={4}
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-6 outline-none focus:border-primary-500 transition-all resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Alert Type</label>
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-6 outline-none focus:border-primary-500 transition-all"
                            >
                                <option value="info">Information</option>
                                <option value="success">Success / Good News</option>
                                <option value="warning">Warning / Maintenance</option>
                                <option value="error">Critical Error</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Relative Link (Optional)</label>
                            <input
                                type="text"
                                value={link}
                                onChange={(e) => setLink(e.target.value)}
                                placeholder="/profile"
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-6 outline-none focus:border-primary-500 transition-all"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-primary-600/20 transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <>
                                <Send size={20} />
                                Broadcast to All Users
                            </>
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
