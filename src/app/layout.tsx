import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { AuthProvider } from '@/context/AuthContext'
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Aura | Your AI Personal Companion",
  description: "A supportive, personal, and actionable AI Life Coach developed by College Crave Private Limited.",
  icons: {
    icon: "/favicon.svg",
  },
};

import Navbar from "@/components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} min-h-screen bg-[var(--background)] dark:bg-slate-950 text-slate-900 dark:text-slate-100`}>
        <AuthProvider>
          {/* Decorative Background Elements */}
          <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute -top-[5%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary-500/15 blur-[120px]" />
            <div className="absolute -bottom-[5%] -right-[10%] w-[50%] h-[50%] rounded-full bg-mental-500/15 blur-[120px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-indigo-500/5 blur-[160px]" />
          </div>

          <Navbar />
          <div className="pt-20">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
      );
    }
