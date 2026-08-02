"use client";

import { Suspense, useRef, useMemo, useCallback, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
    Float,
    Environment,
    Stars,
} from "@react-three/drei";
import {
    EffectComposer,
    Bloom,
    ChromaticAberration,
    Vignette,
} from "@react-three/postprocessing";
import * as THREE from "three";
import { BlendFunction } from "postprocessing";

// ============================================================
// DESIGN DECISION:
// A "neural network" constellation — particles connected by
// glowing lines, floating in a dark void. The scene reacts to
// mouse movement (parallax) and scroll (rotation). This creates
// an "AI brain" aesthetic that directly communicates Moses's
// AI engineering expertise. Post-processing bloom makes the
// connections glow, adding cinematic depth.
// ============================================================

/** Maximum particle count — capped for performance */
const PARTICLE_COUNT = 100;
const CONNECTION_DISTANCE = 2.5;

// ----------------------------------------------------------
// Neural Network Particle System (instanced for performance)
// ----------------------------------------------------------

function NeuralParticles() {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const linesRef = useRef<THREE.LineSegments>(null);
    const mouseRef = useRef({ x: 0, y: 0 });
    const scrollRef = useRef(0);

    // Generate particle positions and velocities once
    const { positions, velocities, scales } = useMemo(() => {
        const pos = new Float32Array(PARTICLE_COUNT * 3);
        const vel = new Float32Array(PARTICLE_COUNT * 3);
        const scl = new Float32Array(PARTICLE_COUNT);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            // Distribute in a sphere
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 3 + Math.random() * 4;

            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);

            // Subtle drift velocities
            vel[i * 3] = (Math.random() - 0.5) * 0.003;
            vel[i * 3 + 1] = (Math.random() - 0.5) * 0.003;
            vel[i * 3 + 2] = (Math.random() - 0.5) * 0.003;

            scl[i] = 0.02 + Math.random() * 0.04;
        }

        return { positions: pos, velocities: vel, scales: scl };
    }, []);

    // Pre-allocate connection line geometry
    const lineGeometry = useMemo(() => {
        const maxLines = PARTICLE_COUNT * 6; // max connections
        const geo = new THREE.BufferGeometry();
        const linePositions = new Float32Array(maxLines * 6); // 2 vertices per line, 3 coords each
        const lineColors = new Float32Array(maxLines * 6);
        geo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
        geo.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));
        geo.setDrawRange(0, 0);
        return geo;
    }, []);

    // Track mouse for parallax
    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };
        const handleScroll = () => {
            scrollRef.current = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        };
        window.addEventListener("mousemove", handleMove, { passive: true });
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const dummy = useMemo(() => new THREE.Object3D(), []);
    const tempColor = useMemo(() => new THREE.Color(), []);

    useFrame((state, delta) => {
        if (!meshRef.current || !linesRef.current) return;

        const time = state.clock.getElapsedTime();
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;

        // Update particle positions with drift + breathing
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            positions[i * 3] += velocities[i * 3];
            positions[i * 3 + 1] += velocities[i * 3 + 1];
            positions[i * 3 + 2] += velocities[i * 3 + 2];

            // Breathing oscillation
            const breath = Math.sin(time * 0.5 + i * 0.1) * 0.01;
            positions[i * 3] += breath;

            // Boundary: softly pull back toward origin sphere
            const x = positions[i * 3];
            const y = positions[i * 3 + 1];
            const z = positions[i * 3 + 2];
            const dist = Math.sqrt(x * x + y * y + z * z);
            if (dist > 7) {
                positions[i * 3] *= 0.999;
                positions[i * 3 + 1] *= 0.999;
                positions[i * 3 + 2] *= 0.999;
            }

            // Scale pulsing
            const s = scales[i] * (1 + Math.sin(time * 2 + i) * 0.3);

            dummy.position.set(
                positions[i * 3],
                positions[i * 3 + 1],
                positions[i * 3 + 2]
            );
            dummy.scale.setScalar(s);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        }
        meshRef.current.instanceMatrix.needsUpdate = true;

        // Build connection lines between nearby particles
        const linePos = lineGeometry.getAttribute("position") as THREE.BufferAttribute;
        const lineCol = lineGeometry.getAttribute("color") as THREE.BufferAttribute;
        let lineIndex = 0;

        for (let i = 0; i < PARTICLE_COUNT && lineIndex < PARTICLE_COUNT * 6; i++) {
            for (let j = i + 1; j < PARTICLE_COUNT && lineIndex < PARTICLE_COUNT * 6; j++) {
                const dx = positions[i * 3] - positions[j * 3];
                const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                const d = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (d < CONNECTION_DISTANCE) {
                    const alpha = 1 - d / CONNECTION_DISTANCE;

                    // Line start
                    linePos.array[lineIndex * 6] = positions[i * 3];
                    linePos.array[lineIndex * 6 + 1] = positions[i * 3 + 1];
                    linePos.array[lineIndex * 6 + 2] = positions[i * 3 + 2];
                    // Line end
                    linePos.array[lineIndex * 6 + 3] = positions[j * 3];
                    linePos.array[lineIndex * 6 + 4] = positions[j * 3 + 1];
                    linePos.array[lineIndex * 6 + 5] = positions[j * 3 + 2];

                    // Color with alpha fade
                    const isLight = document.documentElement.classList.contains("light");
                    if (isLight) {
                        tempColor.setRGB(0.00, 0.45, 0.60); // elegant tech blue for light
                    } else {
                        tempColor.setRGB(0.02, 0.71, 0.83); // #06B6D4 cyan for dark
                    }

                    lineCol.array[lineIndex * 6] = tempColor.r * alpha;
                    lineCol.array[lineIndex * 6 + 1] = tempColor.g * alpha;
                    lineCol.array[lineIndex * 6 + 2] = tempColor.b * alpha;
                    lineCol.array[lineIndex * 6 + 3] = tempColor.r * alpha * 0.5;
                    lineCol.array[lineIndex * 6 + 4] = tempColor.g * alpha * 0.5;
                    lineCol.array[lineIndex * 6 + 5] = tempColor.b * alpha * 0.5;

                    lineIndex++;
                }
            }
        }

        lineGeometry.setDrawRange(0, lineIndex * 2);
        linePos.needsUpdate = true;
        lineCol.needsUpdate = true;

        // Rotate entire scene group based on mouse + scroll
        const group = meshRef.current.parent;
        if (group) {
            group.rotation.y = THREE.MathUtils.lerp(
                group.rotation.y,
                mx * 0.3 + time * 0.05,
                0.02
            );
            group.rotation.x = THREE.MathUtils.lerp(
                group.rotation.x,
                my * 0.15 - scrollRef.current * 0.5,
                0.02
            );
        }
    });

    return (
        <group>
            {/* Instanced particle spheres */}
            <instancedMesh
                ref={meshRef}
                args={[undefined, undefined, PARTICLE_COUNT]}
                frustumCulled={false}
            >
                <sphereGeometry args={[1, 6, 6]} /> {/* optimized geometry */}
                <meshBasicMaterial
                    color="#06B6D4"
                    transparent
                    opacity={0.8}
                />
            </instancedMesh>

            {/* Connection lines */}
            <lineSegments ref={linesRef} geometry={lineGeometry}>
                <lineBasicMaterial
                    vertexColors
                    transparent
                    opacity={0.4}
                    blending={THREE.AdditiveBlending}
                />
            </lineSegments>
        </group>
    );
}

