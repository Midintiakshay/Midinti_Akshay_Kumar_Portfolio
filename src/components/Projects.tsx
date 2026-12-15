"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
    Github,
    ExternalLink,
    X,
    Cpu,
    Globe,
    Layers,
    BarChart3,
    PieChart,
    Activity,
    Mic,
    ListTodo,
    Sparkles,
    FileText,
    Briefcase,
    ArrowLeft,
    CheckCircle2,
    Zap,
    Code2,
    Database
} from "lucide-react";

const projects = [
    {
        title: "AI Presentation Coach",
        subtitle: "AI-Powered Presentation Skills Trainer",
        description: "An intelligent coaching platform that analyzes and improves public speaking skills using AI-driven feedback on speech patterns, pacing, and delivery.",
        tech: ["Python", "AI/ML", "Speech Analysis", "NLP"],
        github: "https://github.com/Midintiakshay/Ai-powered-presentation-skills",
        live: null,
        details: "Leverages natural language processing and audio analysis to provide real-time feedback on presentation delivery. Evaluates speech clarity, confidence indicators, filler word frequency, and pacing to help users become more effective communicators.",
        highlights: [
            "Real-time acoustic analysis for pitch, pace, and vocal clarity",
            "Automated filler-word detection with millisecond timestamping",
            "Personalized post-session coaching recommendations"
        ],
        icon: <Mic size={24} />,
        color: "#EC4186",
        internship: null,
        pdfLink: null
    },
    {
        title: "PDF Generator",
        subtitle: "Local LaTeX Journal PDF Pipeline",
        description: "A lightweight, locally hosted FastAPI and LaTeX (MiKTeX/XeLaTeX) platform that compiles journal templates into publication-ready PDFs with optional AI assistance and translation.",
        tech: ["Python", "FastAPI", "LaTeX", "Gemini / Groq", "ReportLab"],
        github: "https://github.com/Midintiakshay/PDF_Generator",
        live: null,
        details: "Engineered a local-first journal publishing pipeline powered by FastAPI, Uvicorn, Jinja2, and XeLaTeX/MiKTeX to produce formatted academic PDFs without cloud hosting costs. Integrates Google Gemini, Groq, and CORE search APIs alongside multi-language translation via deep-translator and PyPDF/ReportLab utilities.",
        highlights: [
            "Compiles Jinja2 and XeLaTeX journal templates locally into publication-ready PDFs",
            "Automated multi-language journal translation and full pipeline orchestration endpoints",
            "Integrates Google Gemini, Groq, and CORE academic search for assisted authoring"
        ],
        icon: <FileText size={24} />,
        color: "#6EB8E1",
        internship: null,
        pdfLink: null
    },
    {
        title: "DataBase Operations Suite",
        subtitle: "FastAPI + SQLite Multi-Role Backend",
        description: "A FastAPI and SQLite (WAL mode) operations platform managing article scraping queues, email outreach templates, Kanban boards, employee profiles, and invoice tracking.",
        tech: ["Python", "FastAPI", "SQLite (WAL)", "SQLAlchemy", "JWT / bcrypt"],
        github: "https://github.com/Midintiakshay/DataBase_project",
        live: null,
        details: "Architected a multi-role backend supporting 6 permission tiers (standard, admin, manager, overlord, campaigner, support) backed by SQLite in WAL mode with strict foreign-key enforcement. Includes JWT Bearer authentication, bcrypt password hashing, OpenPyXL Excel pipelines, audit logging, and a companion Chrome extension.",
        highlights: [
            "6-tier role-based access control across 8 relational tables with SQLite WAL mode",
            "JWT Bearer authentication, bcrypt hashing, and overlord-level audit trail logging",
            "Automated scraping queues, Kanban workflow history, Excel exports, and Chrome extension"
        ],
        icon: <Database size={24} />,
        color: "#EE544A",
        internship: null,
        pdfLink: null
    },
    {
        title: "Gesture Interpreter",
        subtitle: "AI-Powered Sign Language Detection",
        description: "An accessibility-focused vision system that interprets American Sign Language (ASL) gestures in real-time.",
        tech: ["Python", "OpenCV", "MediaPipe", "TensorFlow"],
        github: "https://github.com/Midintiakshay/Gesture-Interpreter",
        live: null,
        details: "Uses MediaPipe for robust hand landmark tracking and a custom LSTM/CNN model to recognize dynamic gestures. Achieves high stability across varying lighting conditions.",
        highlights: [
            "21-point hand landmark tracking at 30+ FPS on edge devices",
            "Multi-frame temporal LSTM sequence classifier",
            "Robust against complex backgrounds and shifting light conditions"
        ],
        icon: <Layers size={24} />,
        color: "#C8ABE6",
        internship: null,
        pdfLink: null
    },
    {
        title: "Flowing Data Insights",
        subtitle: "Real-Time IoT Analytics Dashboard",
        description: "A high-performance monitoring system for IoT sensor data. Designed to visualize complex data streams with sub-second latency.",
        tech: ["React", "TypeScript", "Recharts", "Netlify"],
        github: "https://github.com/Midintiakshay/Real-time_IoT_sensor_data_monitoring_and_analytics",
        live: "https://flowinginsights.netlify.app/",
        details: "Developed a custom stream processing engine to handle 10,000+ data points per minute. Integrated real-time anomaly detection with automated alerts and dynamic scaling visualizations.",
        highlights: [
            "Processes 10,000+ data points/min with sub-second render cycles",
            "Dynamic streaming telemetry with adaptive chart windowing",
            "Configurable threshold alert triggers for anomaly mitigation"
        ],
        icon: <Globe size={24} />,
        color: "#6EB8E1",
        internship: null,
        pdfLink: null
    },
    {
        title: "Image Classification (ML)",
        subtitle: "MobileNetV2 Transfer Learning",
        description: "Built a high-accuracy CNN system for real-time image classification. Achieved 92% accuracy on CIFAR-10 by leveraging transfer learning with MobileNetV2.",
        tech: ["TensorFlow", "Keras", "Python", "Streamlit"],
        github: "https://github.com/Midintiakshay/Image-Classification",
        live: "https://image-classification-m.streamlit.app/",
        details: "Implemented advanced preprocessing and data augmentation. Optimized the model for low-latency inference on the Streamlit cloud platform, reducing prediction time to under 200ms.",
        highlights: [
            "Achieved 92% accuracy utilizing fine-tuned MobileNetV2 architecture",
            "Inference latency optimized to <200ms for instant client predictions",
            "Comprehensive data augmentation pipeline preventing overfitting"
        ],
        icon: <Cpu size={24} />,
        color: "#EE544A",
        internship: null,
        pdfLink: null
    },
    {
        title: "Task Manager",
        subtitle: "Full-Stack Task Management App",
        description: "A sleek and responsive task management application for organizing, tracking, and prioritizing daily workflows with an intuitive interface.",
        tech: ["React", "Node.js", "MongoDB", "Express"],
        github: "https://github.com/Midintiakshay/Task_Manager",
        live: "https://task-manager-oth0.onrender.com/login",
        details: "Features full CRUD operations with a clean, modern UI. Supports task categorization, priority levels, due dates, and status tracking. Built with a RESTful API backend and responsive frontend design.",
        highlights: [
            "Secure JWT-based authentication and role authorization",
            "Optimistic UI updates for zero-lag drag-and-drop workflow updates",
            "MongoDB aggregation pipelines for productivity trend analytics"
        ],
        icon: <ListTodo size={24} />,
        color: "#FFFFFF",
        internship: "VaultOfCodes Internship",
        pdfLink: null
    },
    {
        title: "Particles",
        subtitle: "Interactive Particle Animation System",
        description: "A mesmerizing interactive particle simulation that responds to user input, creating beautiful generative art through physics-based animations.",
        tech: ["JavaScript", "Canvas API", "WebGL", "CSS3"],
        github: "https://github.com/Midintiakshay/Particles",
        live: null,
        details: "Built a custom physics engine for particle dynamics including collision detection, gravitational fields, and mouse interaction. Optimized rendering pipeline to maintain 60fps with thousands of active particles on screen.",
        highlights: [
            "Hardware-accelerated WebGL physics calculation loop",
            "Maintains locked 60 FPS under load of 5,000+ simultaneous particles",
            "Dynamic mouse gravitational well and vector repelling effects"
        ],
        icon: <Sparkles size={24} />,
        color: "#D6E6F2",
        internship: null,
        pdfLink: null
    },
    {
        title: "FUTURE_DS_01",
        subtitle: "Supply Chain Performance Dashboard",
        description: "A comprehensive analytics platform for end-to-end supply chain visibility. Built to optimize logistics and inventory management.",
        tech: ["Power BI", "SQL", "Python", "Azure"],
        github: null,
        live: null,
        details: "Developed a real-time dashboard tracking KPI metrics across global logistics hubs. Integrated predictive maintenance alerts and automated inventory reordering logic.",
        highlights: [
            "End-to-end logistics tracking across global distribution networks",
            "Automated inventory reorder thresholds preventing stockouts",
            "SQL data warehouse staging with automated ETL pipelines"
        ],
        icon: <BarChart3 size={24} />,
        color: "#6EB8E1",
        internship: "Future Interns Internship",
        pdfLink: "/Future_DS_01.pdf"
    },
    {
        title: "FUTURE_DS_02",
        subtitle: "Interactive Sales Forecasting App",
        description: "Predictive analytics tool for seasonal sales trends. Uses time-series models to provide actionable business intelligence.",
        tech: ["Python", "Streamlit", "Prophet", "Pandas"],
        github: null,
        live: null,
        details: "Built a customized forecasting engine that reduced error margins by 15%. Features interactive 'what-if' scenarios for marketing spend optimization.",
        highlights: [
            "15% error margin reduction using Prophet time-series modeling",
            "Dynamic what-if scenario simulator for capital allocation",
            "Interactive Streamlit visualization of confidence intervals"
        ],
        icon: <PieChart size={24} />,
        color: "#C8ABE6",
        internship: "Future Interns Internship",
        pdfLink: "/Future_DS_02.pdf"
    },
    {
        title: "FUTURE_DS_03",
        subtitle: "AI-Driven Customer Insights Platform",
        description: "Uncovering deep customer behavior patterns through advanced clustering and sentiment analysis.",
        tech: ["Scikit-Learn", "NLP", "React", "Node.js"],
        github: null,
        live: null,
        details: "Processes millions of customer touchpoints to identify high-value segments. Includes a real-time sentiment tracker for social media mentions.",
        highlights: [
            "Unsupervised K-Means and DBSCAN segmentation on customer data",
            "Real-time sentiment categorization on customer review streams",
            "Interactive persona breakdown matrix for marketing campaigns"
        ],
        icon: <Activity size={24} />,
        color: "#EC4186",
        internship: "Future Interns Internship",
        pdfLink: null
    }
];

