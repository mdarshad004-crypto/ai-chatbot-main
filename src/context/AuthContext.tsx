"use client";

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import {
    onAuthStateChanged,
    User,
    signInWithPopup,
    GoogleAuthProvider,
    signOut as firebaseSignOut,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    updateEmail,
    updatePassword
} from 'firebase/auth';
import { auth, firebaseConfigured } from '@/lib/firebase';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    signInWithGoogle: () => Promise<void>;
    signInWithEmail: (email: string, pass: string) => Promise<void>;
    signUpWithEmail: (email: string, pass: string, name: string) => Promise<void>;
    updateUserProfile: (updates: { displayName?: string; photoURL?: string }) => Promise<void>;
    updateUserEmail: (email: string) => Promise<void>;
    updateUserPassword: (password: string) => Promise<void>;
    logout: () => Promise<void>;
    error: string | null;
    setError: (error: string | null) => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    signInWithGoogle: async () => { },
    signInWithEmail: async () => { },
    signUpWithEmail: async () => { },
    updateUserProfile: async () => { },
    updateUserEmail: async () => { },
    updateUserPassword: async () => { },
    logout: async () => { },
    error: null,
    setError: () => { },
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!firebaseConfigured || !auth) {
            // If Firebase isn't configured, there's no auth listener to attach.
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, (fbUser: User | null) => {
            setUser(fbUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const formatFirebaseError = (message: string) => {
        if (message.includes("auth/email-already-in-use")) return "This email is already in use.";
        if (message.includes("auth/invalid-email")) return "Invalid email address.";
        if (message.includes("auth/weak-password")) return "Password should be at least 6 characters.";
        if (message.includes("auth/user-not-found")) return "No account found with this email.";
        if (message.includes("auth/wrong-password")) return "Incorrect password.";
        if (message.includes("auth/invalid-credential")) return "Invalid login credentials.";
        return message;
    };

    const signInWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        setError(null);
        try {
            if (!auth) {
                setError('Firebase auth is not configured.');
                return;
            }
            await signInWithPopup(auth, provider);
        } catch (error: any) {
            setError(formatFirebaseError(error.message));
            console.error("Error signing in with Google", error);
        }
    };

    const signInWithEmail = async (email: string, pass: string) => {
        setError(null);
        try {
            if (!auth) {
                setError('Firebase auth is not configured.');
                return;
            }
            await signInWithEmailAndPassword(auth, email, pass);
        } catch (err: any) {
            setError(formatFirebaseError(err.message));
        }
    };

    const signUpWithEmail = async (email: string, pass: string, name: string) => {
        setError(null);
        try {
            if (!auth) {
                setError('Firebase auth is not configured.');
                return;
            }
            const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
            await updateProfile(userCredential.user, { displayName: name });
            setUser({ ...userCredential.user, displayName: name });
        } catch (err: any) {
            setError(formatFirebaseError(err.message));
        }
    };

    const updateUserProfile = async (updates: { displayName?: string; photoURL?: string }) => {
        setError(null);
        if (!auth || !auth.currentUser) return;
        try {
            await updateProfile(auth.currentUser, updates);
            // Force refresh user state from current user
            setUser({ ...auth.currentUser, ...updates } as User);
        } catch (err: any) {
            setError(formatFirebaseError(err.message));
            throw err;
        }
    };

    const updateUserEmail = async (email: string) => {
        setError(null);
        if (!auth || !auth.currentUser) return;
        try {
            await updateEmail(auth.currentUser, email);
            setUser({ ...auth.currentUser, email } as User);
        } catch (err: any) {
            setError(formatFirebaseError(err.message));
            throw err;
        }
    };

    const updateUserPassword = async (password: string) => {
        setError(null);
        if (!auth || !auth.currentUser) return;
        try {
            await updatePassword(auth.currentUser, password);
        } catch (err: any) {
            setError(formatFirebaseError(err.message));
            throw err;
        }
    };

    const logout = async () => {
        try {
            if (!auth) return;
            await firebaseSignOut(auth);
        } catch (error) {
            console.error("Error signing out", error);
        }
    };

    const value = useMemo(() => ({
        user,
        loading,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        updateUserProfile,
        updateUserEmail,
        updateUserPassword,
        logout,
        error,
        setError
    }), [user, loading, error]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
