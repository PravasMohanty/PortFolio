import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ═══════════════════════════════════════════════
   MOUSE TRACKER HOOK
   ═══════════════════════════════════════════════ */
const useMousePosition = () => {
    const mouse = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return mouse;
};

/* ═══════════════════════════════════════════════
   HERO — WIREFRAME ICOSAHEDRON
   ═══════════════════════════════════════════════ */
const WireframeIcosahedron = ({ mouse }) => {
    const meshRef = useRef();
    const targetRotation = useRef({ x: 0, y: 0 });

    useFrame((state, delta) => {
        if (!meshRef.current) return;
        const t = state.clock.elapsedTime;

        // Constant rotation
        meshRef.current.rotation.x += delta * 0.08;
        meshRef.current.rotation.y += delta * 0.12;

        // Mouse influence — subtle tilt
        targetRotation.current.x = mouse.current.y * 0.3;
        targetRotation.current.y = mouse.current.x * 0.3;

        meshRef.current.rotation.x += (targetRotation.current.x - meshRef.current.rotation.x) * 0.02;
        meshRef.current.rotation.y += (targetRotation.current.y - meshRef.current.rotation.y) * 0.02;

        // Subtle breathing scale
        meshRef.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.05);
    });

    return (
        <mesh ref={meshRef} position={[0, 0, 0]}>
            <icosahedronGeometry args={[2.2, 1]} />
            <meshBasicMaterial
                color="#62e58c"
                wireframe
                transparent
                opacity={0.18}
            />
        </mesh>
    );
};

/* ═══════════════════════════════════════════════
   HERO — ORBITING TORUS KNOTS
   ═══════════════════════════════════════════════ */
const OrbitingShape = ({ mouse, radius, speed, offset, size, color }) => {
    const meshRef = useRef();

    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.elapsedTime * speed + offset;

        // Orbit path
        meshRef.current.position.x = Math.cos(t) * radius + mouse.current.x * 0.5;
        meshRef.current.position.y = Math.sin(t * 0.7) * (radius * 0.6) + mouse.current.y * 0.3;
        meshRef.current.position.z = Math.sin(t) * (radius * 0.4);

        // Self rotation
        meshRef.current.rotation.x += 0.01;
        meshRef.current.rotation.z += 0.015;
    });

    return (
        <mesh ref={meshRef}>
            <torusKnotGeometry args={[size, size * 0.3, 32, 6, 2, 3]} />
            <meshBasicMaterial color={color} wireframe transparent opacity={0.12} />
        </mesh>
    );
};

/* ═══════════════════════════════════════════════
   HERO — FLOATING PARTICLES
   ═══════════════════════════════════════════════ */
const HeroParticles = ({ mouse, count = 60 }) => {
    const pointsRef = useRef();

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 10;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
        }
        return pos;
    }, [count]);

    const initialPositions = useMemo(() => new Float32Array(positions), [positions]);

    useFrame((state) => {
        if (!pointsRef.current) return;
        const t = state.clock.elapsedTime;
        const posArr = pointsRef.current.geometry.attributes.position.array;

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            posArr[i3] = initialPositions[i3] + Math.sin(t * 0.3 + i * 0.5) * 0.3 + mouse.current.x * 0.2;
            posArr[i3 + 1] = initialPositions[i3 + 1] + Math.cos(t * 0.4 + i * 0.3) * 0.3 + mouse.current.y * 0.2;
            posArr[i3 + 2] = initialPositions[i3 + 2] + Math.sin(t * 0.2 + i * 0.7) * 0.2;
        }
        pointsRef.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    array={positions}
                    count={count}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                color="#62e58c"
                size={0.04}
                transparent
                opacity={0.5}
                sizeAttenuation
            />
        </points>
    );
};

/* ═══════════════════════════════════════════════
   HERO SCENE
   ═══════════════════════════════════════════════ */
const HeroScene = ({ mouse }) => {
    return (
        <>
            <WireframeIcosahedron mouse={mouse} />
            <OrbitingShape mouse={mouse} radius={3.5} speed={0.3} offset={0} size={0.35} color="#62e58c" />
            <OrbitingShape mouse={mouse} radius={4} speed={0.25} offset={Math.PI} size={0.25} color="#31c967" />
            <OrbitingShape mouse={mouse} radius={3} speed={0.35} offset={Math.PI / 2} size={0.2} color="#3caa62" />
            <HeroParticles mouse={mouse} count={40} />
        </>
    );
};

/* ═══════════════════════════════════════════════
   ABOUT — ORBITING GEOMETRIC SHAPES
   ═══════════════════════════════════════════════ */
const GeometricShape = ({ mouse, geometry, position, rotationSpeed, color, opacity = 0.15 }) => {
    const meshRef = useRef();

    useFrame((state, delta) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.x += delta * rotationSpeed.x;
        meshRef.current.rotation.y += delta * rotationSpeed.y;
        meshRef.current.rotation.z += delta * rotationSpeed.z;

        // Float animation
        const t = state.clock.elapsedTime;
        meshRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.3;

        // Mouse repel
        meshRef.current.position.x = position[0] + mouse.current.x * 0.4;
    });

    return (
        <mesh ref={meshRef} position={position}>
            {geometry}
            <meshBasicMaterial color={color} wireframe transparent opacity={opacity} />
        </mesh>
    );
};

