"use client";

import { useState, useEffect } from "react";
import { getUser } from "@/app/actions";
import { Sparkles, Calendar, Search, Copy, Check, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { Skeleton } from "@/lib/utils";

export default function HistoryPage() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        async function load() {
            const data = await getUser();
            setUser(data);
            setLoading(false);
        }
        load();
    }, []);

    const filteredHistory = user?.generations?.filter((gen: any) =>
        gen.prompt.toLowerCase().includes(search.toLowerCase()) ||
        gen.result.toLowerCase().includes(search.toLowerCase())
    ) || [];

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard");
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
                    <Link href="/dashboard/generate" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                        New Generation
                    </Link>
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="mb-12">
                    <h1 className="text-4xl font-extrabold text-white mb-4">Generation History</h1>
                    <p className="text-slate-400 text-lg">Every brilliance you generated, all in one place.</p>
                </div>

                <div className="relative mb-8 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search your history..."
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/30 transition-all shadow-xl"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="space-y-6">
                    {loading ? (
                        Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-20 w-full" />
                            </div>
                        ))
                    ) : filteredHistory.length > 0 ? (
                        filteredHistory.map((gen: any, i: number) => (
                            <div
                                key={gen.id}
                                className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/20 hover:bg-white/[0.04] transition-all relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/20 group-hover:bg-indigo-500/50 transition-colors" />

                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
                                        <Calendar className="h-3 w-3" />
                                        {new Date(gen.createdAt).toLocaleDateString()} at {new Date(gen.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                    <button
                                        onClick={() => copyToClipboard(gen.result)}
                                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-slate-400 hover:text-white"
                                    >
                                        <Copy className="h-4 w-4" />
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-sm font-bold text-indigo-400/80 uppercase tracking-wider mb-2">Prompt</h3>
                                        <p className="text-white font-medium whitespace-pre-wrap">{gen.prompt}</p>
                                    </div>

                                    <div className="p-6 rounded-xl bg-slate-900/50 border border-white/5">
                                        <h3 className="text-sm font-bold text-emerald-400/80 uppercase tracking-wider mb-3 flex items-center gap-2">
                                            Result
                                            <Sparkles className="h-3 w-3" />
                                        </h3>
                                        <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                                            {gen.result}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-white/[0.02] border border-dashed border-white/10 rounded-3xl">
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6">
                                <Search className="h-8 w-8 text-slate-600" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
                            <p className="text-slate-500 mb-8">Try adjusting your search or start creating something new.</p>
                            <Link
                                href="/dashboard/generate"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-lg shadow-indigo-600/20"
                            >
                                <Sparkles className="h-4 w-4" />
                                Generate Now
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
