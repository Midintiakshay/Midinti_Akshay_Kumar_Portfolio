"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certificates = [
    {
        title: "Career Essentials in Data Analysis",
        issuer: "Microsoft & LinkedIn",
        link: "https://www.linkedin.com/learning/certificates/ccc32f63025cb0356ced92fbfcc484191d3d622f2a1714b28611bc73feccfbd2",
        color: "#EC4186",
    },
    {
        title: "Cloud Computing Fundamentals",
        issuer: "Google Cloud Skills Boost",
        link: "https://www.cloudskillsboost.google/public_profiles/1b8ba5dc-173c-45ce-89f5-0315b7bbd49d/badges/18212858",
        color: "#6EB8E1",
    },
    {
        title: "Core Java",
        issuer: "Infosys Springboard",
        link: "https://infyspringboard.onwingspan.com/web/en/app/profile/competency/certificate",
        color: "#EE544A",
    },
    {
        title: "SQL (Basic)",
        issuer: "HackerRank",
        link: "https://www.hackerrank.com/certificates/8bba62b65f1d",
        color: "#C8ABE6",
    },
    {
        title: "Python for Data Science",
        issuer: "IBM",
        link: "https://www.credly.com/badges/6f3efa04-1bd8-4161-98b5-e5cff806145e/public_url",
        color: "#FFFFFF",
    },
];

export default function Certificates() {
    return (
        <section className="min-h-[100dvh] w-full flex flex-col justify-center py-20 sm:py-24 px-4 max-w-5xl mx-auto" id="certificates">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12 md:mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6EB8E1]/15 border border-[#6EB8E1]/35 text-[#6EB8E1] text-xs font-black uppercase tracking-widest mb-4">
                    Certifications
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Credentials &amp; Badges</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-[#6EB8E1] via-[#C8ABE6] to-[#EC4186] mx-auto rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {certificates.map((cert, index) => (
                    <motion.div
                        key={cert.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                        className="glass p-5 sm:p-7 rounded-3xl border border-[#D6E6F2]/10 hover:border-[#C8ABE6]/55 transition-all duration-300 flex flex-col justify-between shadow-xl group"
                    >
                        <div className="flex items-start gap-4 mb-6">
                            <div
                                className="p-3.5 rounded-2xl border transition-transform duration-300 group-hover:scale-105 shrink-0"
                                style={{ backgroundColor: `${cert.color}18`, borderColor: `${cert.color}45`, color: cert.color }}
                            >
                                <Award size={24} />
                            </div>
                            <div>
                                <h3 className="text-base md:text-lg font-bold text-white group-hover:text-[#C8ABE6] transition-colors leading-snug">
                                    {cert.title}
                                </h3>
                                <p className="text-xs font-extrabold uppercase tracking-wider text-[#C8ABE6]/80 mt-1">
                                    {cert.issuer}
                                </p>
                            </div>
                        </div>

                        <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#38124A]/50 border border-[#C8ABE6]/30 hover:bg-[#C8ABE6] hover:border-[#C8ABE6] hover:text-[#0A1828] text-[#D6E6F2] font-extrabold text-xs uppercase tracking-wider transition-all duration-200"
                        >
                            <span>Verify Credential</span>
                            <ExternalLink size={14} />
                        </a>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
