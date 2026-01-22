'use client'

import { useState, useEffect } from 'react';
import { generateReport } from '@/app/actions';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Droplets, Sun, Activity, Sparkles, Moon, Coffee, Heart, Star, CloudRain, Smile } from 'lucide-react';

interface DashboardClientProps {
    user: {
        age: number;
        gender: string;
    };
    initialReport: string | null;
}

export default function DashboardClient({ user, initialReport }: DashboardClientProps) {
    const [reportData, setReportData] = useState<any>(initialReport ? JSON.parse(initialReport) : null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Sync state with server-side updates (e.g. revalidatePath)
    useEffect(() => {
        if (initialReport) {
            try {
                setReportData(JSON.parse(initialReport));
            } catch (e) {
                console.error("Failed to parse initial report prop", e);
            }
        }
    }, [initialReport]);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log("Client: Form submitted, starting analysis...");
        setLoading(true);
        setError(null);
        setReportData(null);

        try {
            const formData = new FormData(event.currentTarget);
            const result = await generateReport(formData);
            console.log("Client: Received result from server:", result);

            if (result.error) {
                console.error("Client: Server returned error:", result.error);
                setError(result.error);
                setLoading(false);
            } else if (result.success && result.report) {
                console.log("Client: Server returned success. Parsing JSON...");
                try {
                    const json = JSON.parse(result.report);
                    console.log("Client: JSON parsed successfully:", json);
                    setReportData(json);

                    // CRITICAL: Only turn off loading AFTER state is set
                    // Using a small timeout to let the render cycle catch up
                    setTimeout(() => {
                        console.log("Client: Turning off loading state.");
                        setLoading(false);
                    }, 100);
                } catch (e) {
                    console.error("Client: Failed to parse report JSON", e);
                    setError("Failed to process the AI report.");
                    setLoading(false);
                }
            } else {
                console.error("Client: Unexpected result format:", result);
                setError("Received empty response from server.");
                setLoading(false);
            }
        } catch (e) {
            console.error("Client: Action execution error:", e);
            setError("An unexpected error occurred executing the request.");
            setLoading(false);
        }
    }

    const fadeIn = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar: Profile Input */}
            <div className="lg:col-span-4 xl:col-span-3">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white rounded-[2rem] p-8 sticky top-24 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-pink-100"
                >
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-pink-50 rounded-full mx-auto flex items-center justify-center text-pink-400 mb-4 shadow-inner">
                            <Smile size={32} />
                        </div>
                        <h2 className="text-2xl font-display font-bold text-foreground">Skin Profile</h2>
                        <p className="text-sm text-foreground/50">Let's get to know you</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-foreground/40 uppercase tracking-widest pl-2">My Skin is...</label>
                            <div className="relative">
                                <select name="skinCondition" className="w-full px-6 py-4 rounded-2xl bg-secondary/30 border-0 focus:bg-white focus:ring-2 focus:ring-pink-200 outline-none transition-all appearance-none cursor-pointer font-medium text-foreground" required>
                                    <option value="">Select Condition</option>
                                    <option value="Dry">Dry</option>
                                    <option value="Oily">Oily</option>
                                    <option value="Combination">Combination</option>
                                    <option value="Sensitive">Sensitive</option>
                                    <option value="Acne-Prone">Acne-Prone</option>
                                </select>
                                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-pink-300">▼</div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-foreground/40 uppercase tracking-widest pl-2">Environment</label>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="relative">
                                    <input name="temperature" type="number" step="0.1" required className="w-full px-5 py-4 rounded-2xl bg-secondary/30 border-0 focus:bg-white focus:ring-2 focus:ring-pink-200 outline-none transition-all font-medium" placeholder="25°C" />
                                    <Sun size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/20 pointer-events-none" />
                                </div>
                                <div className="relative">
                                    <input name="humidity" type="number" step="1" required className="w-full px-5 py-4 rounded-2xl bg-secondary/30 border-0 focus:bg-white focus:ring-2 focus:ring-pink-200 outline-none transition-all font-medium" placeholder="60%" />
                                    <Droplets size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/20 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 mt-2 bg-foreground text-white font-bold rounded-2xl shadow-xl shadow-pink-200 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : 'Analyze & Glow ✨'}
                        </button>
                    </form>
                </motion.div>
            </div>

            {/* Main Content: Results */}
            <div className="lg:col-span-8 xl:col-span-9">
                <AnimatePresence mode="wait">
                    {!reportData && !loading && !error && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center h-full min-h-[500px] text-center p-12 glass-panel rounded-[3rem]"
                        >
                            <div className="mb-6 relative">
                                <div className="absolute inset-0 bg-pink-200 blur-3xl opacity-30 rounded-full animate-float"></div>
                                <Sparkles size={64} className="text-pink-300 relative z-10" />
                            </div>
                            <h3 className="text-3xl font-display font-bold text-foreground mb-3">Your Journey Starts Here</h3>
                            <p className="text-foreground/60 max-w-md text-lg leading-relaxed">
                                Fill in your profile on the left to receive a custom skincare ritual designed just for you.
                            </p>
                        </motion.div>
                    )}

                    {loading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center h-full min-h-[500px] glass-panel rounded-[3rem]"
                        >
                            <div className="relative mb-8">
                                <div className="w-20 h-20 border-4 border-pink-100 border-t-pink-400 rounded-full animate-spin"></div>
                                <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-400 fill-pink-400 animate-pulse" size={24} />
                            </div>
                            <p className="text-foreground/60 font-medium tracking-wide animate-pulse">Designing your ritual...</p>
                        </motion.div>
                    )}

                    {error && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center h-[300px] bg-red-50 rounded-[3rem] p-8 text-center"
                        >
                            <Activity size={40} className="text-red-300 mb-4" />
                            <p className="text-red-500 font-medium">{error}</p>
                        </motion.div>
                    )}

                    {reportData && !loading && (
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                            className="space-y-8"
                        >
                            {/* Header */}
                            <motion.div variants={fadeIn} className="flex justify-between items-end px-4">
                                <div>
                                    <h2 className="text-4xl font-display font-bold text-foreground">Your Ritual</h2>
                                    <p className="text-foreground/50 mt-1">Curated with love for your {user.age}yo skin</p>
                                </div>
                                <div className="hidden md:block">
                                    <span className="px-4 py-2 bg-white rounded-full text-xs font-bold uppercase tracking-widest text-foreground/40 border border-foreground/5">
                                        {reportData.products?.length || 4} Steps
                                    </span>
                                </div>
                            </motion.div>

                            {/* Products Shelf */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {Object.entries(reportData.products || {}).map(([key, value], i) => (
                                    <motion.div
                                        key={key}
                                        variants={fadeIn}
                                        className={`p-6 rounded-[2rem] flex flex-col justify-between group h-full shadow-sm hover:-translate-y-1 transition-transform duration-300 ${i === 0 ? 'bg-pink-50' :
                                            i === 1 ? 'bg-blue-50' :
                                                i === 2 ? 'bg-green-50' : 'bg-amber-50'
                                            }`}
                                    >
                                        <div className="mb-4">
                                            <span className={`text-[10px] font-bold uppercase tracking-widest block mb-2 ${i === 0 ? 'text-pink-400' :
                                                i === 1 ? 'text-blue-400' :
                                                    i === 2 ? 'text-green-500' : 'text-amber-500'
                                                }`}>{key}</span>
                                            <p className="font-medium text-slate-700 text-sm leading-snug">
                                                {value as string}
                                            </p>
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-300 group-hover:text-yellow-400 transition-colors shadow-sm">
                                            <Star size={14} className="fill-current" />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Routines Timeline */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <motion.div variants={fadeIn} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-border/50">
                                    <div className="flex items-center gap-4 mb-8">
                                        <span className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center">
                                            <Sun size={24} />
                                        </span>
                                        <h3 className="text-xl font-display font-bold text-foreground">Morning</h3>
                                    </div>
                                    <div className="space-y-6 relative pl-3">
                                        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-border/40 -z-10"></div>
                                        {(reportData.morningRoutine || []).map((step: string, i: number) => (
                                            <div key={i} className="flex gap-4 items-start">
                                                <div className="w-3 h-3 rounded-full bg-amber-200 border-4 border-white shadow-sm mt-1.5 flex-shrink-0"></div>
                                                <p className="text-sm text-foreground/70 leading-relaxed">{step}</p>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                <motion.div variants={fadeIn} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-border/50">
                                    <div className="flex items-center gap-4 mb-8">
                                        <span className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center">
                                            <Moon size={24} />
                                        </span>
                                        <h3 className="text-xl font-display font-bold text-foreground">Evening</h3>
                                    </div>
                                    <div className="space-y-6 relative pl-3">
                                        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-border/40 -z-10"></div>
                                        {(reportData.nightRoutine || []).map((step: string, i: number) => (
                                            <div key={i} className="flex gap-4 items-start">
                                                <div className="w-3 h-3 rounded-full bg-indigo-200 border-4 border-white shadow-sm mt-1.5 flex-shrink-0"></div>
                                                <p className="text-sm text-foreground/70 leading-relaxed">{step}</p>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>

                            {/* Wellness Cards */}
                            <motion.div variants={fadeIn} className="grid md:grid-cols-3 gap-6">
                                {/* Diet - Redesigned */}
                                <div className="glass-card p-6 rounded-[2.5rem] md:col-span-2 flex flex-col justify-center bg-gradient-to-br from-green-50/50 to-emerald-50/20">
                                    <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
                                        <span className="text-emerald-500">🥗</span> Nourish
                                    </h4>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block mb-2">Eat More</span>
                                            <div className="flex flex-wrap gap-2">
                                                {reportData.diet?.include?.map((f: string, i: number) => (
                                                    <span key={i} className="px-3 py-1 bg-white rounded-full text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">{f}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block mb-2">Eat Less</span>
                                            <div className="flex flex-wrap gap-2">
                                                {reportData.diet?.avoid?.map((f: string, i: number) => (
                                                    <span key={i} className="px-3 py-1 bg-white rounded-full text-xs font-medium text-rose-700 shadow-sm border border-rose-100">{f}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Hydration - Visual Redesign */}
                                <div className="glass-card p-6 rounded-[2.5rem] flex flex-col items-center justify-center text-center relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
                                    <div className="absolute inset-x-0 bottom-0 h-16 bg-blue-100/50 blur-2xl"></div>
                                    <CloudRain size={32} className="text-blue-300 mb-2" />
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-1">Hydration</h4>
                                    <p className="text-4xl font-display font-bold text-foreground">{reportData.waterIntake}</p>
                                    <p className="text-sm text-foreground/40">Liters / Day</p>
                                </div>
                            </motion.div>

                            {/* Lifestyle Tips - Horizontal Scroll or Grid */}
                            <motion.div variants={fadeIn}>
                                <h3 className="text-lg font-bold text-foreground mb-4 px-4">Holistic Tips</h3>
                                <div className="grid md:grid-cols-3 gap-4">
                                    {(reportData.lifestyleTips || []).map((t: any, i: number) => (
                                        <div key={i} className="bg-white p-6 rounded-[2rem] border border-border/50 hover:border-pink-200 transition-colors">
                                            <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 mb-3">
                                                <Heart size={14} className="fill-current" />
                                            </div>
                                            <p className="text-sm text-foreground/70 leading-relaxed">{t.tip}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
