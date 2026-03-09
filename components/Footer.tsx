import { Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-black bg-white py-12 px-6">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

                {/* Brand */}
                <div className="flex items-center gap-3 opacity-80 transition-opacity hover:opacity-100 cursor-pointer">
                    <span className="font-jakarta text-lg font-bold tracking-tight text-black">
                        Evren<span className="text-[#0ABAB5]">AI</span>
                    </span>
                </div>

                {/* Links */}
                <div className="flex flex-wrap items-center justify-center gap-6 font-inter text-sm font-bold text-black/70">
                    <a href="#" className="transition-colors hover:text-[#0ABAB5]">
                        Privacy Policy
                    </a>
                    <a href="#" className="transition-colors hover:text-[#0ABAB5]">
                        Terms of Service
                    </a>
                    <a
                        href="mailto:contact@evren.ai"
                        className="flex items-center gap-2 transition-colors hover:text-[#0ABAB5]"
                    >
                        <Mail size={14} />
                        Partner Inquiries
                    </a>
                </div>

                {/* Copyright */}
                <p className="font-inter text-xs font-bold text-black/50 text-center md:text-right">
                    &copy; {new Date().getFullYear()} Evren AI. Engineered for Leverage.
                </p>

            </div>
        </footer>
    );
}
