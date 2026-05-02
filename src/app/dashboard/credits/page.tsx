"use client";

import { useState, useEffect } from "react";
import { getUser, updateCredits } from "@/app/actions";
import { Sparkles, Coins, Check, Zap } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { Skeleton } from "@/lib/utils";

export default function CreditsPage() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const data = await getUser();
            setUser(data);
            setLoading(false);
        }
        load();
    }, []);

    const tiers = [
        {
            name: "Free",
            price: "₹0",
            credits: "10",
            features: ["10 Generations", "Basic Support", "Standard Speed"],
            current: user?.credits <= 10,
            cta: "Current Plan"
        },
        {
            name: "Pro",
            price: "₹499",
            credits: "100",
            features: ["100 Generations", "Priority Support", "Faster Speed", "History"],
            current: false,
            cta: "Get Started"
        },
        {
            name: "Scale",
            price: "₹1,999",
            credits: "500",
            features: ["500 Generations", "24/7 Support", "Ultra Speed", "API Access"],
            current: false,
            cta: "Go Unlimited"
        }
    ];

    async function handleTopUp(amount: number) {
        toast.promise(updateCredits((user?.credits || 0) + amount), {
            loading: "Processing payment...",
            success: (data) => {
                setUser(data);
                return `Successfully added ${amount} credits!`;
            },
            error: "Payment failed"
        });
    }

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
                    <div className="flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                        <Coins className="h-4 w-4 text-indigo-400" />
                        <span className="text-sm font-bold text-indigo-300">
                            {loading ? "..." : user?.credits} Credits
                        </span>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Choose your plan</h1>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">Get the credits you need to power your creativity. No hidden fees, cancel anytime.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {tiers.map((tier, i) => (
                        <div
                            key={i}
                            className={`relative p-8 rounded-3xl border ${tier.name === "Pro" ? "border-indigo-500 bg-indigo-500/5 shadow-2xl shadow-indigo-500/10" : "border-white/10 bg-white/[0.02]"} flex flex-col`}
                        >
                            {tier.name === "Pro" && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-widest">
                                    Most Popular
                                </div>
                            )}
                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-black text-white">{tier.price}</span>
                                    <span className="text-slate-500 font-medium">/month</span>
                                </div>
                                <div className="mt-4 flex items-center gap-2 text-indigo-400 font-bold bg-indigo-400/10 w-fit px-3 py-1 rounded-lg text-sm">
                                    <Coins className="h-4 w-4" />
                                    {tier.credits} Credits included
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {tier.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-slate-400">
                                        <Check className="h-5 w-5 text-indigo-500" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => i > 0 && handleTopUp(parseInt(tier.credits))}
                                disabled={tier.current || i === 0}
                                className={`w-full py-4 rounded-xl font-bold transition-all ${tier.current
                                        ? "bg-white/5 text-slate-500 cursor-not-allowed border border-white/5"
                                        : tier.name === "Pro"
                                            ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                                            : "bg-white text-slate-950 hover:bg-slate-200"
                                    }`}
                            >
                                {tier.cta}
                            </button>
                        </div>
                    ))}
                </div>

                {/* Demo Topup for User Testing */}
                <div className="mt-20 p-8 rounded-3xl border border-dashed border-white/20 text-center">
                    <h2 className="text-xl font-bold text-white mb-2">Developer Demo Mode</h2>
                    <p className="text-slate-500 mb-6">Since this is a demo, you can instantly top up your credits for free.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => handleTopUp(50)}
                            className="px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all flex items-center gap-2"
                        >
                            <Zap className="h-4 w-4" />
                            +50 Credits
                        </button>
                        <button
                            onClick={() => handleTopUp(100)}
                            className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all flex items-center gap-2"
                        >
                            <Zap className="h-4 w-4" />
                            +100 Credits
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
