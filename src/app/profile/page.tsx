"use client";

import { useAuth } from "@/context/AuthContext";
import { AnimatePresence, motion } from "framer-motion";
import { User, Mail, LogOut, ArrowLeft, Camera, Shield, Bell, Settings, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage() {
    const { user, logout, updateUserProfile, updateUserEmail, updateUserPassword, error, setError } = useAuth();
    const [showAvatarModal, setShowAvatarModal] = useState(false);
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const [isUpdating, setIsUpdating] = useState(false);

    // Form States
    const [newName, setNewName] = useState("");
    const [newEmail, setNewEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const router = useRouter();

    // Feedback & Toggle States
    const [showSuccess, setShowSuccess] = useState(false);
    const [notifs, setNotifs] = useState({ email: true, push: false });
    const [prefs, setPrefs] = useState({ private: false, theme: "dark" });

    const avatars = [
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix", gender: "Male" },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mason", gender: "Male" },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Willow", gender: "Female" },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aria", gender: "Female" },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack", gender: "Male" },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna", gender: "Female" },
    ];

    const handleLogout = async () => {
        await logout();
        router.push("/");
    };

    const handleAvatarSelect = async (url: string) => {
        setIsUpdating(true);
        try {
            await updateUserProfile({ photoURL: url });
            setShowAvatarModal(false);
        } catch (err) {
            console.error(err);
        } finally {
            setIsUpdating(false);
        }
    };

    const handleUpdateName = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUpdating(true);
        try {
            await updateUserProfile({ displayName: newName });
            triggerSuccess();
        } catch (err) {
            console.error(err);
        } finally {
            setIsUpdating(false);
        }
    };

    const handleUpdateEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUpdating(true);
        try {
            await updateUserEmail(newEmail);
            triggerSuccess();
        } catch (err) {
            console.error(err);
        } finally {
            setIsUpdating(false);
        }
    };

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUpdating(true);
        try {
            await updateUserPassword(newPassword);
            triggerSuccess();
        } catch (err) {
            console.error(err);
        } finally {
            setIsUpdating(false);
        }
    };

    const triggerSuccess = () => {
        setIsUpdating(false);
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setActiveSection(null);
            setNewName("");
            setNewEmail("");
            setNewPassword("");
        }, 2000);
    };

    if (!user) {
        return (
            <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-[var(--background)]">
                <div className="text-center space-y-4">
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Please sign in</h2>
                    <Link href="/" className="px-6 py-2 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors">Go to Login</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-80px)] max-w-4xl mx-auto px-6 py-12">
            {/* Header */}
            <div className="mb-12 flex items-center justify-between">
                <div>
                    <Link href="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors mb-4 group">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-sm font-bold uppercase tracking-widest">Back to Aura</span>
                    </Link>
                    <h1 className="text-4xl font-bold font-outfit text-zinc-900 dark:text-white">Your Profile</h1>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Avatar & Basic Info */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 text-center shadow-xl shadow-zinc-200/50 dark:shadow-none">
                        <div className="relative inline-block mb-6 group/avatar border-4 border-white dark:border-zinc-900 rounded-full">
                            <div className="w-32 h-32 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                                {user.photoURL ? (
                                    <img src={user.photoURL} alt={user.displayName || "User"} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <User size={48} className="text-zinc-400" />
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={() => setShowAvatarModal(true)}
                                className="absolute bottom-0 right-0 p-2.5 bg-primary-600 text-white rounded-full shadow-lg border-2 border-white dark:border-zinc-900 hover:scale-110 transition-transform"
                            >
                                <Camera size={14} />
                            </button>
                        </div>
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">{user.displayName || "Anonymus User"}</h2>
                        <p className="text-zinc-500 text-sm">{user.email}</p>
                    </div>

                    <div className="bg-primary-600 rounded-[2.5rem] p-8 text-white">
                        <h3 className="font-bold mb-2">Aura Premium</h3>
                        <p className="text-white/80 text-sm mb-6">Experience unlimited deep conversations and priority support.</p>
                        <button className="w-full py-3 bg-white text-primary-600 rounded-2xl font-bold hover:bg-zinc-50 transition-colors">Coming Soon</button>
                    </div>
                </div>

                {/* Right Column: Settings & Sections */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 shadow-xl shadow-zinc-200/50 dark:shadow-none">
                        <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-6">Account Settings</h3>

                        <div className="space-y-2">
                            <ProfileItem
                                icon={<User size={18} />}
                                title="Personal Information"
                                description="Update your name and personal details"
                                onClick={() => { setActiveSection("name"); setNewName(user.displayName || ""); setError(null); }}
                            />
                            <ProfileItem
                                icon={<Mail size={18} />}
                                title="Email Preferences"
                                description="Manage your contact information"
                                onClick={() => { setActiveSection("email"); setNewEmail(user.email || ""); setError(null); }}
                            />
                            <ProfileItem
                                icon={<Shield size={18} />}
                                title="Security"
                                description="Password and authentication methods"
                                onClick={() => { setActiveSection("password"); setNewPassword(""); setError(null); }}
                            />
                            <ProfileItem
                                icon={<Bell size={18} />}
                                title="Notifications"
                                description="Manage how we alert you"
                                onClick={() => setActiveSection("notifications")}
                            />
                            <ProfileItem
                                icon={<Settings size={18} />}
                                title="Preferences"
                                description="Theme, language, and display settings"
                                onClick={() => setActiveSection("preferences")}
                            />
                        </div>
                    </div>

                    <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-zinc-900 dark:text-white">Need Help?</h3>
                                <p className="text-sm text-zinc-500">Our support team is always here for you.</p>
                            </div>
                            <button className="px-6 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:bg-white dark:hover:bg-zinc-900 transition-colors">Contact Support</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Logout Footer Section */}
            <div className="mt-12 pt-12 border-t border-zinc-100 dark:border-zinc-800">
                <div className="bg-red-50/50 dark:bg-red-900/5 border border-red-100/50 dark:border-red-900/10 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-1">Danger Zone</h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">End your current session and secure your account.</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-10 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold shadow-xl shadow-red-600/20 transition-all active:scale-[0.98]"
                    >
                        <LogOut size={20} />
                        Logout Session
                    </button>
                </div>

                <p className="mt-8 text-center text-zinc-400 text-[10px] uppercase tracking-[0.3em]">
                    Aura Personal Companion v0.1.0 • College Crave Private Limited
                </p>
            </div>

            {/* Settings Modals */}
            <AnimatePresence mode="wait">
                {(activeSection || showAvatarModal) && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => { setActiveSection(null); setShowAvatarModal(false); setError(null); }}
                            className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
                        />

                        {/* Success Feedback Modal Content */}
                        {showSuccess ? (
                            <motion.div
                                key="success-modal"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="relative w-full max-w-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] shadow-2xl p-12 text-center"
                            >
                                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                    >
                                        <Shield size={40} />
                                    </motion.div>
                                </div>
                                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white capitalize mb-2">{activeSection} Updated</h3>
                                <p className="text-zinc-500 dark:text-zinc-400 text-sm">Your changes have been saved successfully.</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="form-modal"
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="relative w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] shadow-2xl overflow-hidden"
                            >
                                <div className="p-8 pb-4 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-800/20 border-b border-zinc-100 dark:border-zinc-800">
                                    <div>
                                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white capitalize">{activeSection || "Settings"}</h3>
                                        <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mt-1">Configure your experience</p>
                                    </div>
                                    <button onClick={() => { setActiveSection(null); setShowAvatarModal(false); }} className="p-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-full hover:scale-110 transition-transform">
                                        <X size={20} className="text-zinc-500" />
                                    </button>
                                </div>

                                <div className="p-8">
                                    {error && (
                                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-2xl text-xs text-red-600 dark:text-red-400 font-medium">
                                            {error}
                                        </div>
                                    )}

                                    {/* Avatar Grid */}
                                    {showAvatarModal && (
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-h-[50vh] overflow-y-auto pr-2">
                                            {avatars.map((avatar, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => handleAvatarSelect(avatar.url)}
                                                    className="group relative flex flex-col items-center gap-3 transition-all active:scale-95"
                                                >
                                                    <div className="aspect-square w-full rounded-[2rem] bg-zinc-50 dark:bg-zinc-950 p-2 border-2 border-transparent group-hover:border-primary-500 group-hover:shadow-lg transition-all">
                                                        <img src={avatar.url} alt="" className="w-full h-full object-contain" />
                                                    </div>
                                                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter group-hover:text-primary-500 transition-colors">{avatar.gender} Avatar</div>
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {/* Form Rendering */}
                                    {activeSection && (
                                        <form onSubmit={
                                            activeSection === "name" ? handleUpdateName :
                                                activeSection === "email" ? handleUpdateEmail :
                                                    activeSection === "password" ? handleUpdatePassword :
                                                        (e) => { e.preventDefault(); triggerSuccess(); }
                                        } className="space-y-6">
                                            {activeSection === "notifications" ? (
                                                <div className="space-y-4">
                                                    <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                                                        <div>
                                                            <div className="font-bold text-sm text-zinc-900 dark:text-white">Email Notifications</div>
                                                            <div className="text-[10px] text-zinc-500">Updates about your account and activity</div>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => setNotifs(prev => ({ ...prev, email: !prev.email }))}
                                                            className={`w-12 h-6 rounded-full transition-colors relative ${notifs.email ? 'bg-primary-600' : 'bg-zinc-300 dark:bg-zinc-700'}`}
                                                        >
                                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifs.email ? 'left-7' : 'left-1'}`} />
                                                        </button>
                                                    </div>
                                                    <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                                                        <div>
                                                            <div className="font-bold text-sm text-zinc-900 dark:text-white">Push Notifications</div>
                                                            <div className="text-[10px] text-zinc-500">Real-time alerts via your browser</div>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => setNotifs(prev => ({ ...prev, push: !prev.push }))}
                                                            className={`w-12 h-6 rounded-full transition-colors relative ${notifs.push ? 'bg-primary-600' : 'bg-zinc-300 dark:bg-zinc-700'}`}
                                                        >
                                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifs.push ? 'left-7' : 'left-1'}`} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : activeSection === "preferences" ? (
                                                <div className="space-y-4">
                                                    <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                                                        <div>
                                                            <div className="font-bold text-sm text-zinc-900 dark:text-white">Private Profile</div>
                                                            <div className="text-[10px] text-zinc-500">Hide your activity from other users</div>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => setPrefs(prev => ({ ...prev, private: !prev.private }))}
                                                            className={`w-12 h-6 rounded-full transition-colors relative ${prefs.private ? 'bg-primary-600' : 'bg-zinc-300 dark:bg-zinc-700'}`}
                                                        >
                                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${prefs.private ? 'left-7' : 'left-1'}`} />
                                                        </button>
                                                    </div>
                                                    <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800 text-zinc-400">
                                                        <span className="text-xs font-bold uppercase tracking-widest">More settings coming soon...</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">New {activeSection}</label>
                                                    <input
                                                        type={activeSection === "password" ? "password" : activeSection === "email" ? "email" : "text"}
                                                        value={activeSection === "name" ? newName : activeSection === "email" ? newEmail : newPassword}
                                                        onChange={(e) => {
                                                            setError(null);
                                                            if (activeSection === "name") setNewName(e.target.value);
                                                            else if (activeSection === "email") setNewEmail(e.target.value);
                                                            else setNewPassword(e.target.value);
                                                        }}
                                                        placeholder={`Enter your new ${activeSection}`}
                                                        required
                                                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl py-4 px-6 outline-none focus:border-primary-500 transition-all text-sm text-zinc-900 dark:text-white"
                                                    />
                                                </div>
                                            )}

                                            <button
                                                type="submit"
                                                disabled={isUpdating}
                                                className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 shadow-xl shadow-zinc-900/10 transition-all active:scale-[0.98] disabled:opacity-50"
                                            >
                                                {isUpdating ? (
                                                    <div className="w-5 h-5 border-2 border-white dark:border-zinc-900 border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    `Save ${activeSection || 'Changes'}`
                                                )}
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ProfileItem({ icon, title, description, onClick }: { icon: React.ReactNode, title: string, description: string, onClick?: () => void }) {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center gap-4 p-4 rounded-3xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all text-left group"
        >
            <div className="w-10 h-10 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 group-hover:bg-primary-50 group-hover:text-primary-600 dark:group-hover:bg-primary-900/20 transition-colors">
                {icon}
            </div>
            <div className="flex-1">
                <h4 className="font-bold text-zinc-900 dark:text-white text-sm">{title}</h4>
                <p className="text-zinc-500 text-xs">{description}</p>
            </div>
            <ArrowLeft className="rotate-180 text-zinc-300 transition-transform group-hover:translate-x-1" size={16} />
        </button>
    );
}