// ----------------------------------------------------------
// Floating Geometric Shapes — scroll-reactive accent pieces
// ----------------------------------------------------------

function FloatingShape({
    position,
    geometry,
    color,
    speed = 1,
    rotationSpeed = 0.5,
}: {
    position: [number, number, number];
    geometry: "icosahedron" | "octahedron" | "torus";
    color: string;
    speed?: number;
    rotationSpeed?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.x = t * rotationSpeed * 0.3;
        meshRef.current.rotation.y = t * rotationSpeed * 0.5;
        meshRef.current.position.y =
            position[1] + Math.sin(t * speed) * 0.5;
    });

    return (
        <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef} position={position}>
                {geometry === "icosahedron" && <icosahedronGeometry args={[0.4, 0]} />}
                {geometry === "octahedron" && <octahedronGeometry args={[0.35, 0]} />}
                {geometry === "torus" && <torusGeometry args={[0.3, 0.12, 8, 16]} />}
                <meshStandardMaterial
                    color={color}
                    transparent
                    opacity={0.15}
                    wireframe
                    emissive={color}
                    emissiveIntensity={0.3}
                />
            </mesh>
        </Float>
    );
}

// ----------------------------------------------------------
// Center Orb — glowing neural core
// ----------------------------------------------------------

function CenterOrb() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.getElapsedTime();
        const scale = 1 + Math.sin(t * 1.5) * 0.08;
        meshRef.current.scale.setScalar(scale);
        meshRef.current.rotation.y = t * 0.2;
    });

    return (
        <mesh ref={meshRef}>
            <icosahedronGeometry args={[0.8, 2]} />
            <meshStandardMaterial
                color="#4F46E5"
                transparent
                opacity={0.08}
                wireframe
                emissive="#4F46E5"
                emissiveIntensity={0.6}
            />
        </mesh>
    );
}

