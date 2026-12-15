"use client";

import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ReactNode, useRef } from "react";

export default function ScrollSection({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 96%", "start 28%"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 22,
        mass: 0.45,
    });

    const opacity = useTransform(smoothProgress, [0, 1], [0.15, 1]);
    const y = useTransform(smoothProgress, [0, 1], [44, 0]);
    const scale = useTransform(smoothProgress, [0, 1], [0.97, 1]);

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <div ref={ref} className={className}>
            <motion.div
                style={{ opacity, y, scale, willChange: "transform, opacity" }}
            >
                {children}
            </motion.div>
        </div>
    );
}
