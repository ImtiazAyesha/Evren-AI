"use client";

import { motion } from "framer-motion";
import {
    ArrowRight,
    TrendingUp,
    Globe,
    Clock,
    Activity
} from "lucide-react";

const headlineVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.04
        }
    }
};

const letterVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
};

const H1Text1 = "Stop Experimenting";
const H1Text2 = "with AI.";
const H1Text3 = "Start Driving ROI.";

// --- Isometric SVG Components ---

const Cylinder = ({ x, y, rx, ry, h, fill, stroke, topFill }: any) => (
    <g>
        <path d={`M ${x - rx} ${y} L ${x - rx} ${y + h} A ${rx} ${ry} 0 0 0 ${x + rx} ${y + h} L ${x + rx} ${y} Z`} fill={fill} stroke={stroke} strokeWidth="1" />
        <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={topFill || fill} stroke={stroke} strokeWidth="1" />
    </g>
);

const IsoCube = ({ x, y, size, h, topFill, leftFill, rightFill, stroke }: any) => {
    const dx = size;
    const dy = size * 0.5;
    return (
        <g>
            <path d={`M ${x} ${y + dy} L ${x - dx} ${y} L ${x - dx} ${y + h} L ${x} ${y + dy + h} Z`} fill={leftFill} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
            <path d={`M ${x} ${y + dy} L ${x + dx} ${y} L ${x + dx} ${y + h} L ${x} ${y + dy + h} Z`} fill={rightFill} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
            <path d={`M ${x} ${y - dy} L ${x + dx} ${y} L ${x} ${y + dy} L ${x - dx} ${y} Z`} fill={topFill} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
        </g>
    );
};

const IsoModule = ({ x, y, title, services, delay }: any) => (
    <motion.g
        initial={{ y: 0 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
        className="group cursor-default"
    >
        {/* Base shadow/plate */}
        <path d={`M ${x} ${y - 40} L ${x + 80} ${y} L ${x} ${y + 40} L ${x - 80} ${y} Z`} className="fill-slate-50/50 stroke-slate-200 group-hover:fill-[#0ABAB5]/5 transition-colors duration-500" strokeWidth="1" strokeDasharray="3 3" />

        {/* 3 Floating nodes */}
        <IsoCube x={x} y={y - 12} size={18} h={22} topFill="#ffffff" leftFill="#f8fafc" rightFill="#f1f5f9" stroke="#cbd5e1" />
        <IsoCube x={x - 28} y={y + 8} size={14} h={14} topFill="#ffffff" leftFill="#f8fafc" rightFill="#f1f5f9" stroke="#cbd5e1" />
        <IsoCube x={x + 24} y={y - 4} size={14} h={18} topFill="#2dd4bf" leftFill="#0ABAB5" rightFill="#0d9488" stroke="#0f766e" />

        {/* Label using foreignObject */}
        <foreignObject x={x - 100} y={y + 50} width="200" height="150" className="overflow-visible pointer-events-none">
            <div className="flex flex-col items-center justify-start text-center h-full">
                <div className="bg-white/90 backdrop-blur border border-slate-200 shadow-sm rounded px-3 py-1 mb-2 transform transition-transform group-hover:-translate-y-1">
                    <div className="text-[10px] font-bold text-gray-900 tracking-widest">{title}</div>
                </div>
                <div className="flex flex-col gap-1 pointer-events-auto opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    {services.map((s: string) => (
                        <div key={s} className="text-[9px] font-medium text-gray-600 bg-white/50 px-2 py-0.5 rounded border border-transparent shadow-[0_2px_4px_-2px_rgba(0,0,0,0.05)] group-hover:text-[#0ABAB5] group-hover:border-[#0ABAB5]/20 transition-colors">
                            {s}
                        </div>
                    ))}
                </div>
            </div>
        </foreignObject>
    </motion.g>
);

