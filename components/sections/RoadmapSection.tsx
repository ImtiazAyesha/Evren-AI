"use client";

import { motion } from "framer-motion";
import MotionWrapper from "@/components/MotionWrapper";
import { Search, Map, Code, Rocket, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const STEPS = [
    {
        id: "01",
        title: "Discovery",
        description: "ROI Analysis of your ecosystem.",
        icon: Search,
    },
    {
        id: "02",
        title: "Roadmap",
        description: "Fixed-price strategy & security audit.",
        icon: Map,
    },
    {
        id: "03",
        title: "Engineering",
        description: "Ethical, precision-build phase.",
        icon: Code,
    },
    {
        id: "04",
        title: "Integration",
        description: "Frictionless deployment & 24/7 governance.",
        icon: Rocket,
    },
];

export default function RoadmapSection() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section id="roadmap" className="bg-[#FFFFFF] py-32 px-6 relative overflow-hidden">
            {/* Subtle Blueprint Grid Background */}
            <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

            <div className="mx-auto max-w-6xl relative z-10">
                {/* SECTION STRUCTURE */}
                <MotionWrapper className="mb-24 text-center flex flex-col items-center">
                    <h2 className="font-jakarta text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-[1.1]">
                        A Seamless Path to <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#0ABAB5] to-teal-400">Deployment.</span>
                    </h2>
                    <p className="mt-2 font-inter text-lg text-slate-500 max-w-2xl mx-auto font-medium">
                        Ease the hidden costs of AI experimentation with our transparent, fixed-price deployment strategy.
                    </p>
                </MotionWrapper>

                {/* THE PIPELINE DESIGN (Horizontal Stepper) */}
                <div className="relative w-full max-w-5xl mx-auto mt-20 md:mt-32">

                    {/* SVG Connecting Line (Draws on scroll) */}
                    <div className="hidden md:block absolute top-[50px] left-[10%] right-[10%] h-[4px] z-0 -translate-y-1/2">
                        <svg className="w-full h-full preserve-3d" preserveAspectRatio="none">
                            {/* Dashed Background Line */}
                            <line x1="0" y1="2" x2="100%" y2="2" stroke="#E2E8F0" strokeWidth="4" strokeDasharray="8 8" />
                            {/* Animated Solid Line */}
                            <motion.line
                                x1="0"
                                y1="2"
                                x2="100%"
                                y2="2"
                                stroke="#0ABAB5"
                                strokeWidth="4"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                viewport={{ once: true, margin: "-100px" }}
                                className="opacity-0 lg:opacity-100" // Fallback solid for non-animated views usually, but here drawn
                            />
                            {/* Hover State Solid Line up to Hovered Node */}
                            {hoveredIndex !== null && (
                                <motion.line
                                    x1="0"
                                    y1="2"
                                    x2={`${(hoveredIndex / (STEPS.length - 1)) * 100}%`}
                                    y2="2"
                                    stroke="#0ABAB5"
                                    strokeWidth="4"
                                    layout
                                    className="transition-all duration-300 drop-shadow-[0_0_8px_rgba(10,186,181,0.5)]"
                                />
                            )}
                        </svg>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4 relative z-10 w-full place-items-center md:place-items-start">
                        {STEPS.map((step, index) => {
                            const Icon = step.icon;
                            const isHovered = hoveredIndex === index;

                            return (
                                <motion.div
                                    key={step.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    className="flex flex-col items-center relative group w-full"
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    {/* Mobile vertical line connecting steps */}
                                    {index !== STEPS.length - 1 && (
                                        <div className="block md:hidden absolute top-[100px] left-1/2 -translate-x-1/2 bottom-[-48px] w-[2px] bg-slate-200 z-0" />
                                    )}

                                    {/* Node Container */}
                                    <div className={`relative flex h-24 w-24 md:h-[100px] md:w-[100px] items-center justify-center rounded-full bg-white border shrink-0 transition-all duration-300 z-10 shadow-sm ${isHovered ? 'border-[#0ABAB5] shadow-[0_10px_30px_rgba(10,186,181,0.15)] scale-110' : 'border-slate-200'}`}>

                                        {/* Step Number Badge */}
                                        <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-sm z-20 transition-colors duration-300 ${isHovered ? 'bg-[#0ABAB5] text-white' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                                            <span className="font-jakarta text-[11px] font-black">
                                                {step.id}
                                            </span>
                                        </div>

                                        {/* Pulse Animation on Hover/Active */}
                                        {isHovered && (
                                            <div className="absolute inset-0 rounded-full border-2 border-[#0ABAB5]/50 animate-ping opacity-75" />
                                        )}

                                        {/* Icon */}
                                        <Icon size={32} className={`transition-colors duration-300 ${isHovered ? 'text-[#0ABAB5]' : 'text-slate-400'}`} />
                                    </div>

                                    {/* Text Content */}
                                    <div className="text-center w-full max-w-[220px] mt-6 relative">
                                        <h3 className={`font-jakarta text-xl font-bold transition-colors duration-300 mb-2 ${isHovered ? 'text-[#0ABAB5]' : 'text-gray-900'}`}>
                                            {step.title}
                                        </h3>
                                        <p className="font-inter text-slate-500 text-sm leading-relaxed min-h-[40px]">
                                            {step.description}
                                        </p>
                                    </div>

                                    {/* THE '50+ EXPERTS' VALIDATION BADGE (Attached near Step 3) */}
                                    {index === 2 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.8, duration: 0.5 }}
                                            className="absolute lg:-top-16 lg:left-1/2 lg:-translate-x-1/2 -top-12 md:-top-16 md:right-0 bg-white border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.06)] rounded-full px-4 py-2 flex items-center gap-3 z-30 w-max"
                                        >
                                            <div className="flex gap-1.5">
                                                <span className="text-sm">🇺🇸</span>
                                                <span className="text-sm">🇦🇪</span>
                                                <span className="text-sm">🇵🇰</span>
                                            </div>
                                            <div className="h-4 w-px bg-slate-200"></div>
                                            <span className="text-[10px] font-bold text-gray-900 tracking-wider">
                                                MANAGED BY 50+ GLOBAL ENGINEERS
                                            </span>
                                        </motion.div>
                                    )}

                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
