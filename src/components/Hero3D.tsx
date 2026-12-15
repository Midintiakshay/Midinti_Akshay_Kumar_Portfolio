"use client";

import { useRef, useEffect, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Points, PointMaterial } from "@react-three/drei";

function createParticleField(count: number) {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    // Neon Brights + Global Fusion celestial star palette
    const color1 = new THREE.Color("#FFFFFF"); // Crisp White
    const color2 = new THREE.Color("#D6E6F2"); // Link Water
    const color3 = new THREE.Color("#C8ABE6"); // Light Wisteria
    const color4 = new THREE.Color("#6EB8E1"); // Viking
    const color5 = new THREE.Color("#EC4186"); // French Rose
    const color6 = new THREE.Color("#EE544A"); // Burnt Sienna
    const palette = [color1, color1, color2, color3, color4, color5, color6];

    // Pure deterministic PRNG for React purity and consistent hydration
    let seed = 133742;
    const nextRandom = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    };

    for (let i = 0; i < count; i++) {
        const theta = nextRandom() * Math.PI * 2;
        const phi = Math.acos(nextRandom() * 2 - 1);

        const ringIndex = Math.floor(nextRandom() * 4);
        const baseRadius = 2 + ringIndex * 1.5;
        const radius = baseRadius + (nextRandom() - 0.5) * 0.6;

        pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        pos[i * 3 + 2] = radius * Math.cos(phi);

        const chosenColor = palette[i % palette.length];
        cols[i * 3] = chosenColor.r;
        cols[i * 3 + 1] = chosenColor.g;
        cols[i * 3 + 2] = chosenColor.b;
    }

    return { positions: pos, colors: cols };
}

function createDeepSkyStars(count: number) {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const white = new THREE.Color("#FFFFFF");
    const wisteria = new THREE.Color("#C8ABE6");
    const linkWater = new THREE.Color("#D6E6F2");
    const rose = new THREE.Color("#EC4186");
    const palette = [white, white, linkWater, wisteria, rose];

    let seed = 987651;
    const nextRandom = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    };

    for (let i = 0; i < count; i++) {
        const theta = nextRandom() * Math.PI * 2;
        const phi = Math.acos(nextRandom() * 2 - 1);
        const radius = 6.5 + nextRandom() * 7.5;

        pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        pos[i * 3 + 2] = radius * Math.cos(phi);

        const chosenColor = palette[i % palette.length];
        cols[i * 3] = chosenColor.r;
        cols[i * 3 + 1] = chosenColor.g;
        cols[i * 3 + 2] = chosenColor.b;
    }

    return { positions: pos, colors: cols };
}

const DESKTOP_PARTICLES = createParticleField(3000);
const DESKTOP_DEEP_STARS = createDeepSkyStars(1200);
const MOBILE_PARTICLES = createParticleField(450);
const MOBILE_DEEP_STARS = createDeepSkyStars(150);

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeViewport(callback: () => void) {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
}

function getIsMobileSnapshot() {
    return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerSnapshot(): boolean | null {
    return null;
}

function ParticleRings({
    pointerRef,
    isMobile,
}: {
    pointerRef: React.MutableRefObject<{ x: number; y: number }>;
    isMobile: boolean;
}) {
    const pointsRef = useRef<THREE.Points>(null);
    const deepRef = useRef<THREE.Points>(null);
    const particles = isMobile ? MOBILE_PARTICLES : DESKTOP_PARTICLES;
    const deepStars = isMobile ? MOBILE_DEEP_STARS : DESKTOP_DEEP_STARS;

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const targetX = pointerRef.current.x * 0.55;
        const targetY = pointerRef.current.y * 0.55;

        if (pointsRef.current) {
            pointsRef.current.rotation.y = t * 0.048;
            pointsRef.current.rotation.x = t * 0.026;
            pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.05;
            pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.05;
        }

        if (deepRef.current) {
            deepRef.current.rotation.y = -t * 0.018;
            deepRef.current.rotation.z = t * 0.012;
            deepRef.current.position.x += (targetX * 0.45 - deepRef.current.position.x) * 0.04;
            deepRef.current.position.y += (targetY * 0.45 - deepRef.current.position.y) * 0.04;
        }
    });

    return (
        <>
            <Points positions={particles.positions} colors={particles.colors} ref={pointsRef}>
                <PointMaterial
                    transparent
                    vertexColors
                    size={0.042}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.95}
                    blending={THREE.AdditiveBlending}
                />
            </Points>

            <Points positions={deepStars.positions} colors={deepStars.colors} ref={deepRef}>
                <PointMaterial
                    transparent
                    vertexColors
                    size={0.03}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.8}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
        </>
    );
}

function CenterCore() {
    const meshRef = useRef<THREE.Mesh>(null);
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.z = state.clock.getElapsedTime() * 0.2;
            meshRef.current.scale.setScalar(1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.05);
        }
    });

    return (
        <mesh ref={meshRef}>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshStandardMaterial
                color="#050a14"
                emissive="#C8ABE6"
                emissiveIntensity={0.65}
                metalness={0.9}
                roughness={0.1}
            />
            <pointLight intensity={2.2} color="#C8ABE6" />
        </mesh>
    );
}

export default function Hero3D() {
    const pointerRef = useRef({ x: 0, y: 0 });
    const isMobile = useSyncExternalStore(
        subscribeViewport,
        getIsMobileSnapshot,
        getServerSnapshot
    );

    useEffect(() => {
        const handlePointerMove = (e: PointerEvent) => {
            pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
        };
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        return () => window.removeEventListener("pointermove", handlePointerMove);
    }, []);

    return (
        <div className="fixed inset-0 z-0 bg-[#0A1828] overflow-hidden pointer-events-none">
            {/* Subtle Dark Classic Blue / Valentino / French Rose depth atmosphere */}
            <div
                className="absolute top-[-15%] right-[-10%] w-[52vw] h-[52vw] rounded-full blur-3xl opacity-35 pointer-events-none"
                style={{ background: "radial-gradient(circle, #38124A 0%, transparent 70%)" }}
            />
            <div
                className="absolute bottom-[-15%] left-[-10%] w-[45vw] h-[45vw] rounded-full blur-3xl opacity-15 pointer-events-none"
                style={{ background: "radial-gradient(circle, #C8ABE6 0%, transparent 70%)" }}
            />
            <div
                className="absolute top-[25%] left-[15%] w-[32vw] h-[32vw] rounded-full blur-3xl opacity-10 pointer-events-none"
                style={{ background: "radial-gradient(circle, #EC4186 0%, transparent 70%)" }}
            />

            <Canvas
                camera={{ position: [0, 0, 10], fov: 45 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, powerPreference: "high-performance" }}
            >
                <ambientLight intensity={0.25} />
                <pointLight position={[10, 10, 10]} intensity={1.1} color="#EC4186" />
                <pointLight position={[-10, -10, -10]} intensity={1.1} color="#C8ABE6" />

                {isMobile !== null && (
                    <ParticleRings
                        key={isMobile ? "mobile" : "desktop"}
                        pointerRef={pointerRef}
                        isMobile={isMobile}
                    />
                )}
                <CenterCore />
            </Canvas>
        </div>
    );
}
