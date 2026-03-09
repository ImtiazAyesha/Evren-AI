"use client";

import { motion } from "framer-motion";
import MotionWrapper from "@/components/MotionWrapper";
import { Database, FileText, TrendingDown, Network, Bot, TrendingUp, Layers, User, HelpCircle, FileCode } from "lucide-react";

const DataNode = ({ state, icon: Icon, title, desc }: { state: 'chaos' | 'clarity', icon: any, title: string, desc: string }) => {
    if (state === 'chaos') {
        return (
            <div className="flex items-center gap-4 p-4 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50/50 text-gray-400 filter grayscale blur-[0.5px]">
                <div className="p-2 border border-dashed border-gray-300 rounded-lg shrink-0"><Icon size={20} /></div>
                <div className="flex flex-col">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">{title}</span>
                    <span className="font-inter text-[10px] sm:text-xs mt-1 line-clamp-1">{desc}</span>
                </div>
            </div>
        );
    }
    return (
        <div className="flex items-center gap-4 p-4 rounded-xl border border-teal-100 bg-white/95 shadow-[0_8px_30px_rgb(10,186,181,0.08)] text-gray-800 transition-all hover:border-[#0ABAB5]/50">
            <div className="p-2 bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-lg text-[#0ABAB5] shadow-sm shrink-0"><Icon size={20} /></div>
            <div className="flex flex-col">
                <span className="font-mono text-xs font-bold text-[#0ABAB5] uppercase tracking-wider drop-shadow-sm">{title}</span>
                <span className="font-inter font-medium text-[10px] sm:text-xs text-gray-600 mt-1 line-clamp-1">{desc}</span>
            </div>
        </div>
    );
};