const AboutScene = ({ mouse }) => {
    return (
        <>
            <GeometricShape
                mouse={mouse}
                geometry={<octahedronGeometry args={[1, 0]} />}
                position={[2, 0, 0]}
                rotationSpeed={{ x: 0.2, y: 0.3, z: 0.1 }}
                color="#31c967"
                opacity={0.12}
            />
            <GeometricShape
                mouse={mouse}
                geometry={<tetrahedronGeometry args={[0.7, 0]} />}
                position={[-2, 1, -1]}
                rotationSpeed={{ x: 0.15, y: 0.25, z: 0.2 }}
                color="#62e58c"
                opacity={0.1}
            />
            <GeometricShape
                mouse={mouse}
                geometry={<dodecahedronGeometry args={[0.6, 0]} />}
                position={[1.5, -1.5, 0.5]}
                rotationSpeed={{ x: 0.1, y: 0.2, z: 0.15 }}
                color="#3caa62"
                opacity={0.08}
            />
        </>
    );
};

/* ═══════════════════════════════════════════════
   PROJECTS — DRIFTING PARTICLE FIELD
   ═══════════════════════════════════════════════ */
const ParticleField = ({ mouse, count = 120 }) => {
    const pointsRef = useRef();

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 16;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
        }
        return pos;
    }, [count]);

    const initialPositions = useMemo(() => new Float32Array(positions), [positions]);

    useFrame((state) => {
        if (!pointsRef.current) return;
        const t = state.clock.elapsedTime;
        const posArr = pointsRef.current.geometry.attributes.position.array;

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            const mx = mouse.current.x;
            const my = mouse.current.y;

            posArr[i3] = initialPositions[i3] + Math.sin(t * 0.15 + i * 0.4) * 0.5 + mx * 0.3;
            posArr[i3 + 1] = initialPositions[i3 + 1] + Math.cos(t * 0.2 + i * 0.3) * 0.4 + my * 0.2;
            posArr[i3 + 2] = initialPositions[i3 + 2] + Math.sin(t * 0.1 + i * 0.5) * 0.3;
        }
        pointsRef.current.geometry.attributes.position.needsUpdate = true;

        // Slow rotation of the entire field
        pointsRef.current.rotation.y += 0.0005;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    array={positions}
                    count={count}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                color="#62e58c"
                size={0.025}
                transparent
                opacity={0.4}
                sizeAttenuation
            />
        </points>
    );
};

const ProjectsScene = ({ mouse }) => {
    return <ParticleField mouse={mouse} count={80} />;
};

/* ═══════════════════════════════════════════════
   CONTACT — MORPHING WIREFRAME SPHERE
   ═══════════════════════════════════════════════ */
const MorphingSphere = ({ mouse }) => {
    const meshRef = useRef();
    const geometryRef = useRef();
    const originalPositions = useRef(null);

    useEffect(() => {
        if (geometryRef.current) {
            originalPositions.current = new Float32Array(
                geometryRef.current.attributes.position.array
            );
        }
    }, []);

    useFrame((state) => {
        if (!meshRef.current || !geometryRef.current || !originalPositions.current) return;
        const t = state.clock.elapsedTime;
        const posArr = geometryRef.current.attributes.position.array;
        const orig = originalPositions.current;

        for (let i = 0; i < posArr.length; i += 3) {
            const ox = orig[i];
            const oy = orig[i + 1];
            const oz = orig[i + 2];

            // Displacement based on position and time
            const noise = Math.sin(ox * 2 + t * 0.5) * Math.cos(oy * 2 + t * 0.3) * 0.15;
            const mouseInfluence = mouse.current.x * ox * 0.05 + mouse.current.y * oy * 0.05;

            const scale = 1 + noise + mouseInfluence;
            posArr[i] = ox * scale;
            posArr[i + 1] = oy * scale;
            posArr[i + 2] = oz * scale;
        }

        geometryRef.current.attributes.position.needsUpdate = true;
        geometryRef.current.computeVertexNormals();

        // Constant rotation
        meshRef.current.rotation.x += 0.003;
        meshRef.current.rotation.y += 0.005;
    });

    return (
        <mesh ref={meshRef} position={[0, 0, 0]}>
            <sphereGeometry ref={geometryRef} args={[1.8, 32, 32]} />
            <meshBasicMaterial
                color="#62e58c"
                wireframe
                transparent
                opacity={0.1}
            />
        </mesh>
    );
};

const ContactScene = ({ mouse }) => {
    return (
        <>
            <MorphingSphere mouse={mouse} />
            <HeroParticles mouse={mouse} count={40} />
        </>
    );
};

/* ═══════════════════════════════════════════════
   CANVAS WRAPPER — Shared R3F Canvas with
   visibility-based rendering for performance
   ═══════════════════════════════════════════════ */
const SceneCanvas = ({ children, className = '' }) => {
    const mouse = useMousePosition();
    const containerRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { rootMargin: '100px' }  // start rendering slightly before it enters view
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={containerRef} className={`three-canvas-container ${className}`}>
            <Canvas
                camera={{ position: [0, 0, 6], fov: 55 }}
                dpr={[1, 1.5]}
                frameloop={isVisible ? 'always' : 'never'}
                gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.5} />
                {React.Children.map(children, (child) =>
                    React.isValidElement(child)
                        ? React.cloneElement(child, { mouse })
                        : child
                )}
            </Canvas>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   EXPORTS
   ═══════════════════════════════════════════════ */
export { SceneCanvas, HeroScene, AboutScene, ProjectsScene, ContactScene };