// ----------------------------------------------------------
// Post-processing effects
// ----------------------------------------------------------

function Effects() {
    return (
        <EffectComposer>
            <Bloom
                intensity={0.6}
                luminanceThreshold={0.2}
                luminanceSmoothing={0.9}
                mipmapBlur={false}
            />
            <Vignette
                offset={0.4}
                darkness={0.5}
                blendFunction={BlendFunction.NORMAL}
            />
        </EffectComposer>
    );
}

// ----------------------------------------------------------
// Adaptive camera that responds to viewport
// ----------------------------------------------------------

function AdaptiveCamera() {
    const { camera, size } = useThree();

    useEffect(() => {
        if (camera instanceof THREE.PerspectiveCamera) {
            camera.fov = size.width < 768 ? 75 : 60;
            camera.updateProjectionMatrix();
        }
    }, [camera, size]);

    return null;
}

// ----------------------------------------------------------
// Scene visibility — pause render when not in viewport
// ----------------------------------------------------------

function useCanvasVisibility(canvasRef: React.RefObject<HTMLDivElement | null>) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (!canvasRef.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => setVisible(entry.isIntersecting),
            { threshold: 0.1 }
        );
        observer.observe(canvasRef.current);
        return () => observer.disconnect();
    }, [canvasRef]);

    return visible;
}

// ----------------------------------------------------------
// Main exported HeroScene component
// ----------------------------------------------------------

export function HeroScene() {
    const containerRef = useRef<HTMLDivElement>(null);
    const visible = useCanvasVisibility(containerRef);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div
            ref={containerRef}
            style={{
                position: "absolute",
                inset: 0,
                zIndex: 0,
                pointerEvents: "none",
            }}
            aria-hidden="true"
        >
            <Canvas
                dpr={[1, 1.25]}
                camera={{ position: [0, 0, 10], fov: 60, near: 0.1, far: 50 }}
                frameloop={visible ? "always" : "never"}
                gl={{
                    antialias: false, // Performance improvement
                    alpha: true,
                    powerPreference: "high-performance",
                }}
                style={{ background: "transparent" }}
            >
                <AdaptiveCamera />

                {/* Lighting */}
                <ambientLight intensity={0.4} />
                <directionalLight position={[5, 5, 5]} intensity={0.5} />
                <pointLight position={[-3, 2, 4]} intensity={0.5} color="#06B6D4" />
                <pointLight position={[3, -2, -4]} intensity={0.4} color="#8B5CF6" />

                <Suspense fallback={null}>
                    {/* Stars background */}
                    <Stars
                        radius={30}
                        depth={50}
                        count={500}
                        factor={2}
                        saturation={0}
                        fade
                        speed={0.3}
                    />

                    {/* Neural network */}
                    <NeuralParticles />

                    {/* Center glowing orb */}
                    <CenterOrb />

                    {/* Floating geometric accents */}
                    <FloatingShape
                        position={[-5, 2, -3]}
                        geometry="icosahedron"
                        color="#8B5CF6"
                        speed={0.8}
                    />
                    <FloatingShape
                        position={[5, -1, -4]}
                        geometry="octahedron"
                        color="#06B6D4"
                        speed={1.0}
                    />
                    <FloatingShape
                        position={[-3, -3, -2]}
                        geometry="torus"
                        color="#3B82F6"
                        speed={0.6}
                    />
                    <FloatingShape
                        position={[4, 3, -5]}
                        geometry="icosahedron"
                        color="#10B981"
                        speed={0.9}
                    />

                    {/* Post-processing */}
                    <Effects />
                </Suspense>
            </Canvas>
        </div>
    );
}
