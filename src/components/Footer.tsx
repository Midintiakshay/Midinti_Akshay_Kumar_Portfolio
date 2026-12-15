"use client";

import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-10 sm:py-12 px-4 border-t border-[#C8ABE6]/18 bg-[#0A1828]">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-center">
                <p className="text-[#D6E6F2]/65 text-xs sm:text-sm font-semibold">
                    © {new Date().getFullYear()} Midinti Akshay Kumar. All rights reserved.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs font-extrabold uppercase tracking-wider text-[#D6E6F2]/80">
                    <a
                        href="https://github.com/Midintiakshay"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 hover:text-[#C8ABE6] transition-colors group"
                    >
                        <Github size={16} className="text-[#C8ABE6] group-hover:text-white transition-colors" />
                        <span>GitHub</span>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/midinti-akshay-kumar-1363502bb/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 hover:text-[#C8ABE6] transition-colors group"
                    >
                        <Linkedin size={16} className="text-[#6EB8E1] group-hover:text-white transition-colors" />
                        <span>LinkedIn</span>
                    </a>
                    <a
                        href="mailto:akshaykumarmidinti@gmail.com"
                        className="flex items-center gap-2 hover:text-[#C8ABE6] transition-colors group"
                    >
                        <Mail size={16} className="text-[#EC4186] group-hover:text-white transition-colors" />
                        <span>Email</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}
