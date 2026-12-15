"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
    Database,
    Webhook,
    ArrowLeftRight,
    LineChart,
    BrainCircuit,
    Sparkles,
} from "lucide-react";

type SkillItem = {
    name: string;
    category: string;
    icon?: string;
    lucide?: "database" | "webhook" | "websocket" | "linechart" | "brain";
    color: string;
    ring: 1 | 2 | 3;
};

const allSkills: SkillItem[] = [
    // Ring 1 — Inner Circle (8 skills)
    { name: "Java", category: "Programming Languages", icon: "openjdk", color: "#EE544A", ring: 1 },
    { name: "Python", category: "Programming Languages", icon: "python", color: "#6EB8E1", ring: 1 },
    { name: "SQL", category: "Programming Languages", lucide: "database", color: "#FFFFFF", ring: 1 },
    { name: "JavaScript", category: "Programming Languages", icon: "javascript", color: "#C8ABE6", ring: 1 },
    { name: "TypeScript", category: "Programming Languages", icon: "typescript", color: "#D6E6F2", ring: 1 },
    { name: "Spring Boot", category: "Backend Development", icon: "springboot", color: "#EC4186", ring: 1 },
    { name: "FastAPI", category: "Backend Development", icon: "fastapi", color: "#6EB8E1", ring: 1 },
    { name: "REST APIs", category: "Backend Development", lucide: "webhook", color: "#EE544A", ring: 1 },

    // Ring 2 — Middle Circle (13 skills)
    { name: "WebSockets", category: "Backend Development", lucide: "websocket", color: "#C8ABE6", ring: 2 },
    { name: "React.js", category: "Frontend Development", icon: "react", color: "#6EB8E1", ring: 2 },
    { name: "Next.js", category: "Frontend Development", icon: "nextdotjs", color: "#FFFFFF", ring: 2 },
    { name: "Three.js", category: "Frontend Development", icon: "threedotjs", color: "#D6E6F2", ring: 2 },
    { name: "HTML", category: "Frontend Development", icon: "html5", color: "#EE544A", ring: 2 },
    { name: "CSS", category: "Frontend Development", icon: "css", color: "#C8ABE6", ring: 2 },
    { name: "Streamlit", category: "Frontend Development", icon: "streamlit", color: "#EC4186", ring: 2 },
    { name: "PostgreSQL", category: "Database Management", icon: "postgresql", color: "#6EB8E1", ring: 2 },
    { name: "MySQL", category: "Database Management", icon: "mysql", color: "#D6E6F2", ring: 2 },
    { name: "Power BI", category: "Data Analytics & Visualization", icon: "powerbi", color: "#FFFFFF", ring: 2 },
    { name: "Tableau", category: "Data Analytics & Visualization", icon: "tableau", color: "#EE544A", ring: 2 },
    { name: "Excel", category: "Data Analytics & Visualization", icon: "microsoftexcel", color: "#6EB8E1", ring: 2 },
    { name: "Pandas", category: "Data Analytics & Visualization", icon: "pandas", color: "#C8ABE6", ring: 2 },

    // Ring 3 — Outer Circle (16 skills)
    { name: "NumPy", category: "Data Analytics & Visualization", icon: "numpy", color: "#D6E6F2", ring: 3 },
    { name: "Matplotlib", category: "Data Analytics & Visualization", lucide: "linechart", color: "#EC4186", ring: 3 },
    { name: "OpenCV", category: "AI & Computer Vision", icon: "opencv", color: "#6EB8E1", ring: 3 },
    { name: "MediaPipe", category: "AI & Computer Vision", icon: "mediapipe", color: "#C8ABE6", ring: 3 },
    { name: "TensorFlow", category: "AI & Computer Vision", icon: "tensorflow", color: "#EE544A", ring: 3 },
    { name: "Scikit-learn", category: "AI & Computer Vision", icon: "scikitlearn", color: "#6EB8E1", ring: 3 },
    { name: "Keras", category: "AI & Computer Vision", icon: "keras", color: "#EC4186", ring: 3 },
    { name: "Machine Learning", category: "AI & Computer Vision", lucide: "brain", color: "#FFFFFF", ring: 3 },
    { name: "Git", category: "Tools & Platforms", icon: "git", color: "#EE544A", ring: 3 },
    { name: "GitHub", category: "Tools & Platforms", icon: "github", color: "#FFFFFF", ring: 3 },
    { name: "Maven", category: "Tools & Platforms", icon: "apachemaven", color: "#EC4186", ring: 3 },
    { name: "Postman", category: "Tools & Platforms", icon: "postman", color: "#EE544A", ring: 3 },
    { name: "VS Code", category: "Tools & Platforms", icon: "visualstudiocode", color: "#6EB8E1", ring: 3 },
    { name: "Jupyter Notebook", category: "Tools & Platforms", icon: "jupyter", color: "#EE544A", ring: 3 },
    { name: "Anaconda", category: "Tools & Platforms", icon: "anaconda", color: "#C8ABE6", ring: 3 },
    { name: "Eclipse", category: "Tools & Platforms", icon: "eclipseide", color: "#D6E6F2", ring: 3 },
];

