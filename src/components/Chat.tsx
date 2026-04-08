"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, RefreshCcw, Smile, Heart, User, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ChatMessage, Emotion } from "@/types";
import { useAuth } from "@/context/AuthContext";

interface ChatProps {
    userSession: {
        user?: {
            id?: string;
            name?: string | null;
            email?: string | null;
            photoURL?: string | null;
        };
    };
}

export default function Chat({ userSession }: ChatProps) {
    const { logout } = useAuth();
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [detectedEmotion, setDetectedEmotion] = useState<Emotion | null>(null);

    const userId = userSession?.user?.id;
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!userId) return;
        const fetchHistory = async () => {
            try {
                const res = await fetch(`/api/chat?userId=${userId}`);
                const data = await res.json();
                if (data.messages?.length > 0) {
                    const formatted = data.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
                    setMessages(formatted);
                    const lastAssistant = formatted.filter((m: any) => m.role === 'assistant').pop();
                    if (lastAssistant) setDetectedEmotion(lastAssistant.emotion);
                } else {
                    setMessages([{
                        role: 'assistant',
                        content: "Hello! I'm Aura, your AI emotional support companion. I'm here in this safe space to listen. How are you truly feeling today? ✨",
                        timestamp: new Date()
                    }]);
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchHistory();
    }, [userId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg: ChatMessage = { role: 'user', content: input, timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: input, userId, history: messages.slice(-6) }),
            });

            if (!response.ok) throw new Error("Connection error");
            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            setMessages(prev => [...prev, { role: 'assistant', content: "", timestamp: new Date() }]);

            let fullText = "";
            let metaDone = false;

            while (reader) {
                const { done, value } = await reader.read();
                if (done) break;
                const chunk = decoder.decode(value, { stream: true });

                if (!metaDone && chunk.includes("\n")) {
                    const parts = chunk.split("\n");
                    try {
                        const meta = JSON.parse(parts[0]);
                        if (meta.emotion) setDetectedEmotion(meta.emotion);
                        metaDone = true;
                        const content = parts.slice(1).join("\n");
                        fullText += content;
                        updateLastMessage(fullText, meta.emotion);
                    } catch {
                        fullText += chunk;
                        updateLastMessage(fullText);
                    }
                } else {
                    fullText += chunk;
                    updateLastMessage(fullText);
                }
            }
        } catch (error: any) {
            setMessages(prev => [...prev, { role: 'assistant', content: "I'm having a little trouble connecting. Let's try that again? 🌿", timestamp: new Date() }]);
        } finally {
            setIsLoading(false);
        }
    };

    const updateLastMessage = (content: string, emotion?: Emotion) => {
        setMessages(prev => {
            const last = prev[prev.length - 1];
            if (last?.role === 'assistant') {
                return [...prev.slice(0, -1), { ...last, content, emotion: emotion || last.emotion }];
            }
            return prev;
        });
    };

    return (
        <div className="flex flex-col h-[calc(100vh-80px)] md:h-[calc(100vh-100px)] max-w-5xl mx-auto w-full px-0 sm:px-4">
            {/* Chat Frame */}
            <div className="flex-1 flex flex-col bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border-x md:border border-slate-200/60 dark:border-slate-800/60 rounded-none md:rounded-[2.5rem] shadow-2xl shadow-slate-200/40 dark:shadow-none overflow-hidden md:my-2">

                {/* Header Status Bar */}
                <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-600">
                                <Sparkles size={16} className="md:w-5 md:h-5" />
                            </div>
                            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 md:w-3 md:h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full shadow-sm" />
                        </div>
                        <div>
                            <h2 className="text-xs md:text-sm font-bold font-outfit text-slate-800 dark:text-slate-100 uppercase tracking-wide">Aura Assistant</h2>
                            <div className="flex items-center gap-2">
                                <span className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Always Listening</span>
                            </div>
                        </div>
                    </div>

                    {detectedEmotion && (
                        <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white/80 dark:bg-slate-800/80 px-2.5 md:px-4 py-1 rounded-full border border-slate-200/50 dark:border-slate-700/50 flex items-center gap-1.5 md:gap-2 shadow-sm"
                        >
                            <Smile size={12} className="text-amber-500" />
                            <span className="text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-300 capitalize">{detectedEmotion}</span>
                        </motion.div>
                    )}
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 md:py-8 space-y-6 md:space-y-8 scroll-smooth scrollbar-hide">
                    <AnimatePresence mode="popLayout">
                        {messages.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`flex gap-2 md:gap-3 max-w-[92%] sm:max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                    <div className={`w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl shrink-0 flex items-center justify-center mt-1 shadow-sm border ${msg.role === 'user'
                                        ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                                        : 'bg-primary-50 dark:bg-primary-900/40 border-primary-100 dark:border-primary-800'
                                        }`}>
                                        {msg.role === 'user' ? <User size={12} className="text-slate-500 md:w-3.5 md:h-3.5" /> : <Sparkles size={12} className="text-primary-600 md:w-3.5 md:h-3.5" />}
                                    </div>

                                    <div className="space-y-1 min-w-0">
                                        <div className={`p-3.5 md:p-5 rounded-2xl md:rounded-3xl shadow-sm transition-all duration-300 ${msg.role === 'user'
                                            ? 'bg-primary-600 text-white rounded-tr-none shadow-primary-500/10'
                                            : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-800/50 rounded-tl-none'
                                            }`}>
                                            <div className="text-sm md:text-[15px] leading-relaxed break-words">
                                                {msg.role === 'assistant' ? (
                                                    <div className="prose prose-sm md:prose-base prose-slate dark:prose-invert max-w-none prose-p:leading-relaxed">
                                                        {parseContent(msg.content)}
                                                    </div>
                                                ) : (
                                                    <p>{msg.content}</p>
                                                )}
                                            </div>
                                        </div>
                                        <div className={`flex items-center gap-2 px-1 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            <span className="text-[9px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
                                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {isLoading && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start pl-9 md:pl-11">
                                <div className="bg-white dark:bg-slate-950 px-4 py-2.5 md:px-5 md:py-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex gap-1.5 md:gap-2">
                                    <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                    <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                    <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <div ref={messagesEndRef} className="h-4" />
                </div>

                {/* Input Area Grouped Inside Frame */}
                <div className="px-3 md:px-4 py-4 md:py-8 border-t border-slate-200/60 dark:border-slate-800/60 bg-white/30 dark:bg-slate-900/30">
                    <div className="max-w-4xl mx-auto">
                        <form onSubmit={handleSubmit} className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/10 to-mental-500/10 rounded-[2rem] blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
                            <div className="relative flex items-center gap-2 p-1 md:p-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-none focus-within:border-primary-500/50 transition-all">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Share your thoughts..."
                                    className="flex-1 bg-transparent border-none py-2.5 md:py-3 pl-3 md:pl-6 focus:ring-0 text-[13px] md:text-base text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isLoading}
                                    className="w-10 h-10 md:w-12 md:h-12 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 disabled:opacity-30 transition-all active:scale-90 shrink-0 shadow-lg shadow-primary-500/40"
                                >
                                    <Send size={18} className="md:w-5 md:h-5" />
                                </button>
                            </div>
                        </form>
                        <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 mt-3 md:mt-4 text-slate-400 text-center">
                            <div className="flex items-center gap-1.5">
                                <Shield size={10} className="text-emerald-500" />
                                <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.15em] md:tracking-[0.2em]">Encrypted Connection</span>
                            </div>
                            <span className="hidden md:block text-slate-300">•</span>
                            <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.15em] md:tracking-[0.2em]">Verified by College Crave</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function parseContent(content: string) {
    if (!content) return null;
    return content.split('\n').map((line, idx) => {
        if (line.includes('**')) {
            const parts = line.split('**');
            return <p key={idx} className="mb-2">{parts.map((p, i) => i % 2 === 1 ? <strong key={i}>{p}</strong> : p)}</p>;
        }
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
            return <li key={idx} className="ml-4 list-disc mb-1">{line.replace(/^[-*]\s+/, '')}</li>;
        }
        return line.trim() ? <p key={idx} className="mb-2">{line}</p> : <div key={idx} className="h-2" />;
    });
}
