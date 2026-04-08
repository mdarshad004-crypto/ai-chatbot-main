"use client";

import Link from "next/link";
import Image from "next/image";
import { Sparkles, Menu, X, LogOut, ChevronRight, User, Bell } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import NotificationDropdown from "./NotificationDropdown";

export default function Navbar() {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);
    const lastFetchTime = useRef(0);

    useEffect(() => {
        const fetchUnread = async () => {
            if (!user?.uid) return;

            const now = Date.now();
            if (now - lastFetchTime.current < 5000) return;
            lastFetchTime.current = now;

            try {
                const res = await fetch(`/api/notifications?userId=${user.uid}`);
                const data = await res.json();
                if (data.unreadCount !== undefined) setUnreadCount(data.unreadCount);
            } catch (err) { console.error(err); }
        };

        fetchUnread();
        const interval = setInterval(fetchUnread, 30000);

        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            clearInterval(interval);
        };
    }, [user?.uid]);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Privacy", href: "/privacy" },
        { name: "Terms", href: "/terms" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled
                ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 py-3 shadow-lg shadow-slate-200/20 dark:shadow-none"
                : "bg-transparent py-5"
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between relative">
                {/* Left Side: Logo */}
                <div className="flex items-center">
                    <Link href="/" className="flex items-center gap-2 group shrink-0">
                        <Image
                            src="/Logo.jpg"
                            alt="Aura Logo"
                            width={36}
                            height={36}
                            className="rounded-[40%] object-cover w-8 h-8 md:w-9 md:h-9"
                        />
                        <span className="text-lg md:text-xl font-bold font-outfit tracking-tight text-slate-900 dark:text-white">
                            Aura<span className="text-primary-500">.</span>
                        </span>
                    </Link>
                </div>

                {/* Center Side: Desktop Menu (Absolute Centered) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-3 md:gap-4 ml-auto sm:ml-0">
                    {user ? (
                        <div className="flex items-center gap-2 md:gap-4">
                            {/* Notification Bell */}
                            <div className="relative">
                                <button
                                    onClick={() => setShowNotifications(!showNotifications)}
                                    className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400 relative"
                                >
                                    <Bell size={20} className="md:w-[22px] md:h-[22px]" />
                                    {unreadCount > 0 && (
                                        <span className="absolute top-1 right-1 w-4 h-4 bg-primary-500 text-white text-[9px] flex items-center justify-center rounded-full border-2 border-white dark:border-slate-950 font-bold shadow-sm">
                                            {unreadCount > 9 ? '9+' : unreadCount}
                                        </span>
                                    )}
                                </button>

                                <AnimatePresence>
                                    {showNotifications && (
                                        <NotificationDropdown
                                            onClose={() => setShowNotifications(false)}
                                            onUpdateUnread={setUnreadCount}
                                        />
                                    )}
                                </AnimatePresence>
                            </div>

                            <Link
                                href="/profile"
                                className="flex items-center gap-2 p-1.5 md:px-3 md:py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
                            >
                                <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 overflow-hidden ring-2 ring-transparent group-hover:ring-primary-500/20 transition-all">
                                    {user.photoURL ? (
                                        <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={14} className="md:w-4 md:h-4" />
                                    )}
                                </div>
                                <span className="hidden lg:block text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary-600 transition-colors">
                                    {user.displayName?.split(' ')[0] || "Profile"}
                                </span>
                            </Link>
                        </div>
                    ) : (
                        <div className="hidden md:flex items-center gap-4">
                            <Link href="/" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">
                                Login
                            </Link>
                            <Link
                                href="/"
                                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg shadow-primary-500/25 transition-all hover:-translate-y-0.5"
                            >
                                Get Started
                                <ChevronRight size={16} />
                            </Link>
                        </div>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 overflow-hidden"
                    >
                        <div className="px-6 py-8 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium text-slate-600 dark:text-slate-400"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <hr className="border-slate-100 dark:border-slate-800" />
                            {user ? (
                                <Link
                                    href="/profile"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-2 text-slate-600 dark:text-slate-400 font-medium hover:text-primary-600 transition-colors"
                                >
                                    <User size={20} />
                                    <span>Hi, {user.displayName?.split(' ')[0]}</span>
                                </Link>
                            ) : (
                                <div className="flex flex-col gap-4">
                                    <Link
                                        href="/"
                                        onClick={() => setIsOpen(false)}
                                        className="text-center font-semibold text-slate-600"
                                    >
                                        Log In
                                    </Link>
                                    <Link
                                        href="/"
                                        onClick={() => setIsOpen(false)}
                                        className="bg-primary-600 text-white p-4 rounded-xl text-center font-bold"
                                    >
                                        Get Started Free
                                    </Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
