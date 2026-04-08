"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Zap, Coffee, Shield, Target, Users } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    const stats = [
        { label: "Hearts Supported", value: "10k+", icon: Heart },
        { label: "Conversations", value: "250k+", icon: Coffee },
        { label: "Response Time", value: "< 2s", icon: Zap },
    ];

    const values = [
        {
            title: "Empathy First",
            description: "We believe in listening without judgment. Every feeling is valid.",
            icon: Heart,
            color: "text-red-500",
            bg: "bg-red-500/10"
        },
        {
            title: "Privacy by Design",
            description: "Your safe space is strictly confidential and protected by advanced security.",
            icon: Shield,
            color: "text-blue-500",
            bg: "bg-blue-500/10"
        },
        {
            title: "Actionable Support",
            description: "Combining empathy with growth strategies to help you move forward.",
            icon: Target,
            color: "text-teal-500",
            bg: "bg-teal-500/10"
        }
    ];

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="relative pt-12 md:pt-24 pb-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 pr-4 pl-4 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-bold uppercase tracking-wider mb-6">
                            Our Mission
                        </span>
                        <h1 className="text-4xl md:text-7xl font-bold font-outfit mb-8 max-w-4xl mx-auto leading-tight">
                            Democratizing <span className="text-primary-600">Mental Wellness</span> Through AI.
                        </h1>
                        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-12">
                            Aura was founded by <strong>College Crave Private Limited</strong> to provide a safe, instantly accessible space for emotional clarity and personal growth.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-6">
                            <Link href="/" className="btn-primary flex items-center gap-2">
                                Start Your Journey
                                <Zap size={18} />
                            </Link>
                            <Link href="/privacy" className="btn-outline">
                                Read Our Privacy
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-[#020203] relative border-y border-slate-800/50">
                <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-6 text-white text-glow">The Values We Live By</h2>
                        <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed">Everything we build is rooted in these core principles, designed to protect and empower your digital journey.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((value, idx) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                viewport={{ once: true }}
                                className="group relative bg-slate-900/40 backdrop-blur-3xl rounded-[2.5rem] p-10 text-center border border-slate-800/50 hover:border-primary-500/50 transition-all duration-700 shadow-2xl shadow-black/50 overflow-hidden"
                            >
                                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/0 via-primary-500/10 to-primary-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
                                <div className={`${value.bg} ${value.color} w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                                    <value.icon size={40} />
                                </div>
                                <h3 className="text-2xl font-bold mb-5 text-white font-outfit">{value.title}</h3>
                                <p className="text-slate-400 leading-relaxed text-[15px]">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-32 relative overflow-hidden bg-[#020203]">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/10 blur-[150px] rounded-full -z-10" />
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="flex-1">
                            <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-8 text-white">The Story of Aura</h2>
                            <div className="space-y-8 text-slate-400 leading-relaxed text-lg">
                                <p>
                                    In a world that never sleeps, finding a moment for self-reflection can be impossible. We realized that traditional therapy, while invaluable, isn't always accessible in the moment it's needed most.
                                </p>
                                <p>
                                    <strong className="text-primary-400">College Crave Private Limited</strong> built Aura to fill that gap. Using the latest in AI, we've trained an assistant that doesn't just process text, but understands context, emotion, and human nuance.
                                </p>
                                <p>
                                    Aura isn't just a chatbot; she's a reflection of our commitment to making mental health support a standard part of every smartphone.
                                </p>
                            </div>
                        </div>
                        <div className="flex-1 w-full">
                            <div className="relative group">
                                <div className="absolute -inset-2 bg-gradient-to-r from-primary-500/30 to-mental-500/30 blur-3xl rounded-[3.5rem] -z-10 opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
                                <div className="bg-slate-900/60 backdrop-blur-2xl rounded-[3.5rem] p-12 lg:p-16 aspect-video flex items-center justify-center border border-slate-800/50 shadow-3xl">
                                    <div className="text-center">
                                        <div className="w-20 h-20 bg-primary-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 transform group-hover:animate-pulse">
                                            <Sparkles className="text-primary-500" size={48} />
                                        </div>
                                        <p className="font-outfit text-3xl font-bold text-white mb-2">24/7 Availability</p>
                                        <p className="text-slate-400 text-lg">Because your feelings don't wait for office hours.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6 relative bg-[#020203]">
                <div className="max-w-5xl mx-auto rounded-[4rem] bg-gradient-to-br from-slate-900 via-slate-900/90 to-primary-950 border border-white/5 p-12 md:p-24 text-center relative overflow-hidden shadow-[0_0_100px_rgba(99,102,241,0.1)]">
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-500/20 blur-[120px] rounded-full" />
                    <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-mental-500/20 blur-[100px] rounded-full" />
                    <div className="relative z-10">
                        <h2 className="text-white text-5xl md:text-7xl font-bold font-outfit mb-8 tracking-tight">Ready to prioritize <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-mental-400">your mind?</span></h2>
                        <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-outfit">
                            Join thousands of users who have found a digital companion in Aura. Your journey to wellness starts with a single chat.
                        </p>
                        <Link href="/" className="group relative inline-flex items-center gap-4 bg-white text-slate-950 py-5 px-12 rounded-2xl text-xl font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/10">
                            <div className="absolute inset-0 bg-primary-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="relative z-10">Get Started Free</span>
                            <Zap size={22} className="relative z-10 group-hover:fill-primary-500 group-hover:text-primary-500 transition-all" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
