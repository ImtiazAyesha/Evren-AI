"use client";

import MotionWrapper from "@/components/MotionWrapper";
import { BadgeCheck, Quote } from "lucide-react";

const testimonials = [
    {
        quote: "The IntelliBots platform transformed our approach to internal AI. We're now empowering our own teams to deploy solutions in hours, not months. It is a game-changer for organizational agility.",
        author: "Maria Flores",
        title: "Chief Digital Officer at Global Freight Logistics",
        sector: "LOGISTICS",
        avatar: "https://i.pravatar.cc/150?u=maria",
    },
    {
        quote: "Navigating healthcare compliance is our biggest challenge. Evren AI delivered a sophisticated, HIPAA-compliant telehealth solution that balanced innovation with the rigorous security our patients deserve.",
        author: "Dr. Marcus Thorne",
        title: "Chief Medical Officer at iSeedoc.com",
        sector: "HEALTHCARE",
        avatar: "https://i.pravatar.cc/150?u=marcus",
    },
    {
        quote: "The AI safety monitoring system has been invaluable. We have seen a 40% reduction in on-site incidents. Evren AI understands the realities of our operational environment better than anyone.",
        author: "Bill Schmidt",
        title: "Head of Operations at Apex Construction Group",
        sector: "CONSTRUCTION",
        avatar: "https://i.pravatar.cc/150?u=bill",
    },
    {
        quote: "In our business, speed is alpha. The real-time intelligence platform Evren AI built for us delivers insights from earnings calls in seconds. It is a fundamental part of our competitive edge.",
        author: "Olivia Reed",
        title: "Chief Investment Officer at Stone Ridge Capital",
        sector: "FINANCE",
        avatar: "https://i.pravatar.cc/150?u=olivia",
    },
    {
        quote: "We were leaking revenue through billing inefficiencies. Evren AI's platform recovered 15% of previously unbillable time in the first quarter alone. The system paid for itself almost immediately.",
        author: "Mark Goldstein",
        title: "Managing Partner at Goldstein & Associates Law",
        sector: "LEGAL",
        avatar: "https://i.pravatar.cc/150?u=mark",
    }
];

const bentoClasses = [
    "col-span-1 md:col-span-2 md:row-span-2",
    "col-span-1 md:col-span-1 md:row-span-1",
    "col-span-1 md:col-span-1 md:row-span-1",
    "col-span-1 md:col-span-1 md:row-span-1",
    "col-span-1 md:col-span-2 md:row-span-1"
];

export default function PeerReviewSection() {
    return (
        <section id="testimonials" className="relative bg-gray-50/30 py-32 px-6 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[400px] bg-[#0ABAB5]/5 rounded-full blur-[100px] pointer-events-none z-0"></div>
            <div className="mx-auto max-w-7xl relative z-10">
                <MotionWrapper className="flex flex-col items-center text-center mb-16">
                    <h2 className="font-jakarta text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl mb-6 leading-[1.1]">
                        Tested by <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#0ABAB5] to-teal-400">Industry Leaders.</span>
                    </h2>
                    <p className="max-w-2xl font-inter text-lg text-gray-600 font-medium tracking-tight">
                        Real impact from our automated systems out in the wild.
                    </p>
                </MotionWrapper>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-min">
                    {testimonials.map((testimonial, index) => (
                        <MotionWrapper
                            key={index}
                            delay={0.1 * index}
                            className={`bg-white border border-[#E2E8F0] rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col justify-between group relative ${bentoClasses[index]}`}
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div className="inline-flex items-center bg-[#0ABAB5]/10 px-3 py-1.5 rounded-md border border-[#0ABAB5]/20 shadow-sm">
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0ABAB5]">
                                        {testimonial.sector}
                                    </span>
                                </div>
                                <Quote size={28} className="text-gray-100 group-hover:text-gray-200 transition-colors" />
                            </div>

                            <p className={`font-jakarta font-medium text-gray-900 leading-tight mb-10 ${index === 0 ? 'text-3xl lg:text-[2.5rem]' : 'text-xl'}`}>
                                &quot;{testimonial.quote}&quot;
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.author}
                                    className={`rounded-full object-cover border border-[#E2E8F0] shadow-sm ${index === 0 ? 'w-14 h-14' : 'w-12 h-12'}`}
                                    loading="lazy"
                                />
                                <div className="flex flex-col tracking-tight">
                                    <div className="flex items-center gap-1.5">
                                        <span className={`font-bold text-gray-900 ${index === 0 ? 'text-base' : 'text-sm'}`}>
                                            {testimonial.author}
                                        </span>
                                        <BadgeCheck size={index === 0 ? 18 : 16} className="text-[#0ABAB5]" />
                                    </div>
                                    <span className={`text-gray-500 font-medium ${index === 0 ? 'text-sm' : 'text-xs'}`}>
                                        {testimonial.title}
                                    </span>
                                </div>
                            </div>
                        </MotionWrapper>
                    ))}
                </div>
            </div>
        </section>
    );
}
