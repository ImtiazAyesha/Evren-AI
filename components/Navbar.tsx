"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Handle scroll to add background and shadow
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const NAV_LINKS = [
        { label: "How It Works", href: "#how-it-works" },
        { label: "Services", href: "#services" },
        { label: "Roadmap", href: "#roadmap" },
        { label: "Results", href: "#results" },
    ];

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-white/80 backdrop-blur-md py-4 border-b border-gray-200 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]"
                    : "bg-transparent py-6 border-b border-transparent"
                    }`}
            >
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
                    <div className="flex items-center gap-6">
                        {/* ── Brand Logo ── */}
                        <a href="#" className="flex items-center gap-2 relative z-50 group">
                            <span className="font-sans text-xl font-extrabold tracking-tight text-gray-900 transition-opacity group-hover:opacity-80">
                                Evren<span className="text-[#0ABAB5]">AI</span>
                            </span>
                        </a>
                    </div>

                    {/* ── Desktop Navigation ── */}
                    <nav className="hidden md:flex items-center gap-8">
                        <div className="flex gap-8">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="font-sans text-sm font-medium text-gray-500 transition-all hover:text-gray-900"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <a
                            href="#contact"
                            className="inline-flex h-10 items-center justify-center rounded-lg bg-gray-900 px-6 font-sans text-sm font-semibold text-white transition-all hover:bg-gray-800"
                        >
                            Book a Call
                        </a>
                    </nav>

                    {/* ── Mobile Menu Toggle ── */}
                    <button
                        className="md:hidden relative z-50 p-2 text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-100 rounded-lg"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </header>

            {/* ── Mobile Menu Drawer ── */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-white/95 backdrop-blur-md px-6"
                    >
                        <nav className="flex flex-col items-center gap-8 relative z-10 w-full">
                            {NAV_LINKS.map((link, idx) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * idx, ease: "easeOut" }}
                                    className="font-sans text-3xl font-bold tracking-tight text-gray-900 transition-colors hover:text-[#0ABAB5]"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.a
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, ease: "easeOut" }}
                                href="#contact"
                                onClick={() => setMobileMenuOpen(false)}
                                className="mt-8 w-full max-w-xs inline-flex h-14 items-center justify-center rounded-lg bg-gray-900 px-8 font-sans text-base font-semibold text-white transition-all hover:bg-gray-800"
                            >
                                Book a Strategy Call
                            </motion.a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
