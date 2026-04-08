"use client";

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

// Read public env vars (NEXT_PUBLIC_*) which are safe to expose to the browser.
// Trim and normalise values so we can reliably detect missing configuration.
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim() || "",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() || "",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() || "",
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim() || "",
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim() || "",
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim() || "",
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID?.trim() || "",
};

let app: any = null;
let auth: any = null;
let analytics: any = null;

// Helper flag that other modules can check to know whether Firebase was configured
const firebaseConfigured = Boolean(firebaseConfig.apiKey);

if (typeof window !== "undefined") {
    if (!firebaseConfigured) {
        // Provide a clear console warning instead of letting Firebase throw a confusing runtime error.
        // This usually means NEXT_PUBLIC_FIREBASE_API_KEY (or related env) is missing in your .env.local.
        // Example: NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
        // See README or the Firebase console for the correct values.
        // Don't initialize Firebase so calls like getAuth won't attempt to validate an empty key.
        // The rest of the app should handle `auth` being null when Firebase is not configured.
        // eslint-disable-next-line no-console
        console.warn(
            "Firebase is not configured: missing NEXT_PUBLIC_FIREBASE_API_KEY or other NEXT_PUBLIC_FIREBASE_* env vars. Firebase initialization skipped."
        );
    } else {
        app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
        auth = getAuth(app);

        // Analytics is only supported in certain environments
        isSupported().then(supported => {
            if (supported) analytics = getAnalytics(app);
        });
    }
}

export { app, auth, analytics, firebaseConfigured };