export default function ChaosToClaritySection() {
    return (
        <section id="chaos-to-clarity" className="bg-[#FFFFFF] py-32 px-6 overflow-hidden relative border-y border-gray-100">
            {/* Very faint 'Blueprint' grid in light grey for the section background */}
            <div className="absolute inset-0 bg-blueprint opacity-30 pointer-events-none z-0"></div>

            <div className="mx-auto max-w-6xl relative z-10 flex flex-col">
                {/* Headline Section */}
                <MotionWrapper className="mb-16 max-w-3xl">
                    <h2 className="font-jakarta text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-[54px] mb-6 leading-[1.1]">
                        From Data Chaos to <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ABAB5] to-teal-400 drop-shadow-sm">
                            Predictive Clarity.
                        </span>
                    </h2>
                    <p className="font-inter text-lg text-gray-600 font-medium leading-relaxed">
                        We don't just organize data; we engineer foresight. Evren AI transforms your operational blind spots into a high-definition roadmap for enterprise ROI.
                    </p>
                </MotionWrapper>

                {/* The Transformation Canvas */}
                <div className="relative w-full h-auto min-h-[550px] lg:h-[500px] bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] select-none">

                    {/* Inner faintly visible Blueprint Grid on the canvas */}
                    <div className="absolute inset-0 bg-blueprint opacity-40 pointer-events-none"></div>

                    {/* --- THE 'CHAOS' LAYER (Base) --- */}
                    <div className="absolute inset-0 flex flex-col lg:flex-row items-stretch lg:items-center justify-between p-6 sm:p-8 lg:p-12 z-0 gap-8 lg:gap-0">
                        {/* 1. Left Input */}
                        <div className="flex flex-col justify-center gap-4 w-full lg:w-[35%] z-10 lg:h-full">
                            <DataNode state="chaos" icon={Database} title="Siloed Data" desc="Isolated departments & strict data boundaries." />
                            <DataNode state="chaos" icon={FileText} title="Unstructured PDFs" desc="Hours wasted manually parsing static documents." />
                            <DataNode state="chaos" icon={User} title="Manual Tasks" desc="Human bottleneck and brittle security gaps." />
                        </div>

                        {/* 2. Middle Connectors (Chaos) */}
                        <div className="hidden lg:flex flex-1 justify-center items-center w-full relative h-full opacity-30">
                            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path d="M 0 20 C 50 20, 50 50, 100 50" fill="none" strokeWidth="0.5" strokeDasharray="2 2" stroke="#9ca3af" />
                                <path d="M 0 50 C 50 50, 50 50, 100 50" fill="none" strokeWidth="0.5" strokeDasharray="2 2" stroke="#9ca3af" />
                                <path d="M 0 80 C 50 80, 50 50, 100 50" fill="none" strokeWidth="0.5" strokeDasharray="2 2" stroke="#9ca3af" />
                            </svg>
                            <div className="p-3 bg-gray-100 rounded-full border border-gray-300 border-dashed text-gray-400 relative z-10 filter grayscale">
                                <HelpCircle size={24} />
                            </div>
                        </div>

                        {/* 3. Right Output */}
                        <div className="flex flex-col justify-center gap-4 w-full lg:w-[30%] z-10 lg:h-full">
                            <DataNode state="chaos" icon={TrendingDown} title="Delayed Reporting" desc="Looking backwards at stale info." />
                            <DataNode state="chaos" icon={HelpCircle} title="Unclear ROI" desc="Guesswork around true operational costs." />
                        </div>
                    </div>

                    {/* --- THE 'CLARITY' LAYER (Reveal) --- */}
                    <motion.div
                        className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between p-6 sm:p-8 lg:p-12 z-10 gap-8 lg:gap-0"
                        animate={{ clipPath: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"] }}
                        transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                    >
                        {/* Clarity Background Gradients */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,186,181,0.06)_0%,transparent_60%)] pointer-events-none"></div>
                        <div className="absolute inset-0 bg-blueprint opacity-20 pointer-events-none mix-blend-multiply"></div>

                        {/* 1. Left Input */}
                        <div className="flex flex-col justify-center gap-4 w-full lg:w-[35%] z-10 lg:h-full">
                            <DataNode state="clarity" icon={Network} title="Unified Infrastructure" desc="A centralized intelligence layer for all data." />
                            <DataNode state="clarity" icon={FileCode} title="Structured Data" desc="Active data streams & instantly readable APIs." />
                            <DataNode state="clarity" icon={Bot} title="Autonomous Execution" desc="24/7 self-regulating operations & governance." />
                        </div>

                        {/* 2. Middle Connectors (Clarity) */}
                        <div className="hidden lg:flex flex-1 justify-center items-center w-full relative h-full">
                            <svg className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path d="M 0 20 C 50 20, 50 50, 48 50" fill="none" strokeWidth="0.8" stroke="#0ABAB5" strokeOpacity="0.4" />
                                <path d="M 0 50 C 50 50, 50 50, 48 50" fill="none" strokeWidth="0.8" stroke="#0ABAB5" strokeOpacity="0.4" />
                                <path d="M 0 80 C 50 80, 50 50, 48 50" fill="none" strokeWidth="0.8" stroke="#0ABAB5" strokeOpacity="0.4" />

                                <path d="M 52 50 C 60 50, 70 30, 100 30" fill="none" strokeWidth="1" stroke="#0ABAB5" strokeOpacity="0.8" />
                                <path d="M 52 50 C 60 50, 70 70, 100 70" fill="none" strokeWidth="1" stroke="#0ABAB5" strokeOpacity="0.8" />
                            </svg>
                            {/* Glowing Active Engine */}
                            <div className="relative w-16 h-16 bg-white border border-teal-200 rounded-2xl shadow-[0_0_30px_rgba(10,186,181,0.4)] flex items-center justify-center text-[#0ABAB5] z-10">
                                <Layers size={28} />
                                <div className="absolute -inset-2 rounded-2xl border border-[#0ABAB5]/40 animate-ping"></div>
                            </div>
                        </div>

                        {/* 3. Right Output (Stat Tags) */}
                        <div className="flex flex-col justify-center gap-5 w-full lg:w-[30%] z-10 lg:h-full pl-0 lg:pl-6">

                            <div className="flex flex-col p-5 rounded-2xl border border-teal-100 bg-white shadow-[0_12px_40px_rgba(10,186,181,0.08)] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-teal-50 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
                                <div className="flex items-center gap-1.5 mb-2 relative z-10">
                                    <TrendingUp size={14} className="text-[#0ABAB5]" />
                                    <span className="font-mono text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest leading-none drop-shadow-sm">Prediction Accuracy</span>
                                </div>
                                <span className="font-jakarta text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-none relative z-10">99.8%</span>
                                <span className="font-inter text-[10px] font-bold text-[#0ABAB5] mt-2 relative z-10 uppercase tracking-wider">Active Multi-Modal Validation</span>
                            </div>

                            <div className="flex flex-col p-5 rounded-2xl border border-teal-300 bg-gradient-to-br from-[#0ABAB5] to-teal-400 text-white shadow-[0_12px_40px_rgba(10,186,181,0.25)] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
                                <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-4 translate-y-4 pointer-events-none transition-transform group-hover:-translate-y-2">
                                    <Database size={80} />
                                </div>
                                <div className="flex items-center gap-1.5 mb-2 relative z-10">
                                    <TrendingUp size={14} className="text-white" />
                                    <span className="font-mono text-[10px] sm:text-xs font-bold text-teal-50 uppercase tracking-widest leading-none drop-shadow-sm">Projected ROI</span>
                                </div>
                                <span className="font-jakarta text-3xl sm:text-5xl font-black text-white tracking-tight leading-none relative z-10 drop-shadow-md">+24%</span>
                                <span className="font-inter text-[10px] font-bold text-white/90 mt-2 tracking-wide uppercase relative z-10">First Quarter Increase</span>
                            </div>

                        </div>
                    </motion.div>

                    {/* --- THE SCANNER BEAM --- */}
                    <motion.div
                        className="absolute top-0 bottom-0 w-[4px] shadow-[0_0_20px_4px_rgba(10,186,181,0.5)] z-20 flex justify-center bg-gradient-to-b from-transparent via-[#0ABAB5] to-transparent pointer-events-none"
                        animate={{ left: ["0%", "100%"] }}
                        transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                    >
                        <div className="absolute top-6 sm:top-8 -translate-x-1/2 whitespace-nowrap">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#0ABAB5]/50 shadow-[0_0_15px_rgba(10,186,181,0.4)] backdrop-blur-md">
                                <div className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ABAB5] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ABAB5]"></span>
                                </div>
                                <span className="font-mono text-[9px] font-bold text-[#0ABAB5] uppercase tracking-[0.15em] pt-[1px]">
                                    Evren Engine Active
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
