"use client";

import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle, Linkedin, Github } from "lucide-react";
import { useState, FormEvent } from "react";

const contactLinks = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/midinti-akshay-kumar-1363502bb/",
        icon: Linkedin,
        external: true,
        className:
            "text-[#6EB8E1] border-[#6EB8E1]/35 hover:border-[#6EB8E1] hover:bg-[#6EB8E1]/15 hover:shadow-[0_10px_24px_-6px_rgba(110,184,225,0.45)]",
    },
    {
        label: "GitHub",
        href: "https://github.com/Midintiakshay",
        icon: Github,
        external: true,
        className:
            "text-[#C8ABE6] border-[#C8ABE6]/35 hover:border-[#C8ABE6] hover:bg-[#C8ABE6]/15 hover:shadow-[0_10px_24px_-6px_rgba(200,171,230,0.45)]",
    },
    {
        label: "Email",
        href: "mailto:akshaykumarmidinti@gmail.com",
        icon: Mail,
        external: false,
        className:
            "text-[#EC4186] border-[#EC4186]/35 hover:border-[#EC4186] hover:bg-[#EC4186]/15 hover:shadow-[0_10px_24px_-6px_rgba(236,65,134,0.45)]",
    },
    {
        label: "Phone",
        href: "tel:+918919883303",
        icon: Phone,
        external: false,
        className:
            "text-[#EE544A] border-[#EE544A]/35 hover:border-[#EE544A] hover:bg-[#EE544A]/15 hover:shadow-[0_10px_24px_-6px_rgba(238,84,74,0.45)]",
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        const { name, email, subject, message } = formData;

        if (!name.trim() || !email.trim() || !message.trim()) return;

        setIsSubmitting(true);

        const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

        if (accessKey) {
            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        access_key: accessKey,
                        name: name,
                        email: email,
                        subject: subject || "Portfolio Contact Form Submission",
                        message: message,
                        replyto: email
                    })
                });

                const result = await response.json();
                if (result.success) {
                    setSubmitted(true);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                    setTimeout(() => setSubmitted(false), 5000);
                } else {
                    throw new Error(result.message || "Submission failed");
                }
            } catch (error) {
                console.warn("Web3Forms submission failed, falling back to mailto link:", error);
                triggerMailtoFallback();
            } finally {
                setIsSubmitting(false);
            }
        } else {
            triggerMailtoFallback();
            setIsSubmitting(false);
        }
    };

    const triggerMailtoFallback = () => {
        const { name, email, subject, message } = formData;
        const body = `Hi Akshay,\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
        const mailtoLink = `mailto:akshaykumarmidinti@gmail.com?subject=${encodeURIComponent(
            subject || "Portfolio Contact"
        )}&body=${encodeURIComponent(body)}`;

        window.open(mailtoLink, "_blank");
        setSubmitted(true);

        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", subject: "", message: "" });
        }, 4000);
    };

    return (
        <section className="min-h-[100dvh] w-full flex flex-col justify-center py-20 sm:py-24 px-4 max-w-5xl mx-auto" id="contact">
            <div className="grid grid-cols-1 gap-10 md:gap-14">
                <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EC4186]/15 border border-[#EC4186]/35 text-[#EC4186] text-xs font-black uppercase tracking-widest mb-4">
                        Let&apos;s Connect
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                        Let&apos;s build something impactful.
                    </h2>
                    <p className="text-[#D6E6F2]/75 mb-8 sm:mb-10 max-w-md mx-auto text-sm sm:text-base">
                        Interested in collaborating or discussing opportunities? Whether you have a specific project in mind
                        or just want to say hi, my inbox is always open.
                    </p>

                    <div className="flex flex-col items-center justify-center gap-4 mb-4 sm:mb-8">
                        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                            {contactLinks.map(({ label, href, icon: Icon, external, className }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    title={label}
                                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#38124A]/50 border flex items-center justify-center hover:text-white hover:-translate-y-1 transition-all duration-300 ${className}`}
                                >
                                    <Icon size={22} />
                                </a>
                            ))}
                        </div>

                        <div className="inline-flex items-center gap-2 text-[#D6E6F2]/75 font-medium text-xs sm:text-sm">
                            <MapPin size={15} className="text-[#EE544A] shrink-0" />
                            <span>Telangana, India</span>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-premium p-5 sm:p-8 md:p-12 rounded-3xl max-w-2xl mx-auto w-full border border-[#C8ABE6]/20 shadow-2xl"
                >
                    {submitted ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center justify-center py-10 text-center gap-4"
                        >
                            <div className="p-3 bg-[#6EB8E1]/15 rounded-2xl border border-[#6EB8E1]/35 text-[#6EB8E1]">
                                <CheckCircle size={40} />
                            </div>
                            <h4 className="text-2xl font-bold text-white">Message Sent!</h4>
                            <p className="text-[#D6E6F2]/75 text-sm max-w-xs">
                                {process.env.NEXT_PUBLIC_WEB3FORMS_KEY
                                    ? "Thank you! Your message has been sent directly to my inbox. I will get back to you shortly."
                                    : "Your email client has been opened with your message template. Please click send in your email application!"}
                            </p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold uppercase tracking-wider text-[#C8ABE6]/85">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        disabled={isSubmitting}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-[#06101c]/90 border border-[#C8ABE6]/25 rounded-xl px-4 py-3 text-white placeholder-[#D6E6F2]/40 focus:bg-[#0A1828] focus:border-[#C8ABE6] focus:ring-2 focus:ring-[#C8ABE6]/25 transition-all text-sm outline-none disabled:opacity-50"
                                        placeholder="Alex Mercer"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold uppercase tracking-wider text-[#C8ABE6]/85">Your Email</label>
                                    <input
                                        type="email"
                                        required
                                        disabled={isSubmitting}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-[#06101c]/90 border border-[#C8ABE6]/25 rounded-xl px-4 py-3 text-white placeholder-[#D6E6F2]/40 focus:bg-[#0A1828] focus:border-[#C8ABE6] focus:ring-2 focus:ring-[#C8ABE6]/25 transition-all text-sm outline-none disabled:opacity-50"
                                        placeholder="alex@example.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-extrabold uppercase tracking-wider text-[#C8ABE6]/85">Subject</label>
                                <input
                                    type="text"
                                    disabled={isSubmitting}
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full bg-[#06101c]/90 border border-[#C8ABE6]/25 rounded-xl px-4 py-3 text-white placeholder-[#D6E6F2]/40 focus:bg-[#0A1828] focus:border-[#C8ABE6] focus:ring-2 focus:ring-[#C8ABE6]/25 transition-all text-sm outline-none disabled:opacity-50"
                                    placeholder="Inquiry about..."
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-extrabold uppercase tracking-wider text-[#C8ABE6]/85">Message</label>
                                <textarea
                                    rows={4}
                                    required
                                    disabled={isSubmitting}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-[#06101c]/90 border border-[#C8ABE6]/25 rounded-xl px-4 py-3 text-white placeholder-[#D6E6F2]/40 focus:bg-[#0A1828] focus:border-[#C8ABE6] focus:ring-2 focus:ring-[#C8ABE6]/25 transition-all text-sm resize-none outline-none disabled:opacity-50"
                                    placeholder="Tell me about your project or inquiry..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-[#38124A] hover:bg-[#C8ABE6] disabled:opacity-50 text-white hover:text-[#0A1828] border border-[#EC4186]/60 hover:border-[#C8ABE6] font-black text-xs uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#EC4186]/25 hover:shadow-[#C8ABE6]/35"
                            >
                                <Send size={16} className={isSubmitting ? "animate-bounce" : ""} />
                                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
