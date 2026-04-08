"use client";

import { useAuth } from "@/context/AuthContext";
import Chat from "@/components/Chat";
import Login from "@/components/Login";

export default function Page() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[var(--background)] dark:bg-slate-950 text-slate-900 dark:text-white">
        <div className="animate-pulse text-xl font-outfit tracking-tight">Loading Aura...</div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const userSession = {
    user: {
      id: user.uid,
      name: user.displayName || "User",
      email: user.email,
      photoURL: user.photoURL
    }
  };

  return <Chat userSession={userSession} />;
}
