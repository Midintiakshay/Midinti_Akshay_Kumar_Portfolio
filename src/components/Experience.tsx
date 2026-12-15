"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2, Layers } from "lucide-react";

const experiences = [
    {
        company: "VaultofCodes",
        role: "Java Programming Intern",
        domain: "Backend & Core Java Engineering",
        period: "Aug – Sep 2025",
        location: "Remote",
        description:
            "Engineered modular console-based Java applications, data utilities, and full-stack workflow modules with strict adherence to Object-Oriented Programming principles, runtime fault tolerance, and clean software architecture.",
        metrics: [
            { label: "Core Focus", value: "OOP & Modular Design" },
            { label: "Reliability", value: "Defensive Exception Handling" },
            { label: "Deliverables", value: "Java Mini-Projects & Task Manager" },
        ],
        tasks: [
            "Implemented structured console-based Java applications and mini-projects utilizing Core Java primitives, control flows, and modular class hierarchies.",
            "Applied Object-Oriented Programming pillars—inheritance, polymorphism, abstraction, and encapsulation—to build extensible and reusable software components.",
            "Utilized Java Collections Framework (ArrayList, HashMap, HashSet) alongside File I/O streams to persist and retrieve operational records reliably.",
            "Integrated comprehensive try-catch-finally validation and custom exception handling to safeguard execution flow against invalid inputs and runtime failures.",
            "Contributed to collaborative debugging, peer problem-solving, and full-stack Task Manager CRUD design, adopting clean coding standards and Git-based workflows.",
        ],
        stack: ["Java", "Core Java & OOP", "Collections Framework", "File I/O", "Exception Handling", "Eclipse", "Git"],
        color: "#EC4186", // French Rose
    },
    {
        company: "Future Interns",
        role: "Data Science & Analytics Intern",
        domain: "Data Engineering & Business Intelligence",
        period: "Jul – Aug 2025",
        location: "Remote",
        description:
            "Spearheaded end-to-end data wrangling, exploratory statistical analysis, predictive demand forecasting, and interactive KPI dashboarding across large commercial and supply-chain datasets to accelerate executive decision-making.",
        metrics: [
            { label: "Dataset Scale", value: "10,000+ Records Cleansed" },
            { label: "BI Output", value: "4+ Executive KPI Dashboards" },
            { label: "Modeling", value: "EDA, Forecasting & Clustering" },
        ],
        tasks: [
            "Cleaned, normalized, and transformed structured datasets exceeding 10,000+ records in Python and Power BI, resolving duplicates, missing entries, and schema anomalies.",
            "Architected 4+ interactive Power BI KPI dashboards featuring custom DAX measures, multi-page drill-downs, and automated reporting layouts for stakeholder visibility.",
            "Conducted thorough Exploratory Data Analysis (EDA) with Pandas, NumPy, and Matplotlib to uncover seasonal sales velocity, SKU return drivers, and regional revenue patterns.",
            "Built predictive sales forecasting workflows leveraging Prophet time-series modeling and Streamlit visualizations to support marketing allocation and seasonal planning.",
            "Executed SQL-backed data staging alongside unsupervised customer clustering to surface high-retention cohorts and behavioral trends.",
        ],
        stack: ["Python", "Power BI", "DAX", "Pandas", "NumPy", "Matplotlib", "SQL", "Prophet", "Streamlit", "Excel"],
        color: "#6EB8E1", // Viking
    },
];