const HubCluster = ({ x, y, delay }: any) => (
    <motion.g
        initial={{ y: 0 }}
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
        className="group cursor-default"
    >
        <ellipse cx={x} cy={y} rx={90} ry={45} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 6" className="opacity-70" />

        <foreignObject x={x - 80} y={y - 70} width="160" height="150" className="overflow-visible pointer-events-none">
            <div className="flex flex-col items-start gap-2 relative h-full w-full">
                <div className="absolute right-6 top-0 bg-white border border-slate-200 shadow-sm rounded-full px-3 py-1.5 flex items-center gap-2 transform transition-all group-hover:-translate-y-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-bold text-gray-700">TX - HQ</span>
                </div>

                <div className="absolute right-14 top-10 bg-white border border-slate-200 shadow-sm rounded-full px-3 py-1.5 flex items-center gap-2 transform transition-all group-hover:-translate-y-1 delay-75">
                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-bold text-gray-700">DXB - UAE</span>
                </div>

                <div className="absolute right-0 top-20 bg-white border border-slate-200 shadow-sm rounded-full px-3 py-1.5 flex items-center gap-2 transform transition-all group-hover:-translate-y-1 delay-150">
                    <div className="w-1.5 h-1.5 bg-[#0ABAB5] rounded-full animate-pulse" />
                    <span className="text-[9px] font-bold text-gray-700">LHE - PK</span>
                </div>

                <div className="absolute right-8 top-32 bg-white/80 backdrop-blur px-2 py-0.5 rounded border border-gray-100 text-[9px] font-bold text-gray-500 tracking-widest shadow-[0_4px_10px_rgba(0,0,0,0.03)] opacity-80">
                    OFFICE HUBS
                </div>
            </div>
        </foreignObject>
    </motion.g>
);

const CoreInfra = ({ x, y }: any) => {
    const layerVariants: any = {
        animate: (customDelay: number) => ({
            y: [-15, 0],   // Drop in from slightly above
            opacity: [0, 1, 1], // Fade in
            transition: {
                duration: 2,
                ease: "easeOut",
                delay: customDelay,
                repeat: Infinity,
                repeatDelay: 4 // Wait 4 seconds before dropping again
            }
        })
    };

    return (
        <g className="cursor-default">
            {/* Shadow/Base */}
            <ellipse cx={x} cy={y + 50} rx={110} ry={55} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 6" className="opacity-70" />

            {/* Core Stack Layers - Rendered Bottom to Top, Animated Top to Bottom */}

            {/* Bottom layer */}
            <motion.g custom={2} variants={layerVariants} animate="animate" initial={{ opacity: 0 }}>
                <Cylinder x={x} y={y + 20} rx={100} ry={50} h={30} fill="#f1f5f9" stroke="#cbd5e1" topFill="#f8fafc" />
            </motion.g>

            {/* Middle Data processing layer (glowing primary) */}
            <motion.g custom={1.2} variants={layerVariants} animate="animate" initial={{ opacity: 0 }}>
                <Cylinder x={x} y={y} rx={95} ry={47.5} h={15} fill="#0ABAB5" stroke="#0d9488" topFill="#2dd4bf" />
            </motion.g>

            {/* Top layer */}
            <motion.g custom={0.4} variants={layerVariants} animate="animate" initial={{ opacity: 0 }}>
                <Cylinder x={x} y={y - 40} rx={100} ry={50} h={40} fill="#ffffff" stroke="#cbd5e1" topFill="#f8fafc" />
            </motion.g>

            <foreignObject x={x - 100} y={y - 120} width="200" height="60" className="overflow-visible pointer-events-none">
                <div className="flex flex-col items-center justify-center w-full">
                    <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="bg-teal-50 border border-teal-200 shadow-sm px-3 py-1.5 rounded-full flex items-center gap-1.5"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0ABAB5] animate-pulse" />
                        <span className="text-teal-700 text-[9px] font-bold tracking-wide">50+ ACTIVE ENGINEERS</span>
                    </motion.div>
                </div>
            </foreignObject>

            <foreignObject x={x - 100} y={y - 30} width="200" height="40" className="overflow-visible pointer-events-none">
                <div className="flex flex-col items-center justify-center w-full opacity-80 z-20 relative">
                    <div className="font-mono text-[11px] font-bold text-gray-800 tracking-widest relative">
                        EVREN CORE INFRA
                    </div>
                </div>
            </foreignObject>
        </g>
    );
};

