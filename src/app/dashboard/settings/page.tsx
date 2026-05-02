"use client";

import { useState, useEffect } from "react";
import { getUser } from "@/app/actions";
import { Sparkles, User, Mail, Shield, Trash2, LogOut } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { createClient } from "@/lib/supabaseClient";

export default function SettingsPage() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        async function load() {
            const data = await getUser();
            setUser(data);
            setLoading(false);
        }
        load();
    }, []);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        window.location.href = "/login";
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            <nav className="border-b border-white/5 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                            <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <span className="font-bold text-white">AI SaaS</span>
                    </Link>
                </div>
            </nav>

            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-extrabold text-white mb-8">Settings</h1>

                <div className="space-y-8">
                    {/* Profile Section */}
                    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 shadow-2xl">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <User className="h-5 w-5 text-indigo-400" />
                            Account Profile
                        </h2>

                        <div className="space-y-6">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                                <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-900 border border-white/5 text-slate-300">
                                    <Mail className="h-4 w-4" />
                                    {user?.email}
                                </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">User ID</label>
                                <div className="p-4 rounded-xl bg-slate-900 border border-white/5 text-slate-500 font-mono text-sm">
                                    {user?.id}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Subscription Section */}
                    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 shadow-2xl">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <Shield className="h-5 w-5 text-emerald-400" />
                            Plan & Usage
                        </h2>

                        <div className="flex items-center justify-between p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
                            <div>
                                <div className="text-indigo-400 font-bold mb-1">Current Plan: Free</div>
                                <div className="text-slate-400 text-sm">You have {user?.credits} credits remaining this month.</div>
                            </div>
                            <Link href="/dashboard/credits" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all">
                                Upgrade
                            </Link>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="p-8 rounded-3xl bg-red-500/[0.02] border border-red-500/10 shadow-2xl">
                        <h2 className="text-xl font-bold text-red-400 mb-6 flex items-center gap-2">
                            <Trash2 className="h-5 w-5" />
                            Danger Zone
                        </h2>

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-red-500/5 border border-red-500/10">
                            <div className="text-slate-400 text-sm text-center sm:text-left">
                                Once you delete your account, there is no going back. Please be certain.
                            </div>
                            <button className="px-4 py-2 rounded-lg border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white font-bold text-sm transition-all">
                                Delete Account
                            </button>
                        </div>
                    </div>

                    <div className="pt-8">
                        <button
                            onClick={handleSignOut}
                            className="w-full py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold flex items-center justify-center gap-2 transition-all border border-white/5"
                        >
                            <LogOut className="h-5 w-5" />
                            Sign Out
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