export default function Experience() {
    return (
        <section className="min-h-[100dvh] w-full flex flex-col justify-center py-20 sm:py-24 px-4 max-w-5xl mx-auto" id="experience">
            <div className="space-y-12 md:space-y-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C8ABE6]/15 border border-[#C8ABE6]/35 text-[#C8ABE6] text-xs font-black uppercase tracking-widest mb-4">
                        Career Path
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                        Professional Trajectory
                    </h2>
                    <p className="text-[#D6E6F2]/75 max-w-2xl mx-auto text-sm sm:text-base mb-5">
                        Hands-on industry experience across backend software development, workflow automation, large-scale data wrangling, and business intelligence.
                    </p>
                    <div className="w-16 h-1 bg-gradient-to-r from-[#EC4186] via-[#C8ABE6] to-[#6EB8E1] mx-auto rounded-full" />
                </motion.div>

                <div className="relative pl-8 sm:pl-12 md:pl-16 space-y-10 md:space-y-12 before:absolute before:left-3.5 sm:before:left-5 md:before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-[#EC4186]/70 before:via-[#C8ABE6]/40 before:to-transparent">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={exp.company}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                            className="relative group"
                        >
                            {/* Timeline Node aligned cleanly on all screen sizes */}
                            <div
                                className="absolute -left-8 sm:-left-12 md:-left-16 top-6 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 bg-[#0A1828] z-10 shadow-lg group-hover:scale-110 transition-transform duration-300"
                                style={{
                                    borderColor: exp.color,
                                    color: exp.color,
                                    boxShadow: `0 0 18px ${exp.color}40`,
                                }}
                            >
                                <Briefcase size={16} className="sm:w-[18px] sm:h-[18px]" />
                            </div>

                            {/* Full-Width Rich Experience Card */}
                            <div className="glass-premium p-5 sm:p-8 md:p-10 rounded-3xl border border-[#D6E6F2]/10 hover:border-[#C8ABE6]/55 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                                {/* Top subtle highlight accent */}
                                <div
                                    className="absolute top-0 left-0 right-0 h-1 opacity-85"
                                    style={{ backgroundColor: exp.color }}
                                />

                                {/* Card Header */}
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                                    <div>
                                        <span
                                            className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-[#38124A]/45 border border-[#C8ABE6]/25 mb-3"
                                            style={{ color: exp.color }}
                                        >
                                            <Layers size={12} />
                                            <span>{exp.domain}</span>
                                        </span>
                                        <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">
                                            {exp.role}
                                        </h3>
                                        <p className="text-sm sm:text-base font-bold text-[#C8ABE6] mt-1">
                                            {exp.company}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
                                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#D6E6F2] bg-white/[0.05] px-3.5 py-1.5 rounded-full border border-[#6EB8E1]/35">
                                            <Calendar size={13} className="text-[#6EB8E1]" />
                                            <span>{exp.period}</span>
                                        </div>
                                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#D6E6F2]/85 bg-white/[0.05] px-3.5 py-1.5 rounded-full border border-white/15">
                                            <MapPin size={13} className="text-[#EC4186]" />
                                            <span>{exp.location}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Detailed Overview */}
                                <p className="text-[#D6E6F2]/85 text-sm sm:text-base leading-relaxed font-medium mb-6">
                                    {exp.description}
                                </p>

                                {/* Key Outcomes Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
                                    {exp.metrics.map((metric) => (
                                        <div
                                            key={metric.label}
                                            className="p-3.5 rounded-2xl bg-[#38124A]/30 border border-[#C8ABE6]/15"
                                        >
                                            <p className="text-[10px] font-black uppercase tracking-widest text-[#6EB8E1] mb-1">
                                                {metric.label}
                                            </p>
                                            <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                                                {metric.value}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {/* Elaborated Contributions */}
                                <div className="pt-5 border-t border-white/10 mb-6">
                                    <h4 className="text-[11px] font-black uppercase tracking-widest text-[#D6E6F2]/60 mb-4">
                                        Key Contributions &amp; Engineering Execution
                                    </h4>
                                    <ul className="space-y-3">
                                        {exp.tasks.map((task, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm font-medium text-[#D6E6F2]/85 leading-relaxed">
                                                <CheckCircle2
                                                    size={16}
                                                    className="shrink-0 mt-0.5"
                                                    style={{ color: exp.color }}
                                                />
                                                <span>{task}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Applied Stack Pills */}
                                <div className="pt-4 border-t border-white/10">
                                    <div className="flex flex-wrap gap-2">
                                        {exp.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-lg bg-[#38124A]/35 border border-[#C8ABE6]/20 text-[#D6E6F2]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