export default function HeroSection() {
    const flowPaths = [
        { d: "M 400 320 L 200 220", delay: 0 },
        { d: "M 400 320 L 200 450", delay: 1.5 },
        { d: "M 400 320 L 600 450", delay: 0.8 },
        { d: "M 600 200 L 400 320", delay: 2.2, color: "#94a3b8" } // Hubs to core
    ];

    return (
        <section
            id="hero"
            className="relative w-full bg-white flex flex-col pt-20 pb-24 overflow-hidden"
        >
            {/* Very subtle, light-grey Engineering Grid Pattern (Faded out on the right to not obscure UI) */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:linear-gradient(to_right,white_45%,transparent_75%)]" />

            {/* Central Tiffany Blue Ambient Glow */}
            <div className="absolute top-1/2 -translate-y-1/2 xl:right-[-10%] lg:right-0 right-0 h-[800px] w-full max-w-[1200px] z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(10,186,181,0.12)_0%,transparent_50%)]" />

            <div className="mx-auto max-w-7xl px-6 w-full flex flex-col z-10 relative">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 w-full items-center">

                    {/* Left Column (50% text layout to give more room) */}
                    <div className="lg:w-[50%] flex flex-col justify-center pt-8 pb-12 relative z-10">
                        {/* Eyebrow */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="mb-8 flex"
                        >
                            <div className="inline-flex items-center rounded-full bg-white border border-slate-200 px-4 py-1.5 shadow-sm">
                                <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[0.2em]">
                                    ROI-DRIVEN AI ARCHITECTURE
                                </span>
                            </div>
                        </motion.div>

                        {/* H1 Headline with Staggered Letter Fade-In */}
                        <motion.h1
                            variants={headlineVariants}
                            initial="hidden"
                            animate="visible"
                            className="text-[44px] sm:text-5xl lg:text-[60px] font-extrabold tracking-tight text-gray-900 leading-[1.05] mb-6"
                        >
                            <div className="block">
                                {H1Text1.split("").map((char, index) => (
                                    <motion.span key={`a-${index}`} variants={letterVariants} className="inline-block">
                                        {char === " " ? "\u00A0" : char}
                                    </motion.span>
                                ))}
                            </div>
                            <div className="block text-[#0ABAB5]">
                                {H1Text2.split("").map((char, index) => (
                                    <motion.span key={`b-${index}`} variants={letterVariants} className="inline-block">
                                        {char === " " ? "\u00A0" : char}
                                    </motion.span>
                                ))}
                            </div>
                            <div className="block mt-2">
                                {H1Text3.split("").map((char, index) => (
                                    <motion.span key={`c-${index}`} variants={letterVariants} className="inline-block">
                                        {char === " " ? "\u00A0" : char}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.h1>

                        {/* Sub-text */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="text-base sm:text-lg text-gray-500 font-medium leading-[1.8] max-w-[500px] mb-12 pr-4 lg:pr-8"
                        >
                            We bridge the gap between AI hype and measurable P&L outcomes. High-trust, engineering-led transformation with zero black boxes. <span className="font-bold text-gray-900 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#0ABAB5] after:opacity-50">No experiments. Just performance.</span>
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col sm:flex-row items-center gap-6"
                        >
                            <a
                                href="#contact"
                                className="w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-lg bg-gray-900 px-8 font-sans text-sm font-semibold text-white transition-all hover:bg-gray-800"
                            >
                                Book a Strategy Call
                            </a>

                            <a
                                href="#case-studies"
                                className="group w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2 border-b border-transparent px-2 font-sans text-sm font-semibold text-gray-600 transition-all hover:text-gray-900"
                            >
                                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gray-900 after:transition-all after:duration-300 group-hover:after:w-full">
                                    View Case Studies
                                </span>
                                <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} />
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Column (50%) - Isometric Architectural Diagram */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="lg:w-[50%] flex items-center lg:justify-end justify-center w-full relative mt-24 lg:-mt-2 xl:-mt-6 xl:-mr-32 lg:-mr-16 z-0"
                    >
                        <div className="w-[180%] sm:w-[190%] lg:w-[250%] xl:w-[300%] max-w-[2600px] aspect-[4/3] relative xl:right-[-25%] lg:right-[-10%] sm:right-0 pointer-events-none">
                            <svg className="absolute inset-0 w-full h-full overflow-visible xl:scale-[1.2] lg:scale-[1.05] scale-[0.95] origin-right drop-shadow-[0_10px_40px_rgba(10,186,181,0.15)] pointer-events-auto" viewBox="150 -20 650 700" preserveAspectRatio="xMidYMid meet">
                                <defs>
                                    <filter id="glow">
                                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                                        <feMerge>
                                            <feMergeNode in="coloredBlur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>

                                {/* Connecting Paths and Pulses */}
                                <g id="data-paths">
                                    {flowPaths.map((p, i) => (
                                        <g key={`path-${i}`}>
                                            <path d={p.d} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" className="opacity-80" />
                                            <circle r="4" fill={p.color || "#0ABAB5"} filter="url(#glow)">
                                                <animateMotion
                                                    path={p.d}
                                                    dur="3.5s"
                                                    begin={`${p.delay}s`}
                                                    repeatCount="indefinite"
                                                />
                                            </circle>
                                        </g>
                                    ))}
                                </g>

                                {/* Connecting paths to floating tags */}
                                <g id="tag-lines" className="opacity-100">
                                    <path d="M 100 100 L 160 180" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
                                    <path d="M 100 610 L 160 530" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
                                    <path d="M 580 360 L 510 340" fill="none" stroke="#f472b6" strokeWidth="2" strokeDasharray="4 4" />
                                    <path d="M 660 610 L 640 540" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
                                </g>

                                {/* 9-Service Modules (Isometric Clusters) */}
                                <IsoModule x={200} y={220} delay={0} title="INTELLIGENCE" services={["Machine Learning", "Generative AI", "R&D"]} />
                                <IsoModule x={200} y={450} delay={1.2} title="AUTOMATION" services={["Process Automation", "Autonomous Agents", "Conversational AI"]} />
                                <IsoModule x={600} y={450} delay={0.8} title="INFRASTRUCTURE" services={["AI-Ready Software", "Computer Vision", "Staff Augmentation"]} />

                                {/* Hubs */}
                                <HubCluster x={600} y={200} delay={0.5} />

                                {/* Central Core Engine */}
                                <CoreInfra x={400} y={320} />

                                {/* 'Real ROI' Floating Data Tags */}
                                <g id="roi-tags">
                                    {/* Tag 1: Connecting to Intelligence (Top Left) / Moved Above */}
                                    <foreignObject x={20} y={60} width="160" height="40" className="overflow-visible pointer-events-none">
                                        <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }} className="bg-white/95 backdrop-blur border border-teal-200 shadow-[0_4px_12px_rgba(10,186,181,0.15)] rounded px-2 py-1.5 flex items-center justify-center gap-2 relative z-50">
                                            <div className="bg-[#0ABAB5]/10 text-[#0ABAB5] font-bold text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1"><TrendingUp size={10} /> +41%</div>
                                            <div className="text-gray-600 text-[8px] font-semibold leading-tight text-left">Lead Generation<br />Volume</div>
                                        </motion.div>
                                    </foreignObject>

                                    {/* Tag 2: Connecting to Automation (Bottom Left) / Moved Below */}
                                    <foreignObject x={20} y={610} width="160" height="40" className="overflow-visible pointer-events-none">
                                        <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} className="bg-white/95 backdrop-blur border border-teal-200 shadow-[0_4px_12px_rgba(10,186,181,0.15)] rounded px-2 py-1.5 flex items-center justify-center gap-2 relative z-50">
                                            <div className="bg-[#0ABAB5]/10 text-[#0ABAB5] font-bold text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1"><Clock size={10} /> 15%</div>
                                            <div className="text-gray-600 text-[8px] font-semibold leading-tight text-left">Unbillable Time<br />Recovered</div>
                                        </motion.div>
                                    </foreignObject>

                                    {/* Tag 3: Primary Pink / Linking to Core Stack (Mid Right) / Moved Deep Right */}
                                    <foreignObject x={580} y={340} width="160" height="40" className="overflow-visible pointer-events-none">
                                        <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="bg-white/95 backdrop-blur border border-pink-200 shadow-[0_4px_12px_rgba(244,114,182,0.15)] rounded px-2 py-1.5 flex items-center justify-center gap-2 relative z-50">
                                            <div className="bg-pink-50 text-pink-600 font-bold text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1"><Activity size={10} /> 98%</div>
                                            <div className="text-gray-600 text-[8px] font-semibold leading-tight text-left">Client<br />Satisfaction</div>
                                        </motion.div>
                                    </foreignObject>

                                    {/* Tag 4: Metric near Infrastructure (Bottom Right) / Moved Deep Below */}
                                    <foreignObject x={580} y={610} width="160" height="40" className="overflow-visible pointer-events-none">
                                        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.5 }} className="bg-white/95 backdrop-blur border border-slate-200 shadow-sm rounded px-2 py-1.5 flex items-center justify-center gap-2 relative z-50">
                                            <div className="bg-slate-100 text-slate-700 font-bold text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1"><Globe size={10} /> 50+</div>
                                            <div className="text-gray-600 text-[8px] font-semibold leading-tight text-left">Active<br />Projects</div>
                                        </motion.div>
                                    </foreignObject>
                                </g>
                            </svg>
                        </div>
                    </motion.div>
                </div>



            </div>
        </section>
    );
}
