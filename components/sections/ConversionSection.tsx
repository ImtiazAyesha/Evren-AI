"use client";

import { motion } from "framer-motion";
import MotionWrapper from "@/components/MotionWrapper";
import { ArrowRight, ShieldCheck, Cpu, Globe2, MapPin } from "lucide-react";
import { DottedMap } from "@/components/ui/dotted-map";

const PingNode = ({ top, left, label }: { delay?: number, top: string, left: string, label: string }) => (
    <div
        className="absolute flex flex-col items-center justify-center z-50 pointer-events-none"
        style={{ top, left, transform: 'translate(-50%, -50%)', opacity: 1 }}
    >
        <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 cursor-default"
        >
            <div className="relative flex items-center justify-center">
                <MapPin
                    className="relative w-12 h-12 md:w-14 md:h-14"
                    fill="#0ABAB5"
                    stroke="white"
                    strokeWidth={2}
                />
            </div>
            <span className="relative font-jakarta text-lg md:text-xl font-extrabold tracking-widest uppercase text-[#0ABAB5] bg-white/50 backdrop-blur-sm px-2 py-0.5 rounded-full mt-1">
                {label}
            </span>
        </motion.div>
    </div>
);

export default function ConversionSection() {
    return (
        <section className="relative w-full border-b border-[#E2E8F0] py-32 md:py-48 overflow-hidden bg-white flex flex-col items-center justify-center">

            {/* Subtle MagicUI Dotted Map & Pips */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
                <div className="absolute inset-0 opacity-[0.25] z-0">
                    <DottedMap dotRadius={0.1} />
                </div>

                <div className="relative w-[1000px] max-w-none md:w-full md:max-w-6xl aspect-[2/1] pointer-events-none z-20">
                    {/* Staggered Teal Location Pins - 1 Left, 2 Right */}
                    <PingNode top="30%" left="10%" label="TX" />

                    <PingNode top="10%" left="80%" label="UAE" />
                    <PingNode top="65%" left="92%" label="LHE" />
                </div>
            </div>

            {/* Content Foreground */}
            <div className="relative z-10 w-full max-w-5xl px-6 mx-auto flex flex-col items-center text-center">
                <MotionWrapper delay={0.1} className="flex flex-col items-center w-full">

                    <h2 className="font-jakarta text-5xl md:text-6xl text-[#0F172A] font-extrabold tracking-tight mb-6 leading-[1.1]">
                        Ready to Build Your <br className="hidden md:block" /> Unfair Advantage?
                    </h2>

                    <p className="font-inter text-slate-600 max-w-[600px] text-lg md:text-xl font-medium mb-12 leading-relaxed">
                        Stop experimenting. Start engineering. Book a complimentary strategy session with our global team to map your AI ROI roadmap.
                    </p>

                    {/* The Call to Action */}
                    <div className="flex flex-col items-center w-full">
                        <div className="relative group pointer-events-auto z-20">
                            <a
                                href="/contact"
                                className="w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-gray-900 px-10 font-sans text-sm font-semibold text-white transition-all hover:bg-gray-800 pointer-events-auto"
                            >
                                Book My Strategy Call
                                <ArrowRight size={16} className="text-[#0ABAB5] group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>

                        {/* Text Stats */}
                        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 text-slate-500 font-inter text-sm font-semibold tracking-wide">
                            <span className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-[#0ABAB5]" /> Zero Risk. No obligation.
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200 hidden md:block"></span>
                            <span className="flex items-center gap-2">
                                <Cpu className="w-5 h-5 text-[#0ABAB5]" /> Direct access to Senior Engineers.
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200 hidden md:block"></span>
                            <span className="flex items-center gap-2">
                                <Globe2 className="w-5 h-5 text-[#0ABAB5]" /> 50+ Projects Delivered.
                            </span>
                        </div>
                    </div>

                </MotionWrapper>
            </div>
        </section>
    );
}
