"use client";

import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: `${location.origin}/auth/callback`,
            },
        });

        if (error) {
            console.error("Login Error:", error);
            setMessage("Error sending magic link. Please try again.");
        } else {
            setMessage("Check your email for the magic link!");
        }
        setLoading(false);
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-stone-50 p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-stone-200 p-8">
                <Link href="/" className="inline-flex items-center text-sm text-stone-500 hover:text-brand-dark mb-8">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                </Link>

                <div className="text-center mb-8">
                    <h1 className="font-heading text-2xl font-bold text-brand-dark">Patient Portal</h1>
                    <p className="text-stone-600 mt-2">Sign in to view your recovery plan.</p>
                </div>

                {message ? (
                    <div className={`p-4 rounded-lg text-sm text-center ${message.includes("Check") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                        {message}
                    </div>
                ) : (
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-brand-teal text-white rounded-lg font-medium hover:bg-teal-700 transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send Magic Link"}
                        </button>
                    </form>
                )}

                <p className="mt-8 text-center text-xs text-stone-400">
                    Secure passwordless access via Supabase Auth.
                </p>
            </div>
        </main>
    );
}
