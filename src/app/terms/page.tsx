"use client";

import { motion } from "framer-motion";
import { FileText, CheckCircle2, AlertCircle, Scale, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TermsPage() {
    const clauses = [
        {
            title: "Acceptance of Terms",
            icon: CheckCircle2,
            content: "By creating an account or using Aura, you agree to comply with these terms provided by College Crave Private Limited. If you do not agree, please discontinue use immediately."
        },
        {
            title: "Not Medical Advice",
            icon: AlertCircle,
            content: "Aura is an AI-powered conversational assistant designed for life coaching and general support. It is NOT a replacement for professional psychological diagnosis, medical treatment, or suicide prevention services."
        },
        {
            title: "Intellectual Property",
            icon: Scale,
            content: "The software, design, and identity of Aura are the exclusive property of College Crave Private Limited. Users are granted a limited, personal, non-transferable license to use the service."
        },
        {
            title: "Limitation of Liability",
            icon: AlertCircle,
            content: "College Crave Private Limited shall not be liable for any choices or actions taken by users based on conversations with Aura. Use the assistant's insights at your own discretion."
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
                    <div className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                        <FileText size={32} />
                    </div>
                    <h1 className="text-5xl font-bold font-outfit mb-6">Terms of Service</h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                        The relationship between you and Aura is governed by these terms. Please read them carefully to understand your rights and responsibilities.
                    </p>
                    <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest text-[#94a3b8]">Last Revised:</span>
                        <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">February 22, 2026</span>
                    </div>
                </header>

                <div className="space-y-12">
                    {clauses.map((clause, idx) => (
                        <motion.div
                            key={clause.title}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex gap-6 md:gap-10 pb-12 border-b border-slate-50 dark:border-slate-900 last:border-0"
                        >
                            <div className="shrink-0 w-12 h-12 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center">
                                <clause.icon size={20} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold font-outfit mb-4">{clause.title}</h2>
                                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                                    {clause.content}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 p-10 bg-primary-600 rounded-[3rem] text-white text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left -z-0" />
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold font-outfit mb-4">Have questions about our terms?</h3>
                        <p className="text-white/80 mb-8 max-w-md mx-auto">Our legal team is here to clarify anything you need. Reach out anytime.</p>
                        <a href="mailto:college@collegecrave.in" className="inline-block bg-white text-primary-600 px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl">
                            Contact Support
                        </a>
                    </div>
                </div>

                <footer className="mt-20 text-center text-slate-400 text-sm">
                    Legal framework by College Crave Private Limited.
                </footer>
            </div>
        </div>
    );
}