const categories = [
    "All",
    "Programming Languages",
    "Backend Development",
    "Frontend Development",
    "Database Management",
    "Data Analytics & Visualization",
    "AI & Computer Vision",
    "Tools & Platforms",
];

function renderLucideFallback(type: SkillItem["lucide"], color: string) {
    const props = {
        style: { color },
        className: "w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 transition-transform duration-300",
    };
    switch (type) {
        case "database":
            return <Database {...props} />;
        case "webhook":
            return <Webhook {...props} />;
        case "websocket":
            return <ArrowLeftRight {...props} />;
        case "linechart":
            return <LineChart {...props} />;
        case "brain":
            return <BrainCircuit {...props} />;
        default:
            return null;
    }
}

export default function Skills() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

    const ringGroups: { ring: 1 | 2 | 3; items: SkillItem[] }[] = [
        { ring: 1, items: allSkills.filter((s) => s.ring === 1) },
        { ring: 2, items: allSkills.filter((s) => s.ring === 2) },
        { ring: 3, items: allSkills.filter((s) => s.ring === 3) },
    ];

    const highlightedSkills =
        activeCategory === "All"
            ? allSkills
            : allSkills.filter((s) => s.category === activeCategory);

    return (
        <section className="min-h-[100dvh] w-full flex flex-col justify-center py-20 sm:py-24 px-4 max-w-6xl mx-auto" id="skills">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-10 md:mb-12"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C8ABE6]/15 border border-[#C8ABE6]/35 text-[#C8ABE6] text-xs font-black uppercase tracking-widest mb-4">
                    Capabilities
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                    Technical Arsenal
                </h2>
                <p className="text-[#D6E6F2]/80 max-w-2xl mx-auto text-sm sm:text-base mb-5">
                    Hover or tap any orbiting technology inside the wheel to inspect it, or filter by discipline below.
                </p>
                <div className="w-16 h-1 bg-gradient-to-r from-[#EC4186] via-[#C8ABE6] to-[#6EB8E1] mx-auto rounded-full" />
            </motion.div>

            {/* Interactive Category Spotlight Pills */}
            <div className="flex flex-wrap justify-center gap-2 mb-10 md:mb-12 max-w-4xl mx-auto">
                {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            onClick={() => {
                                setActiveCategory(category);
                                setSelectedSkill(null);
                            }}
                            className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                                isActive
                                    ? "bg-[#C8ABE6] text-[#0A1828] border-[#C8ABE6] shadow-md shadow-[#C8ABE6]/30"
                                    : "bg-[#38124A]/45 text-[#D6E6F2]/85 border-[#C8ABE6]/25 hover:border-[#C8ABE6]/75 hover:text-white"
                            }`}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* ONE BIG ROTATING CIRCLE CONTAINING ALL 37 SKILLS */}
            <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="flex flex-col items-center"
            >
                <div className="skills-wheel relative w-[334px] h-[334px] sm:w-[530px] sm:h-[530px] lg:w-[680px] lg:h-[680px] rounded-full flex items-center justify-center select-none">
                    {/* Big Outer Circle Ambient Glass Disc */}
                    <div
                        className="absolute inset-0 rounded-full border border-[#C8ABE6]/25 shadow-[0_0_80px_rgba(56,18,74,0.45)]"
                        style={{
                            background:
                                "radial-gradient(circle, rgba(56,18,74,0.34) 0%, rgba(10,24,40,0.88) 62%, rgba(4,9,17,0.95) 100%)",
                        }}
                    />

                    {/* Subtle Rotating Outer Gradient Halo */}
                    <div
                        className="orbit-ring absolute inset-0 rounded-full opacity-45 pointer-events-none"
                        style={{
                            background:
                                "conic-gradient(from 0deg, rgba(236,65,134,0.22), transparent 28%, rgba(110,184,225,0.25) 55%, transparent 78%, rgba(200,171,230,0.22) 95%, rgba(236,65,134,0.22))",
                            maskImage: "radial-gradient(circle, transparent 67%, black 69%, black 100%)",
                            WebkitMaskImage: "radial-gradient(circle, transparent 67%, black 69%, black 100%)",
                        }}
                    />

                    {/* Concentric Orbital Track Rings */}
                    <div
                        className="absolute rounded-full border border-dashed border-[#EC4186]/30 pointer-events-none"
                        style={{ width: "calc(var(--ring-1) * 2)", height: "calc(var(--ring-1) * 2)" }}
                    />
                    <div
                        className="absolute rounded-full border border-dashed border-[#C8ABE6]/25 pointer-events-none"
                        style={{ width: "calc(var(--ring-2) * 2)", height: "calc(var(--ring-2) * 2)" }}
                    />
                    <div
                        className="absolute rounded-full border border-[#6EB8E1]/25 pointer-events-none"
                        style={{ width: "calc(var(--ring-3) * 2)", height: "calc(var(--ring-3) * 2)" }}
                    />

                    {/* Center Core Readout Orb */}
                    <div className="relative z-20 w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full bg-[#06101c]/95 border border-[#C8ABE6]/35 shadow-[0_0_35px_rgba(110,184,225,0.25)] flex flex-col items-center justify-center p-2.5 text-center backdrop-blur-md">
                        {selectedSkill ? (
                            <>
                                <span
                                    className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest truncate max-w-full"
                                    style={{ color: selectedSkill.color }}
                                >
                                    {selectedSkill.category.split(" ")[0]}
                                </span>
                                <span className="text-xs sm:text-sm lg:text-base font-black text-white leading-tight mt-0.5 line-clamp-2">
                                    {selectedSkill.name}
                                </span>
                                <span className="mt-1 w-6 h-0.5 rounded-full" style={{ backgroundColor: selectedSkill.color }} />
                            </>
                        ) : (
                            <>
                                <Sparkles size={16} className="text-[#6EB8E1] mb-1 hidden sm:block" />
                                <span className="text-base sm:text-xl lg:text-2xl font-black text-white leading-none">
                                    {highlightedSkills.length}
                                </span>
                                <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-[#C8ABE6] mt-1 leading-tight">
                                    {activeCategory === "All" ? "Core Skills" : "Matched"}
                                </span>
                            </>
                        )}
                    </div>

                    {/* All Skills Orbiting Together Inside One Big Rotating Circle */}
                    {ringGroups.map(({ ring, items }) => (
                        <div key={ring} className="orbit-ring absolute inset-0 pointer-events-none">
                            {items.map((skill, idx) => {
                                const angle = (2 * Math.PI * idx) / items.length - Math.PI / 2;
                                const cos = Math.cos(angle);
                                const sin = Math.sin(angle);
                                const isMatch = activeCategory === "All" || skill.category === activeCategory;
                                const isSelected = selectedSkill?.name === skill.name;

                                return (
                                    <div
                                        key={skill.name}
                                        className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto hover:z-40"
                                        style={{
                                            left: `calc(50% + ${cos.toFixed(4)} * var(--ring-${ring}))`,
                                            top: `calc(50% + ${sin.toFixed(4)} * var(--ring-${ring}))`,
                                        }}
                                    >
                                        <button
                                            type="button"
                                            onMouseEnter={() => setSelectedSkill(skill)}
                                            onClick={() => setSelectedSkill(skill)}
                                            onFocus={() => setSelectedSkill(skill)}
                                            aria-label={`${skill.name} (${skill.category})`}
                                            title={`${skill.name} — ${skill.category}`}
                                            style={{ "--glow-color": skill.color } as React.CSSProperties}
                                            className={`orbit-item group relative w-8 h-8 sm:w-11 sm:h-11 lg:w-[52px] lg:h-[52px] rounded-xl lg:rounded-2xl flex items-center justify-center transition-colors duration-300 cursor-pointer border backdrop-blur-md ${
                                                isSelected
                                                    ? "bg-[#38124A]/90 border-[#C8ABE6] shadow-lg z-30"
                                                    : isMatch
                                                    ? "bg-[#0A1828]/90 border-[#D6E6F2]/25 hover:border-[#C8ABE6] hover:bg-[#38124A]/85 logo-hover-glow"
                                                    : "bg-[#0A1828]/50 border-white/10 opacity-25"
                                            }`}
                                        >
                                            {skill.icon ? (
                                                <div
                                                    className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 transition-transform duration-300 group-hover:scale-110"
                                                    style={{
                                                        backgroundColor: skill.color,
                                                        WebkitMaskImage: `url(https://cdn.jsdelivr.net/npm/simple-icons/icons/${skill.icon}.svg)`,
                                                        maskImage: `url(https://cdn.jsdelivr.net/npm/simple-icons/icons/${skill.icon}.svg)`,
                                                        WebkitMaskRepeat: "no-repeat",
                                                        maskRepeat: "no-repeat",
                                                        WebkitMaskPosition: "center",
                                                        maskPosition: "center",
                                                        WebkitMaskSize: "contain",
                                                        maskSize: "contain",
                                                    }}
                                                />
                                            ) : (
                                                renderLucideFallback(skill.lucide, skill.color)
                                            )}

                                            {/* Floating Label Tooltip on Hover */}
                                            <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md bg-[#040911]/95 border border-[#C8ABE6]/50 text-[10px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md z-40">
                                                {skill.name}
                                            </span>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* Compact Live Active Skill Readout / Highlighted Tags */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-4xl">
                    {highlightedSkills.map((skill) => {
                        const isSelected = selectedSkill?.name === skill.name;
                        return (
                            <button
                                key={skill.name}
                                type="button"
                                onMouseEnter={() => setSelectedSkill(skill)}
                                onClick={() => setSelectedSkill(skill)}
                                className={`px-3 py-1 rounded-lg text-[11px] font-bold tracking-wide transition-all cursor-pointer border ${
                                    isSelected
                                        ? "bg-[#C8ABE6]/25 border-[#C8ABE6] text-white"
                                        : "bg-[#38124A]/35 border-[#C8ABE6]/20 text-[#D6E6F2]/85 hover:border-[#C8ABE6]/75 hover:text-white"
                                }`}
                            >
                                {skill.name}
                            </button>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
}
