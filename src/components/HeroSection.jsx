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
            <div className="hero-backdrop absolute inset-0" />

            {/* 3D Interactive Scene */}
            <SceneCanvas>
                <HeroScene />
            </SceneCanvas>

            {/* Content */}
            <div
                ref={contentRef}
                className="relative z-10 text-center px-4 will-change-transform"
            >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in tracking-tight">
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
                        rounded-sm transition-all duration-300 ease-out
                        text-white font-medium"
                >
                    Explore My Work
                    <ChevronDown
                        className="ml-2 group-hover:translate-y-1.5 transition-transform duration-300"
                        size={20}
                    />
                </button>
            </div>

        </section>
    );
};

export default HeroSection;