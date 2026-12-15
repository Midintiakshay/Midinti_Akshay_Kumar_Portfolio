"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { useLenis } from "lenis/react";

const navLinks = [
    { name: "Home", href: "#", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Education", href: "#education", id: "education" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Certificates", href: "#certificates", id: "certificates" },
    { name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const lenis = useLenis();

    useEffect(() => {
        const handleScroll = () => {
            const scrolledNow = window.scrollY > 20;
            setIsScrolled((prev) => (prev === scrolledNow ? prev : scrolledNow));

            const scrollPosition = window.scrollY + window.innerHeight * 0.35;
            const sections = navLinks.map((link) => link.id);
            let nextSection = "home";

            for (let i = sections.length - 1; i >= 0; i--) {
                const sectionId = sections[i];
                if (sectionId === "home") {
                    if (window.scrollY < 300) {
                        nextSection = "home";
                        break;
                    }
                } else {
                    const el = document.getElementById(sectionId);
                    if (el && el.offsetTop <= scrollPosition) {
                        nextSection = sectionId;
                        break;
                    }
                }
            }

            setActiveSection((prev) => (prev === nextSection ? prev : nextSection));
        };

        const handleModalState = (e: Event) => {
            const customEvent = e as CustomEvent<{ open: boolean }>;
            const open = !!customEvent.detail?.open;
            setIsModalOpen(open);
            if (open) {
                setMobileMenuOpen(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMobileMenuOpen(false);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("portfolio-modal-state", handleModalState);
        window.addEventListener("keydown", handleKeyDown);

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("portfolio-modal-state", handleModalState);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
        e.preventDefault();
        setActiveSection(id);
        setMobileMenuOpen(false);

        if (href === "#" || id === "home") {
            if (lenis) {
                lenis.scrollTo(0, { duration: 1.25 });
            } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
            if (window.history.pushState) {
                window.history.pushState(null, "", " ");
            }
            return;
        }

        const targetEl = document.getElementById(id);
        if (targetEl) {
            if (lenis) {
                lenis.scrollTo(targetEl, { offset: 0, duration: 1.25 });
            } else {
                const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth",
                });
            }
            if (window.history.pushState) {
                window.history.pushState(null, "", `#${id}`);
            }
        }
    };

    // If Technical Deep Dive or PDF viewer is open, completely hide the navbar
    if (isModalOpen) {
        return null;
    }

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled ? "py-2.5 sm:py-3" : "py-3.5 sm:py-5"
            }`}
        >
            <div className="max-w-6xl mx-auto px-3 sm:px-4">
                <div
                    className={`rounded-full px-3.5 sm:px-5 py-2 flex items-center justify-between transition-all duration-300 border ${
                        isScrolled
                            ? "bg-[#0A1828]/92 backdrop-blur-xl shadow-[0_12px_40px_rgba(3,8,16,0.7)] border-[#D6E6F2]/18"
                            : "bg-[#0A1828]/78 backdrop-blur-lg shadow-[0_8px_32px_rgba(3,8,16,0.45)] border-[#C8ABE6]/18"
                    }`}
                >
                    {/* Brand Logo with Neon Rose + Burnt Sienna + Viking Dot */}
                    <a
                        href="#"
                        onClick={(e) => handleNavClick(e, "#", "home")}
                        className="text-lg font-black tracking-tight text-white flex items-center gap-1.5 pl-1.5 sm:pl-2 group shrink-0"
                    >
                        <span className="tracking-tighter">AK</span>
                        <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-[#EC4186] via-[#EE544A] to-[#6EB8E1] inline-block group-hover:scale-150 transition-transform duration-300 shadow-[0_0_12px_rgba(236,65,134,0.8)]" />
                    </a>

                    {/* Desktop Menu - Clean Pill Dock (1024px+) */}
                    <div className="hidden lg:flex items-center gap-1 bg-white/[0.05] p-1 rounded-full border border-[#D6E6F2]/12">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                                    className={`text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                                        isActive
                                            ? "bg-gradient-to-r from-[#EC4186]/30 via-[#38124A]/75 to-[#C8ABE6]/30 text-white shadow-sm border border-[#C8ABE6]/45"
                                            : "text-[#D6E6F2]/80 hover:text-[#C8ABE6] hover:bg-[#38124A]/45"
                                    }`}
                                >
                                    {link.name}
                                </a>
                            );
                        })}
                    </div>

                    {/* Right Action CTA Pill */}
                    <div className="hidden lg:flex items-center shrink-0">
                        <a
                            href="#contact"
                            onClick={(e) => handleNavClick(e, "#contact", "contact")}
                            className="group inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#38124A] hover:bg-[#C8ABE6] text-white hover:text-[#0A1828] border border-[#EC4186]/60 hover:border-[#C8ABE6] shadow-md shadow-[#EC4186]/25 hover:shadow-lg hover:shadow-[#C8ABE6]/40 hover:scale-105 transition-all duration-200"
                        >
                            <Sparkles size={13} className="text-[#EC4186] group-hover:text-[#0A1828] transition-colors" />
                            <span>Let&apos;s Talk</span>
                        </a>
                    </div>

                    {/* Mobile & Tablet Toggle (< 1024px) */}
                    <button
                        className="lg:hidden text-[#D6E6F2] p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile & Tablet Menu Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        data-lenis-prevent
                        className="lg:hidden absolute top-full left-3 right-3 sm:left-4 sm:right-4 mt-2 bg-[#0A1828]/95 backdrop-blur-xl rounded-2xl p-4 sm:p-5 flex flex-col gap-1.5 border border-[#C8ABE6]/25 shadow-2xl max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
                    >
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                                    className={`text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-xl text-left transition-colors flex items-center justify-between ${
                                        isActive
                                            ? "bg-gradient-to-r from-[#C8ABE6]/25 to-[#38124A]/70 text-white font-extrabold border border-[#C8ABE6]/45"
                                            : "text-[#D6E6F2]/85 hover:text-[#C8ABE6] hover:bg-white/5"
                                    }`}
                                >
                                    <span>{link.name}</span>
                                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C8ABE6] shadow-[0_0_8px_#C8ABE6]" />}
                                </a>
                            );
                        })}

                        <div className="pt-2 mt-1 border-t border-white/10">
                            <a
                                href="#contact"
                                onClick={(e) => handleNavClick(e, "#contact", "contact")}
                                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider bg-[#38124A] hover:bg-[#C8ABE6] text-white hover:text-[#0A1828] border border-[#EC4186]/60 shadow-md shadow-[#EC4186]/25 transition-colors"
                            >
                                <Sparkles size={14} className="text-[#EC4186]" />
                                <span>Let&apos;s Talk</span>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
