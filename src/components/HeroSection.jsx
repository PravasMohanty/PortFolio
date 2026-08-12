import React, { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { SceneCanvas, HeroScene } from "./FloatingGeometry";

const HeroSection = ({ scrollToSection }) => {
    const contentRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        let rafId;
        const onScroll = () => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const y = window.scrollY;

                // Parallax — GPU-composited, no React re-render
                if (contentRef.current) {
                    contentRef.current.style.transform = `translate3d(0, ${y * 0.3}px, 0)`;
                }

                // Button fade
                if (buttonRef.current) {
                    const homeSection = document.getElementById("home");
                    if (homeSection) {
                        const rect = homeSection.getBoundingClientRect();
                        const scrolled = Math.min(Math.max(rect.top, -window.innerHeight), window.innerHeight);
                        const progress = 1 - Math.abs(scrolled / window.innerHeight);
                        buttonRef.current.style.opacity = progress;
                    }
                }
            });
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center relative overflow-hidden"
        >
            {/* Base ambient gradient */}
            <div
                className="absolute inset-0"
                style={{
                    background: `
                        radial-gradient(ellipse 80% 60% at 50% 40%, rgba(99, 102, 241, 0.08) 0%, transparent 70%),
                        radial-gradient(ellipse 60% 50% at 30% 60%, rgba(139, 92, 246, 0.06) 0%, transparent 60%),
                        radial-gradient(ellipse 50% 40% at 70% 30%, rgba(167, 139, 250, 0.04) 0%, transparent 50%),
                        linear-gradient(180deg, rgba(5, 5, 16, 0) 0%, rgba(5, 5, 16, 1) 100%)
                    `
                }}
            />

            {/* 3D Interactive Scene */}
            <SceneCanvas>
                <HeroScene />
            </SceneCanvas>

            {/* Content */}
            <div
                ref={contentRef}
                className="relative z-10 text-center px-4 will-change-transform"
            >
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 animate-fade-in tracking-tight">
                    <span className="gradient-text-hero shimmer-text">
                        Pravas Mohanty
                    </span>
                </h1>

                <p className="text-lg md:text-xl lg:text-2xl text-indigo-300/80 mb-10 animate-fade-in-delay font-light tracking-wide">
                    Full Stack Developer & AI Enthusiast
                </p>

                <button
                    ref={buttonRef}
                    onClick={() => scrollToSection("about")}
                    className="btn-glow group inline-flex items-center px-8 py-3.5
                        bg-gradient-to-r from-indigo-600 to-violet-600
                        hover:from-indigo-500 hover:to-violet-500
                        rounded-full transition-all duration-400 ease-out
                        hover:scale-105 text-white font-medium
                        shadow-lg shadow-indigo-500/20 hover:shadow-violet-500/30
                        animate-glow-pulse"
                >
                    Explore My Work
                    <ChevronDown
                        className="ml-2 group-hover:translate-y-1.5 transition-transform duration-300"
                        size={20}
                    />
                </button>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--clr-bg)] to-transparent z-5" />
        </section>
    );
};

export default HeroSection;