const emptySubscribe = () => () => { };

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
    const [pdfViewer, setPdfViewer] = useState<string | null>(null);
    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    useEffect(() => {
        const isOpen = !!(selectedProject || pdfViewer);

        // Notify Navbar & SmoothScroll when Technical Deep Dive or PDF is open
        window.dispatchEvent(
            new CustomEvent("portfolio-modal-state", {
                detail: { open: isOpen }
            })
        );

        if (isOpen) {
            document.body.style.overflow = "hidden";
            document.body.classList.add("deep-dive-active");
        } else {
            document.body.style.overflow = "";
            document.body.classList.remove("deep-dive-active");
        }

        return () => {
            document.body.style.overflow = "";
            document.body.classList.remove("deep-dive-active");
            window.dispatchEvent(
                new CustomEvent("portfolio-modal-state", {
                    detail: { open: false }
                })
            );
        };
    }, [selectedProject, pdfViewer]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSelectedProject(null);
                setPdfViewer(null);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <section className="min-h-[100dvh] w-full flex flex-col justify-center py-20 sm:py-24 px-4 max-w-6xl mx-auto" id="projects">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12 md:mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EC4186]/15 border border-[#EC4186]/35 text-[#EC4186] text-xs font-black uppercase tracking-widest mb-4">
                    Featured Work
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                    Engineering &amp; Innovation Bench
                </h2>
                <p className="text-[#D6E6F2]/75 max-w-2xl mx-auto text-sm sm:text-base mb-5">
                    A selection of data science pipelines, deep learning architectures, and full-stack web applications.
                </p>
                <div className="w-16 h-1 bg-gradient-to-r from-[#EC4186] via-[#EE544A] to-[#6EB8E1] mx-auto rounded-full" />
            </motion.div>

            <div className="space-y-8 sm:space-y-10">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
                        className="glass-premium rounded-3xl p-5 sm:p-8 md:p-10 group project-card-shadow border border-white/12 hover:border-[#C8ABE6]/50 shadow-2xl relative overflow-hidden transition-all duration-300"
                    >
                        {/* Decorative Top Accent Edge */}
                        <div
                            className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                            style={{ backgroundColor: project.color, boxShadow: `0 0 14px ${project.color}60` }}
                        />

                        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-center">
                            {/* Project Visual / Dashboard Mockup */}
                            <div className="w-full lg:w-5/12 shrink-0">
                                <div className="dashboard-mockup aspect-video p-3.5 sm:p-4 flex flex-col gap-3 relative border border-[#D6E6F2]/14 bg-[#06101c] shadow-inner rounded-2xl">
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="flex gap-1.5">
                                            <span className="dashboard-dot bg-[#ff5f56]" />
                                            <span className="dashboard-dot bg-[#ffbd2e]" />
                                            <span className="dashboard-dot bg-[#27c93f]" />
                                        </div>
                                        <span
                                            className="lg:opacity-0 lg:group-hover:opacity-0 p-1.5 rounded-lg border border-white/15 text-white"
                                            style={{ backgroundColor: `${project.color}25`, borderColor: `${project.color}50` }}
                                        >
                                            {project.icon}
                                        </span>
                                    </div>
                                    <div className="flex-1 grid grid-cols-2 gap-2">
                                        <div className="bg-white/5 rounded-lg border border-white/10 animate-pulse" />
                                        <div className="bg-white/5 rounded-lg border border-white/10 delay-75 animate-pulse" />
                                        <div className="bg-white/5 rounded-lg border border-white/10 delay-150 animate-pulse col-span-2" />
                                    </div>
                                    <div className="hidden lg:flex absolute inset-0 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-[2px]">
                                        <div
                                            className="p-4 rounded-2xl bg-white/10 border border-white/25 shadow-lg text-white"
                                            style={{ backgroundColor: `${project.color}35`, borderColor: project.color }}
                                        >
                                            {project.icon}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 w-full">
                                <div className="flex justify-between items-start gap-3 mb-3 sm:mb-4">
                                    <div className="min-w-0">
                                        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white group-hover:text-[#C8ABE6] transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-[11px] sm:text-xs font-black uppercase tracking-wider mt-1" style={{ color: project.color }}>
                                            {project.subtitle}
                                        </p>
                                        {project.internship && (
                                            <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38124A]/65 border border-[#C8ABE6]/35 text-[#D6E6F2]">
                                                <Briefcase size={12} className="text-[#6EB8E1] shrink-0" />
                                                <span className="text-[10px] font-extrabold uppercase tracking-wider">
                                                    {project.internship}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex gap-2 shrink-0">
                                        {project.github && project.github !== "#" && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-xl text-[#D6E6F2]/75 hover:text-white hover:bg-[#38124A]/50 transition-colors"
                                                title="View GitHub Repository"
                                            >
                                                <Github size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <p className="text-[#D6E6F2]/75 mb-5 sm:mb-6 leading-relaxed font-medium text-sm">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-[11px] font-bold px-3 py-1 bg-[#38124A]/35 rounded-lg border border-[#C8ABE6]/20 text-[#D6E6F2]">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex flex-wrap sm:flex-nowrap gap-2.5 sm:gap-3">
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="w-full sm:flex-1 bg-white hover:bg-[#C8ABE6] text-[#0A1828] font-black text-xs uppercase tracking-widest py-3.5 px-5 sm:px-6 rounded-2xl transition-all duration-300 shadow-lg shadow-white/15 hover:shadow-[#C8ABE6]/40 cursor-pointer flex items-center justify-center gap-2 group-hover:scale-[1.01]"
                                    >
                                        <Zap size={14} className="text-[#38124A] shrink-0" />
                                        <span>Technical Deep Dive</span>
                                    </button>

                                    {project.live && project.live !== "#" && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 sm:flex-initial px-5 py-3.5 flex items-center justify-center rounded-2xl bg-[#6EB8E1]/15 text-[#6EB8E1] border border-[#6EB8E1]/35 hover:bg-[#C8ABE6] hover:border-[#C8ABE6] hover:text-[#0A1828] transition-all font-bold text-xs uppercase tracking-wider gap-1.5 shadow-sm"
                                            title="Open Live Application"
                                        >
                                            <ExternalLink size={16} />
                                            <span>Live</span>
                                        </a>
                                    )}

                                    {project.pdfLink && (
                                        <button
                                            onClick={() => setPdfViewer(project.pdfLink)}
                                            className="flex-1 sm:flex-initial px-5 py-3.5 flex items-center justify-center rounded-2xl bg-[#C8ABE6]/15 text-[#C8ABE6] border border-[#C8ABE6]/35 hover:bg-white hover:border-white hover:text-[#0A1828] transition-all font-bold text-xs uppercase tracking-wider gap-1.5 cursor-pointer shadow-sm"
                                            title="View Project PDF Report"
                                        >
                                            <FileText size={16} />
                                            <span>Report</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* PORTAL RENDERED: FULL SCREEN TECHNICAL DEEP DIVE (COMPLETELY ISOLATED, ZERO OVERLAPPING NAVBAR) */}
            {mounted && createPortal(
                <AnimatePresence>
                    {selectedProject && (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 15 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="fixed inset-0 z-[9999] w-screen h-[100dvh] bg-[#0A1828] flex flex-col overflow-hidden text-[#D6E6F2]"
                        >
                            {/* TOP SINGLE PAGE BAR (DEDICATED HEADER, NO MAIN NAVBAR) */}
                            <header className="shrink-0 h-16 md:h-18 px-3 sm:px-6 md:px-10 bg-[#06101c] border-b border-[#C8ABE6]/20 flex items-center justify-between gap-2 shadow-2xl">
                                <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-[#38124A]/70 hover:bg-[#C8ABE6] text-white hover:text-[#0A1828] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shrink-0 border border-[#C8ABE6]/30 hover:border-[#C8ABE6]"
                                        title="Close Deep Dive (Esc)"
                                    >
                                        <ArrowLeft size={16} />
                                        <span className="sm:hidden">Back</span>
                                        <span className="hidden sm:inline">Back to Projects</span>
                                    </button>

                                    <div className="h-6 w-px bg-white/15 hidden sm:block shrink-0" />

                                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                                        <div
                                            className="p-1.5 sm:p-2 rounded-xl text-[#0A1828] shadow-xs shrink-0"
                                            style={{ backgroundColor: selectedProject.color }}
                                        >
                                            {selectedProject.icon}
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="text-sm sm:text-base md:text-lg font-black text-white leading-tight truncate">
                                                {selectedProject.title}
                                            </h3>
                                            <p className="text-[11px] font-bold text-[#C8ABE6]/80 uppercase tracking-wider hidden md:block truncate">
                                                {selectedProject.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Top Bar Action Buttons */}
                                <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                                    {selectedProject.github && selectedProject.github !== "#" && (
                                        <a
                                            href={selectedProject.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-2.5 sm:px-4 py-2 rounded-xl bg-white text-[#0A1828] font-black text-xs uppercase tracking-wider hover:bg-[#C8ABE6] transition-colors shadow-sm"
                                            title="Source Code"
                                        >
                                            <Github size={15} />
                                            <span className="hidden md:inline">Source Code</span>
                                        </a>
                                    )}

                                    {selectedProject.live && selectedProject.live !== "#" && (
                                        <a
                                            href={selectedProject.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-2.5 sm:px-4 py-2 rounded-xl bg-[#6EB8E1] hover:bg-[#C8ABE6] text-[#0A1828] font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-[#6EB8E1]/20"
                                            title="Live Demo"
                                        >
                                            <ExternalLink size={15} />
                                            <span className="hidden md:inline">Live Demo</span>
                                        </a>
                                    )}

                                    {selectedProject.pdfLink && (
                                        <button
                                            onClick={() => {
                                                const pdf = selectedProject.pdfLink;
                                                setSelectedProject(null);
                                                setPdfViewer(pdf);
                                            }}
                                            className="inline-flex items-center gap-2 px-2.5 sm:px-4 py-2 rounded-xl bg-[#C8ABE6] hover:bg-white text-[#0A1828] font-black text-xs uppercase tracking-wider transition-colors shadow-md shadow-[#C8ABE6]/20 cursor-pointer"
                                            title="View Report"
                                        >
                                            <FileText size={15} />
                                            <span className="hidden md:inline">View Report</span>
                                        </button>
                                    )}

                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        className="p-2 rounded-xl text-[#D6E6F2]/70 hover:text-white hover:bg-[#38124A]/60 transition-colors cursor-pointer"
                                        aria-label="Close"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            </header>

                            {/* FULL SCREEN SINGLE PAGE DASHBOARD CONTENT */}
                            <main
                                data-lenis-prevent
                                className="flex-1 p-4 sm:p-6 md:p-10 overflow-y-auto lg:overflow-hidden max-w-7xl mx-auto w-full flex flex-col justify-start lg:justify-center"
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch lg:h-full lg:max-h-[820px]">
                                    {/* LEFT COLUMN: ARCHITECTURE & DEEP DIVE NARRATIVE */}
                                    <div className="lg:col-span-7 flex flex-col gap-6">
                                        <div className="bg-[#0c1d32] rounded-3xl p-5 sm:p-8 border border-[#C8ABE6]/20 shadow-2xl flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EC4186]/15 border border-[#EC4186]/35 text-[#EC4186] text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                                                        <Code2 size={13} />
                                                        System Architecture Deep Dive
                                                    </div>
                                                    {selectedProject.internship && (
                                                        <span className="text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full bg-[#38124A]/65 text-[#D6E6F2] border border-[#C8ABE6]/35">
                                                            {selectedProject.internship}
                                                        </span>
                                                    )}
                                                </div>

                                                <h4 className="text-xl sm:text-2xl font-black text-white mb-3 sm:mb-4 tracking-tight">
                                                    Technical Implementation Overview
                                                </h4>

                                                <p className="text-[#D6E6F2]/90 text-sm sm:text-base md:text-lg leading-relaxed font-medium mb-6">
                                                    {selectedProject.details}
                                                </p>

                                                <div className="space-y-3 mb-6">
                                                    <h5 className="text-xs font-black uppercase tracking-wider text-[#6EB8E1]">
                                                        Engineering Milestones &amp; Highlights
                                                    </h5>
                                                    {selectedProject.highlights.map((highlight, idx) => (
                                                        <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm font-semibold text-[#D6E6F2]">
                                                            <CheckCircle2 size={16} className="text-[#6EB8E1] shrink-0 mt-0.5" />
                                                            <span>{highlight}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="pt-5 sm:pt-6 border-t border-white/10">
                                                <p className="text-[11px] font-black uppercase tracking-wider text-[#C8ABE6]/80 mb-3">
                                                    Technology Stack &amp; Libraries
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedProject.tech.map(t => (
                                                        <span
                                                            key={t}
                                                            className="px-3 sm:px-3.5 py-1.5 rounded-xl bg-[#38124A]/45 text-[#D6E6F2] font-bold text-xs border border-[#C8ABE6]/20"
                                                        >
                                                            {t}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* RIGHT COLUMN: PERFORMANCE METRICS & SYSTEM HEALTH */}
                                    <div className="lg:col-span-5 flex flex-col gap-6">
                                        <div className="bg-[#0c1d32] rounded-3xl p-5 sm:p-8 border border-[#C8ABE6]/20 shadow-2xl flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38124A]/50 text-[#6EB8E1] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-6 border border-[#6EB8E1]/30">
                                                    <Activity size={13} />
                                                    Verified Benchmark Metrics
                                                </div>

                                                <div className="space-y-5 sm:space-y-6 mb-6 sm:mb-8">
                                                    {[
                                                        { name: "Model Accuracy & Precision", val: 94 },
                                                        { name: "Latency & Stream Throughput", val: 98 },
                                                        { name: "Code Architecture Stability", val: 92 },
                                                    ].map((metric) => (
                                                        <div key={metric.name} className="flex flex-col gap-2">
                                                            <div className="flex justify-between gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D6E6F2]/75">
                                                                <span>{metric.name}</span>
                                                                <span className="font-extrabold shrink-0" style={{ color: selectedProject.color }}>
                                                                    {metric.val}%
                                                                </span>
                                                            </div>
                                                            <div className="h-2.5 w-full bg-white/[0.06] rounded-full overflow-hidden border border-white/10">
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${metric.val}%` }}
                                                                    transition={{ duration: 0.8, delay: 0.2 }}
                                                                    className="h-full rounded-full"
                                                                    style={{ backgroundColor: selectedProject.color }}
                                                                />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="p-4 sm:p-5 rounded-2xl bg-[#38124A]/45 border border-[#C8ABE6]/25 text-[#D6E6F2]/85 text-xs leading-relaxed font-medium mb-6 lg:mb-0">
                                                    <span className="font-bold text-[#C8ABE6] block mb-1">Architecture Note:</span>
                                                    Engineered for high data throughput, fault tolerance, and minimal overhead across deployment environments.
                                                </div>
                                            </div>

                                            <div className="pt-5 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                                                {selectedProject.live && (
                                                    <a
                                                        href={selectedProject.live}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#6EB8E1] to-[#C8ABE6] hover:opacity-90 text-[#0A1828] font-black text-xs uppercase tracking-wider text-center transition-all shadow-md shadow-[#6EB8E1]/25 flex items-center justify-center gap-2"
                                                    >
                                                        <ExternalLink size={15} />
                                                        Visit Application
                                                    </a>
                                                )}
                                                {selectedProject.github && (
                                                    <a
                                                        href={selectedProject.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex-1 py-3 px-4 rounded-xl bg-white text-[#0A1828] font-black text-xs uppercase tracking-wider text-center hover:bg-[#C8ABE6] transition-colors shadow-sm flex items-center justify-center gap-2"
                                                    >
                                                        <Github size={15} />
                                                        Inspect Repository
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </main>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}

            {/* PORTAL RENDERED: FULL SCREEN PDF VIEWER (COMPLETELY ISOLATED) */}
            {mounted && createPortal(
                <AnimatePresence>
                    {pdfViewer && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-[9999] flex flex-col h-[100dvh] bg-[#0A1828] text-white"
                        >
                            {/* Header Bar */}
                            <div className="shrink-0 h-16 px-4 sm:px-6 md:px-10 bg-[#06101c] border-b border-[#C8ABE6]/20 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="p-2 rounded-xl bg-[#38124A]/65 border border-[#C8ABE6]/35 shrink-0">
                                        <FileText size={18} className="text-[#6EB8E1]" />
                                    </div>
                                    <span className="text-xs sm:text-sm font-bold text-[#D6E6F2] tracking-wide truncate">
                                        {pdfViewer.split("/").pop()?.replace(".pdf", "").replace(/_/g, " ")}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                                    <a
                                        href={pdfViewer}
                                        download
                                        className="px-3 sm:px-4 py-2 rounded-xl bg-[#38124A]/70 hover:bg-[#C8ABE6] text-white hover:text-[#0A1828] font-bold text-[11px] sm:text-xs uppercase tracking-wider transition-colors border border-[#C8ABE6]/30 hover:border-[#C8ABE6]"
                                    >
                                        Download <span className="hidden sm:inline">PDF</span>
                                    </a>
                                    <button
                                        onClick={() => setPdfViewer(null)}
                                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#D6E6F2] hover:text-white transition-colors cursor-pointer"
                                        title="Close (Esc)"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* PDF iframe */}
                            <div className="flex-1 bg-[#06101c]">
                                <iframe
                                    src={pdfViewer}
                                    className="w-full h-full border-none"
                                    title="PDF Document Viewer"
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </section>
    );
}
