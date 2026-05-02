"use client";

import { useState, useEffect } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabaseClient";
import { getUser } from "@/app/actions";
import { Skeleton } from "@/lib/utils";
import { LogOut, Sparkles, Coins, Zap, Shield, Settings, ChevronRight } from "lucide-react";

export default function DashboardPage() {
    const [dbUser, setDbUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        async function loadData() {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                redirect("/login");
                return;
            }
            const data = await getUser();
            setDbUser(data);
            setLoading(false);
        }
        loadData();
    }, []);

    async function handleSignOut() {
        await supabase.auth.signOut();
        window.location.href = "/login";
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 border-b border-white/5 bg-slate-900/50 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-lg font-bold text-white tracking-tight">AI SaaS</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-6">
                            <Link href="/dashboard" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Dashboard</Link>
                            <Link href="/dashboard/history" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">History</Link>
                            <Link href="/dashboard/credits" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Billing</Link>
                            <Link href="/dashboard/settings" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Settings</Link>
                        </div>
                        <button
                            onClick={handleSignOut}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium transition-all"
                        >
                            <LogOut className="h-4 w-4" />
                            <span className="hidden sm:inline">Sign out</span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                {/* Welcome Header */}
                <div className="mb-12">
                    {loading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-64" />
                            <Skeleton className="h-5 w-48" />
                        </div>
                    ) : (
                        <>
                            <h1 className="text-4xl font-extrabold text-white tracking-tight">
                                Welcome back, <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">{dbUser?.email?.split("@")[0]}</span>
                            </h1>
                            <p className="text-slate-400 mt-2 font-medium">Manage your workspace and track your AI usage.</p>
                        </>
                    )}
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
                    {/* Credits Card */}
                    <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
                        <div className="flex items-center justify-between mb-6">
                            <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Available Credits</span>
                            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                <Coins className="h-6 w-6" />
                            </div>
                        </div>
                        {loading ? (
                            <Skeleton className="h-12 w-24 mb-2" />
                        ) : (
                            <div className="text-5xl font-black text-white mb-2">{dbUser?.credits}</div>
                        )}
                        <p className="text-sm text-slate-400 font-medium tracking-wide">Ready for your next generation</p>
                    </div>

                    {/* Account Status Card */}
                    <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-8 shadow-xl relative overflow-hidden">
                        <div className="flex items-center justify-between mb-6">
                            <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Service Status</span>
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                <Zap className="h-6 w-6" />
                            </div>
                        </div>
                        <div className="text-5xl font-black text-white mb-2 uppercase tracking-tight">Live</div>
                        <p className="text-sm text-slate-400 font-medium tracking-wide flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            All systems operational
                        </p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-slate-900/30 border border-white/5 rounded-3xl p-8 sm:p-12 shadow-2xl">
                    <h2 className="text-2xl font-bold text-white mb-8 tracking-tight">Quick Actions</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Link
                            href="/dashboard/generate"
                            className="flex flex-col p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-indigo-500/20 transition-all group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-4 group-hover:scale-110 transition-transform">
                                <Sparkles className="h-7 w-7 text-white" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-lg font-bold text-white mb-1">AI Generator</div>
                                    <div className="text-sm text-slate-500 font-medium">Create amazing content</div>
                                </div>
                                <ChevronRight className="h-5 w-5 text-slate-700 group-hover:text-indigo-400 transition-colors" />
                            </div>
                        </Link>

                        <Link
                            href="/dashboard/history"
                            className="flex flex-col p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-indigo-500/20 transition-all group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-4 group-hover:scale-110 transition-transform">
                                <Shield className="h-7 w-7 text-white" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-lg font-bold text-white mb-1">History</div>
                                    <div className="text-sm text-slate-500 font-medium">View past generations</div>
                                </div>
                                <ChevronRight className="h-5 w-5 text-slate-700 group-hover:text-emerald-400 transition-colors" />
                            </div>
                        </Link>

                        <Link
                            href="/dashboard/credits"
                            className="flex flex-col p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-indigo-500/20 transition-all group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20 mb-4 group-hover:scale-110 transition-transform">
                                <Coins className="h-7 w-7 text-white" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-lg font-bold text-white mb-1">Buy Credits</div>
                                    <div className="text-sm text-slate-500 font-medium">Upgrade your plan</div>
                                </div>
                                <ChevronRight className="h-5 w-5 text-slate-700 group-hover:text-amber-400 transition-colors" />
                            </div>
                        </Link>
                    </div>

                    {/* Recent History Section */}
                    {dbUser?.generations?.length > 0 && (
                        <div className="mt-20">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-2xl font-bold text-white tracking-tight">Recent Generations</h2>
                                <Link href="/dashboard/history" className="text-indigo-400 hover:text-indigo-300 font-bold text-sm transition-colors flex items-center gap-1 group">
                                    View all <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {dbUser.generations.slice(0, 4).map((gen: any) => (
                                    <div key={gen.id} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/10 transition-all space-y-4">
                                        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-600">
                                            {new Date(gen.createdAt).toLocaleDateString()}
                                            <div className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400">AI Prompt</div>
                                        </div>
                                        <p className="text-white font-medium line-clamp-2">{gen.prompt}</p>
                                        <div className="text-slate-500 text-sm line-clamp-3 bg-slate-900/30 p-3 rounded-xl border border-white/5">
                                            {gen.result}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
