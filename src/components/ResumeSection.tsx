"use client";

import { motion } from "framer-motion";
import { FileText, Download, Eye } from "lucide-react";

export default function ResumeSection() {
    const resumeUrl = "/Midinti_Akshay_Kumar_resume.pdf";

    return (
        <section className="min-h-[100dvh] w-full flex flex-col justify-center py-20 sm:py-24 px-4 max-w-5xl mx-auto text-center" id="resume">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-premium rounded-3xl p-6 sm:p-10 md:p-14 border border-[#C8ABE6]/20 shadow-2xl"
            >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#38124A]/60 text-[#6EB8E1] flex items-center justify-center mx-auto mb-5 sm:mb-6 border border-[#C8ABE6]/35 shadow-md">
                    <FileText size={30} className="sm:w-8 sm:h-8" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">Full Curriculum Vitae</h2>
                <p className="text-[#D6E6F2]/75 mb-7 sm:mb-8 max-w-md mx-auto font-medium leading-relaxed text-sm sm:text-base">
                    For a comprehensive look at my background, coursework, and technical trajectory,
                    you can view or download my latest resume below.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-white text-[#0A1828] px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#C8ABE6] shadow-lg shadow-white/15 hover:shadow-[#C8ABE6]/35 transition-all w-full sm:w-auto"
                    >
                        <Eye size={17} className="text-[#38124A]" /> 
                        <span>View Resume</span>
                    </a>

                    <a
                        href={resumeUrl}
                        download
                        className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white bg-[#38124A]/60 border border-[#C8ABE6]/35 font-black text-xs uppercase tracking-widest hover:bg-[#38124A]/90 shadow-sm hover:border-[#C8ABE6]/80 transition-all w-full sm:w-auto"
                    >
                        <Download size={17} className="text-[#6EB8E1]" /> 
                        <span>Download PDF</span>
                    </a>
                </div>
            </motion.div>
        </section>
    );
}
