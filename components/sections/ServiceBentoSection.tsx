"use client";

import { motion } from "framer-motion";
import MotionWrapper from "@/components/MotionWrapper";
import { Brain, Settings, Layers, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ServiceBentoSection() {
    return (
        <section id="services" className="bg-gray-50/30 py-32 px-6">
            <div className="mx-auto max-w-6xl">
                {/* ARCHITECTURE & COPY */}
                <MotionWrapper className="mb-20 text-left flex flex-col items-start">
                    <h2 className="font-jakarta text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-[1.1]">
                        Architecting Your <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#0ABAB5] to-teal-400">Competitive Advantage.</span>
                    </h2>
                    <p className="font-inter text-lg text-slate-500 max-w-2xl font-medium">
                        A curated suite of enterprise-grade AI capabilities, engineered for scalability and measurable impact.
                    </p>
                </MotionWrapper>

                {/* THE 3-PILLAR BENTO GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {/* Card 1: Intelligence & Logic */}
                    <MotionWrapper
                        delay={0.1}
                        className="group relative flex flex-col bg-white rounded-[20px] border border-slate-200 p-8 sm:p-10 transition-all duration-300 transform hover:-translate-y-[5px] hover:shadow-[0_15px_40px_rgba(10,186,181,0.1)] hover:border-[#0ABAB5]/20 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                            <Brain size={160} className="text-[#0ABAB5]" />
                        </div>
                        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-teal-50 to-white flex items-center justify-center border border-teal-100/50 shadow-sm mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">
                            <Brain size={28} className="text-[#0ABAB5]" />
                        </div>
                        <div className="relative z-10 flex-1">
                            <h3 className="font-jakarta text-2xl font-bold text-gray-900 tracking-tight mb-3">Intelligence & Logic</h3>
                            <p className="text-sm text-[#0ABAB5] font-semibold tracking-wide mb-6">THE BRAIN</p>

                            <ul className="space-y-3 mb-8">
                                {["Machine Learning", "Generative AI", "AI Research & Development"].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                                        <CheckCircle2 size={18} className="text-[#0ABAB5]/70 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="mt-auto relative z-10 pt-6 border-t border-slate-100">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ROI Focus</span>
                                <span className="text-sm font-semibold text-gray-800">Turning raw data into predictive foresight.</span>
                            </div>
                        </div>
                    </MotionWrapper>

                    {/* Card 2: Automation & Orchestration */}
                    <MotionWrapper
                        delay={0.2}
                        className="group relative flex flex-col bg-white rounded-[20px] border border-slate-200 p-8 sm:p-10 transition-all duration-300 transform hover:-translate-y-[5px] hover:shadow-[0_15px_40px_rgba(10,186,181,0.1)] hover:border-[#0ABAB5]/20 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                            <Settings size={160} className="text-[#0ABAB5]" />
                        </div>
                        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-teal-50 to-white flex items-center justify-center border border-teal-100/50 shadow-sm mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-45">
                            <Settings size={28} className="text-[#0ABAB5]" />
                        </div>
                        <div className="relative z-10 flex-1">
                            <h3 className="font-jakarta text-2xl font-bold text-gray-900 tracking-tight mb-3">Automation & Orchestration</h3>
                            <p className="text-sm text-[#0ABAB5] font-semibold tracking-wide mb-6">THE MUSCLE</p>

                            <ul className="space-y-3 mb-8">
                                {["Process Automation", "Autonomous Agents", "Chatbots & Conversational AI"].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                                        <CheckCircle2 size={18} className="text-[#0ABAB5]/70 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="mt-auto relative z-10 pt-6 border-t border-slate-100">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ROI Focus</span>
                                <span className="text-sm font-semibold text-gray-800">Eliminating manual bottlenecks at 24/7 scale.</span>
                            </div>
                        </div>
                    </MotionWrapper>

                    {/* Card 3: Infrastructure & Scale (Spans 2 columns on tablet+) */}
                    <MotionWrapper
                        delay={0.3}
                        className="md:col-span-2 group relative flex flex-col md:flex-row bg-white rounded-[20px] border border-slate-200 p-8 sm:p-10 transition-all duration-300 transform hover:-translate-y-[5px] hover:shadow-[0_15px_40px_rgba(10,186,181,0.1)] hover:border-[#0ABAB5]/20 overflow-hidden"
                    >
                        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -ml-20 md:left-auto md:ml-0 md:right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                            <Layers size={200} className="text-[#0ABAB5]" />
                        </div>
                        <div className="flex-1 relative z-10 md:pr-10">
                            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-teal-50 to-white flex items-center justify-center border border-teal-100/50 shadow-sm mb-8 group-hover:scale-110 transition-transform duration-500">
                                <Layers size={28} className="text-[#0ABAB5]" />
                            </div>
                            <h3 className="font-jakarta text-2xl font-bold text-gray-900 tracking-tight mb-3">Infrastructure & Scale</h3>
                            <p className="text-sm text-[#0ABAB5] font-semibold tracking-wide mb-6">THE FOUNDATION</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 mb-8 md:mb-0">
                                {["AI-Ready Software Dev", "Computer Vision", "AI Staff Augmentation"].map((item, i) => (
                                    <div key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                                        <CheckCircle2 size={18} className="text-[#0ABAB5]/70 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="md:w-[350px] md:border-l md:border-t-0 border-t border-slate-100 pt-6 md:pt-0 md:pl-10 mt-6 md:mt-0 flex flex-col justify-center relative z-10">
                            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                                <div className="flex flex-col gap-2">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#0ABAB5] animate-pulse" />
                                        ROI Focus
                                    </span>
                                    <span className="text-base font-semibold text-gray-800 leading-snug">Building the robust core of your AI future.</span>
                                </div>
                            </div>
                        </div>
                    </MotionWrapper>
                </div>

                {/* THE 'VIEW ALL' CTA STRATEGY */}
                <MotionWrapper delay={0.4} className="flex justify-center mt-12">
                    <a href="/services" className="group inline-flex flex-row items-center justify-center gap-2 h-12 px-8 rounded-full bg-white border border-slate-200 text-sm font-semibold text-gray-900 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0_4px_20px_rgba(10,186,181,0.1)] hover:border-[#0ABAB5]/20">
                        Explore Methodology
                        <ArrowRight size={16} className="text-[#0ABAB5] group-hover:translate-x-1 transition-transform" />
                    </a>
                </MotionWrapper>

            </div>
        </section>
    );
}
