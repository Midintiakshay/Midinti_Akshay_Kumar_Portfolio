"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";
import "lenis/dist/lenis.css";

function LenisModalController() {
    const lenis = useLenis();

    useEffect(() => {
        const handleModalState = (e: Event) => {
            const customEvent = e as CustomEvent<{ open: boolean }>;
            if (!lenis) return;
            if (customEvent.detail?.open) {
                lenis.stop();
            } else {
                lenis.start();
            }
        };

        window.addEventListener("portfolio-modal-state", handleModalState);
        return () => window.removeEventListener("portfolio-modal-state", handleModalState);
    }, [lenis]);

    return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
    return (
        <ReactLenis
            root
            options={{
                lerp: 0.055,
                smoothWheel: true,
                wheelMultiplier: 0.85,
                touchMultiplier: 1.4,
                anchors: { offset: 0 },
            }}
        >
            <LenisModalController />
            {children}
        </ReactLenis>
    );
}
