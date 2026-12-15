"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const education = [
    {
        degree: "B.Tech in Computer Science and Data Science",
        institution: "MLR Institute of Technology",
        period: "2023 – 2026",
        description: "Focusing on data-driven systems, machine learning, and advanced web technologies. Maintaining a strong academic record and participating in various technical workshops.",
        coursework: ["Machine Learning", "Data Structures", "Big Data Analytics", "Web Technologies", "Database Management Systems"],
    },
    {
        degree: "Diploma in Mechanical Engineering",
        institution: "Sri Sangameshwara Govt Polytechnic College",
        period: "2020 – 2023",
        description: "Explored core engineering principles, mechanics, and design methodologies. Developed a strong foundation in technical problem-solving.",
        coursework: ["Engineering Mechanics", "Thermodynamics", "Manufacturing Processes", "CAD/CAM"],
    },
    {
        degree: "Secondary School Certificate (SSC)",
        institution: "Zilla Parishad High School",
        period: "2020",
        description: "Completed primary education with a focus on science and mathematics.",
        coursework: [],
    },
];

export default function Education() {
    return (
        <section className="min-h-[100dvh] w-full flex flex-col justify-center py-20 sm:py-24 px-4 max-w-5xl mx-auto" id="education">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12 md:mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6EB8E1]/15 border border-[#6EB8E1]/35 text-[#6EB8E1] text-xs font-black uppercase tracking-widest mb-4">
                    Academic Background
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Educational Journey</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-[#6EB8E1] via-[#C8ABE6] to-[#EC4186] mx-auto rounded-full" />
            </motion.div>

            <div className="space-y-6 sm:space-y-8">
                {education.map((item, index) => (
                    <motion.div
                        key={item.degree}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
                        className="glass p-5 sm:p-8 rounded-3xl relative overflow-hidden group border border-[#D6E6F2]/10 hover:border-[#C8ABE6]/55 hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 sm:mb-6">
                            <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                                <div className="p-2.5 sm:p-3 bg-[#38124A]/50 rounded-2xl text-[#6EB8E1] border border-[#C8ABE6]/25 group-hover:scale-105 transition-transform duration-300 shrink-0">
                                    <GraduationCap size={22} className="sm:w-6 sm:h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#C8ABE6] transition-colors leading-snug">
                                        {item.degree}
                                    </h3>
                                    <p className="text-[#C8ABE6] text-[11px] sm:text-xs font-black uppercase tracking-widest mt-1">
                                        {item.institution}
                                    </p>
                                </div>
                            </div>
                            <div className="self-start md:self-auto flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D6E6F2] bg-white/[0.05] px-4 py-2 rounded-full border border-[#6EB8E1]/35 shrink-0">
                                <Calendar size={14} className="text-[#6EB8E1]" />
                                <span>{item.period}</span>
                            </div>
                        </div>

                        <p className="text-[#D6E6F2]/75 text-sm sm:text-base leading-relaxed font-medium mb-5 sm:mb-6">
                            {item.description}
                        </p>

                        {item.coursework.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                                {item.coursework.map((course) => (
                                    <span key={course} className="text-[11px] sm:text-xs font-semibold px-3 py-1 bg-[#38124A]/45 border border-[#C8ABE6]/25 rounded-lg text-[#D6E6F2]/90 hover:bg-[#38124A]/75 hover:text-white hover:border-[#C8ABE6]/75 transition-colors">
                                        {course}
                                    </span>
                                ))}
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
