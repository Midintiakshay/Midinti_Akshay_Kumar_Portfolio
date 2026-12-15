"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { useLenis } from "lenis/react";

export default function Hero() {
    const lenis = useLenis();

    const scrollToSection = (id: string) => {
        const targetEl = document.getElementById(id);
        if (!targetEl) return;

        if (lenis) {
            lenis.scrollTo(targetEl, { offset: 0, duration: 1.25 });
        } else {
            const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
            window.scrollTo({
                top: targetPosition,
                behavior: "smooth",
            });
        }
    };

    return (
        <section className="relative min-h-[100dvh] flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-24 pb-20 overflow-hidden" id="home">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-10 max-w-4xl mx-auto w-full"
            >
                <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#38124A]/65 border border-[#C8ABE6]/35 text-[#D6E6F2] text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-5 sm:mb-6 shadow-sm shadow-[#EC4186]/20">
                    <Sparkles size={13} className="text-[#6EB8E1] shrink-0" />
                    <span>Available for High-Impact Roles</span>
                </div>

                <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.08] mb-4 text-gradient">
                    MIDINTI AKSHAY KUMAR
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-gradient-cyan max-w-2xl mx-auto mb-5 sm:mb-6">
                    Computer Science &amp; Data Science Engineer
                </p>

                <div className="flex flex-col items-center gap-6">
                    <p className="text-[#D6E6F2]/80 max-w-lg leading-relaxed font-medium text-sm sm:text-base md:text-lg px-2">
                        I build data-driven systems, real-time dashboards, <br className="hidden sm:inline" />
                        and immersive web experiences.
                    </p>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none"
                    >
                        <button
                            onClick={() => scrollToSection("projects")}
                            className="w-full sm:w-auto bg-white hover:bg-[#C8ABE6] text-[#0A1828] font-black text-xs uppercase tracking-widest px-8 py-4 rounded-full shadow-lg shadow-white/15 hover:shadow-[#C8ABE6]/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                        >
                            <span>Explore My Work</span>
                            <ArrowDown size={15} className="text-[#38124A]" />
                        </button>

                        <a
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection("contact");
                            }}
                            className="w-full sm:w-auto bg-[#38124A]/60 hover:bg-[#38124A]/90 text-white border border-[#C8ABE6]/35 hover:border-[#C8ABE6] font-black text-xs uppercase tracking-widest px-7 py-4 rounded-full shadow-sm transition-all duration-200 cursor-pointer text-center"
                        >
                            Get In Touch
                        </a>
                    </motion.div>
                </div>
            </motion.div>

            <motion.button
                type="button"
                aria-label="Scroll to explore projects"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 1 }}
                className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-1 text-[#D6E6F2]/80 hover:text-[#C8ABE6] transition-colors"
                onClick={() => scrollToSection("about")}
            >
                <div className="w-[1.5px] h-8 sm:h-10 bg-gradient-to-b from-[#EC4186] via-[#C8ABE6] to-transparent animate-bounce" />
            </motion.button>
        </section>
    );
}
