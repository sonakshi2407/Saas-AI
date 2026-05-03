"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader2, Sparkles, Send, Coins, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { getUser } from "@/app/actions";
import { Skeleton } from "@/lib/utils";

export default function GeneratePage() {
    const [prompt, setPrompt] = useState("");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const [credits, setCredits] = useState<number | null>(null);

    useEffect(() => {
        async function fetchCredits() {
            try {
                const user = await getUser();
                if (user) {
                    setCredits(user.credits);
                }
            } catch (error) {
                console.error("Failed to fetch user credits", error);
            }
        }
        fetchCredits();
    }, []);

    async function handleGenerate() {
        if (!prompt.trim()) {
            toast.error("Please enter a prompt");
            return;
        }

        if (credits !== null && credits <= 0) {
            toast.error("Insufficient credits. Please upgrade.");
            return;
        }

        setLoading(true);
        setResult("");

        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to generate content");
            }

            setResult(data.text);
            setCredits(data.remainingCredits);
            toast.success("Content generated successfully!");
        } catch (error: any) {
            toast.error(error.message || "An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            {/* Header */}
            <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/dashboard"
                            className="group flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 transition-colors hover:bg-slate-800"
                        >
                            <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
                        </Link>
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-indigo-400" />
                            <h1 className="text-xl font-bold tracking-tight text-white">
                                AI Generator
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900/50 px-4 py-1.5 ring-1 ring-slate-700/50">
                        <Coins className="h-4 w-4 text-amber-400" />
                        <span className="text-sm font-medium">
                            {credits === null ? <Skeleton className="h-4 w-12" /> : `${credits} Credits`}
                        </span>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                <div className="grid gap-8 lg:grid-cols-5">
                    {/* Input Section */}
                    <div className="lg:col-span-2">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label
                                    htmlFor="prompt"
                                    className="text-sm font-semibold uppercase tracking-wider text-slate-400"
                                >
                                    Prompt
                                </label>
                                <textarea
                                    id="prompt"
                                    rows={8}
                                    className="w-full rounded-xl border border-slate-800 bg-slate-900 p-4 text-white placeholder-slate-500 transition-colors focus:border-indigo-500/50 focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                                    placeholder="Describe what you want to generate (e.g., 'Write a detailed blog post about the benefits of local-first software...')"
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                />
                            </div>

                            <button
                                onClick={handleGenerate}
                                disabled={loading || !prompt.trim()}
                                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-indigo-600 px-6 py-4 font-bold text-white transition-all hover:bg-indigo-500 disabled:opacity-50"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-5 w-5" />
                                        Generate
                                    </>
                                )}
                            </button>

                            <p className="text-center text-xs text-slate-500">
                                Each generation costs 1 credit.
                            </p>
                        </div>
                    </div>

                    {/* Result Section */}
                    <div className="lg:col-span-3">
                        <div className="flex h-full flex-col space-y-2">
                            <span className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                                Result
                            </span>
                            <div className="relative min-h-[400px] flex-1 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 p-6">
                                {!result && !loading && (
                                    <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-900 shadow-inner">
                                            <Sparkles className="h-8 w-8 text-slate-700" />
                                        </div>
                                        <div className="max-w-[280px] space-y-2">
                                            <h3 className="font-semibold text-slate-300">
                                                Nothing generated yet
                                            </h3>
                                            <p className="text-sm text-slate-500">
                                                Enter a prompt on the left and click generate to see the magic happen.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {loading && (
                                    <div className="flex h-full flex-col items-center justify-center space-y-4">
                                        <div className="relative h-20 w-20">
                                            <div className="absolute inset-0 animate-ping rounded-full bg-indigo-500/20" />
                                            <div className="relative flex h-full w-full items-center justify-center">
                                                <Loader2 className="h-10 w-10 animate-spin text-indigo-500" />
                                            </div>
                                        </div>
                                        <p className="animate-pulse text-sm font-medium text-slate-400">
                                            AI is thinking...
                                        </p>
                                    </div>
                                )}

                                {result && (
                                    <div className="prose prose-invert max-w-none animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        {result.split("\n").map((line, i) => (
                                            <p key={i} className="mb-4 text-slate-300">
                                                {line}
                                            </p>
                                        ))}
                                    </div>
                                )}

                                {result && (
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(result);
                                            toast.success("Copied to clipboard");
                                        }}
                                        className="absolute right-4 top-4 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium hover:bg-slate-700 transition-colors"
                                    >
                                        Copy
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
