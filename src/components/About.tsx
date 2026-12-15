"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section className="min-h-[100dvh] w-full flex flex-col justify-center py-20 sm:py-24 px-4 max-w-6xl mx-auto" id="about">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-premium rounded-3xl p-6 sm:p-10 md:p-12 lg:p-14 border border-white/10 shadow-2xl relative overflow-hidden"
            >
                {/* Subtle Neon Brights + Global Fusion Ambient Corner Glows */}
                <div
                    className="absolute -top-24 -left-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
                    style={{ background: "radial-gradient(circle, #EC4186 0%, transparent 70%)" }}
                />
                <div
                    className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
                    style={{ background: "radial-gradient(circle, #6EB8E1 0%, transparent 70%)" }}
                />

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
                    {/* Left Half: About Content */}
                    <div className="text-center md:text-left flex flex-col items-center md:items-start">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EC4186]/15 border border-[#EC4186]/40 text-[#EC4186] text-xs font-black uppercase tracking-widest mb-5 sm:mb-6">
                            About Me
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 sm:mb-5 tracking-tight leading-tight">
                            Building Scalable Backend Systems, Data Analytics &amp; AI Solutions
                        </h2>

                        <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-[#D6E6F2]/95 font-semibold max-w-xl mb-3.5">
                            Computer Science &amp; Data Science graduate from MLR Institute of Technology with
                            hands-on experience in software development, data analytics, and building practical
                            technology solutions.
                        </p>

                        <p className="text-sm sm:text-base leading-relaxed text-[#D6E6F2]/80 font-medium max-w-xl">
                            Skilled in Java, Python, SQL, Spring Boot, FastAPI, and Power BI, with a strong
                            foundation in backend development, database management, workflow automation, and AI
                            technologies to solve real-world problems at scale.
                        </p>

                        <div className="mt-6 sm:mt-7 flex flex-wrap justify-center md:justify-start gap-2.5 sm:gap-3">
                            {[
                                { label: "Backend & APIs", border: "border-[#EC4186]/40", text: "text-[#FFFFFF]" },
                                { label: "Data Analytics & Power BI", border: "border-[#EE544A]/40", text: "text-[#EE544A]" },
                                { label: "Database Management", border: "border-[#6EB8E1]/40", text: "text-[#6EB8E1]" },
                                { label: "AI & Workflow Automation", border: "border-[#C8ABE6]/40", text: "text-[#C8ABE6]" },
                            ].map((item) => (
                                <span
                                    key={item.label}
                                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/[0.05] border ${item.border} ${item.text} text-[11px] sm:text-xs font-bold uppercase tracking-wider hover:border-[#C8ABE6] hover:text-white transition-colors`}
                                >
                                    {item.label}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right Half: Profile Photo with Rolling Neon + White Shining Border */}
                    <div className="flex justify-center md:justify-end">
                        <div className="relative group cursor-pointer">
                            {/* Soft backdrop aura behind photo */}
                            <div
                                className="absolute -inset-4 rounded-[2.5rem] blur-2xl opacity-35 group-hover:opacity-55 transition-opacity duration-500 pointer-events-none"
                                style={{
                                    background: "linear-gradient(135deg, #38124A 0%, #EC4186 50%, #6EB8E1 100%)",
                                }}
                            />

                            {/* Outer perimeter container with padding for the rolling shining line */}
                            <div className="relative w-60 h-68 sm:w-72 sm:h-80 lg:w-[340px] lg:h-[380px] rounded-[2rem] p-[2.5px] overflow-hidden">
                                {/* Animated rotating white/neon shining border on hover / active */}
                                <div
                                    className="absolute inset-[-100%] animate-[spin_3.2s_linear_infinite] opacity-40 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300 pointer-events-none"
                                    style={{
                                        background:
                                            "conic-gradient(from 0deg, transparent 0 260deg, rgba(110, 184, 225, 0.45) 300deg, #ffffff 335deg, rgba(236, 65, 134, 0.65) 354deg, transparent 360deg)",
                                    }}
                                />

                                {/* Resting subtle border */}
                                <div className="absolute inset-0 rounded-[2rem] border border-white/15 group-hover:border-transparent group-active:border-transparent transition-colors duration-300 pointer-events-none" />

                                {/* Inner photo container */}
                                <div className="relative w-full h-full rounded-[calc(2rem-2px)] overflow-hidden bg-[#0A1828] shadow-2xl">
                                    <Image
                                        src="/profile.jpg"
                                        alt="Midinti Akshay Kumar"
                                        fill
                                        sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 340px"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
