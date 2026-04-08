"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Eye, CheckCircle, Mail, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PrivacyPage() {
    const sections = [
        {
            title: "Information We Collect",
            icon: Shield,
            content: "We collect information to provide a better service to all our users. This includes your name, email address, profile picture (from Google Sign-In), and the chat messages you send to Aura to maintain conversational context."
        },
        {
            title: "How Data Is Used",
            icon: Eye,
            content: "Your data is used solely to improve the quality of AI responses and provide you with a personalized coaching experience. We do not sell your data to advertisers or third-party brokers."
        },
        {
            title: "Data Protection",
            icon: Lock,
            content: "We use industrial-standard encryption (AES-256) and secure cloud infrastructure in MongoDB Atlas to protect your private conversations. Your data is restricted to our authorized systems."
        },
        {
            title: "User Rights",
            icon: CheckCircle,
            content: "You have the right at any time to request a copy of your data or ask for the deletion of your account and all associated message history. Your data, your choice."
        },
    ];

    return (
        <div className="pb-20">
            <div className="max-w-4xl mx-auto px-6">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-12 font-medium">
                    <ArrowLeft size={18} />
                    Back to Aura
                </Link>

                <header className="mb-20">
                    <div className="bg-primary-500/10 text-primary-600 dark:text-primary-400 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                        <Shield size={32} />
                    </div>
                    <h1 className="text-5xl font-bold font-outfit mb-6">Privacy Policy</h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                        At Aura, developed by <strong>College Crave Private Limited</strong>, we value your privacy above all else. This document outlines how we protect and handle your data.
                    </p>
                    <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Effective Date:</span>
                        <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">February 22, 2026</span>
                    </div>
                </header>

                <main className="space-y-16">
                    {sections.map((section, idx) => (
                        <motion.section
                            key={section.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="grid md:grid-cols-[200px_1fr] gap-8 md:gap-16"
                        >
                            <div className="flex flex-col gap-4">
                                <div className="text-primary-500">
                                    <section.icon size={24} />
                                </div>
                                <h2 className="text-xl font-bold font-outfit">{section.title}</h2>
                            </div>
                            <div className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                                {section.content}
                            </div>
                        </motion.section>
                    ))}

                    <hr className="border-slate-200 dark:border-slate-800 my-16" />

                    <section className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 border border-slate-200 dark:border-slate-800">
                        <h2 className="text-2xl font-bold font-outfit mb-6">Have Questions?</h2>
                        <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
                            If you have any questions about this Privacy Policy or how we handle your data, please don't hesitate to reach out to our dedicated privacy team.
                        </p>
                        <a
                            href="mailto:college@collegecrave.in"
                            className="inline-flex items-center gap-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all hover:shadow-xl"
                        >
                            <Mail size={20} />
                            Contact Privacy Team
                        </a>
                    </section>
                </main>

                <footer className="mt-20 text-center text-slate-400 text-sm">
                    © 2026 COLLEGE CRAVE PRIVATE LIMITED. All rights reserved.
                </footer>
            </div>
        </div>
    );
}
