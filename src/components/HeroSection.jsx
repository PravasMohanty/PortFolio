import React, { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Braces, ChevronDown } from "lucide-react";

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
                    contentRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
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
        <section id="home" className="hero-section relative overflow-hidden">
            <div className="hero-backdrop absolute inset-0" aria-hidden="true" />
            <div className="hero-ambient hero-ambient--left" aria-hidden="true" />
            <div className="hero-ambient hero-ambient--right" aria-hidden="true" />

            <div ref={contentRef} className="hero-layout relative z-10 will-change-transform">
                <div className="hero-copy">
                    <p className="hero-kicker">
                        <span className="hero-live-dot" />
                        Full-stack engineer <span className="hero-kicker-separator">/</span> AI systems
                    </p>

                    <h1 className="hero-title animate-fade-in">
                        Pravas<br />
                        <span>Mohanty<span className="hero-title-period">.</span></span>
                    </h1>

                    <p className="hero-description animate-fade-in-delay">
                        Full Stack Developer & AI Enthusiast
                    </p>
                    <p className="hero-supporting-copy">
                        I build dependable software and intelligent systems, from the first API call to production.
                    </p>

                    <div className="hero-actions">
                        <button
                            ref={buttonRef}
                            onClick={() => scrollToSection("projects")}
                            className="hero-primary-action group"
                        >
                            Explore my work
                            <ArrowUpRight size={17} aria-hidden="true" />
                        </button>
                        <button
                            onClick={() => scrollToSection("about")}
                            className="hero-secondary-action"
                        >
                            About me <ArrowDown size={15} aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <div className="hero-monitor" aria-label="System status visual">
                    <div className="monitor-topline">
                        <span><span className="monitor-led" /> NODE_01 / ONLINE</span>
                        <span>37.7749 N / 122.4194 W</span>
                    </div>

                    <div className="monitor-graphic" aria-hidden="true">
                        <div className="monitor-crosshair monitor-crosshair--horizontal" />
                        <div className="monitor-crosshair monitor-crosshair--vertical" />
                        <div className="monitor-ring monitor-ring--outer" />
                        <div className="monitor-ring monitor-ring--middle" />
                        <div className="monitor-ring monitor-ring--inner" />
                        <div className="monitor-sweep" />
                        <div className="monitor-core"><Braces size={36} strokeWidth={1.3} /></div>
                        <span className="monitor-point monitor-point--one" />
                        <span className="monitor-point monitor-point--two" />
                        <span className="monitor-point monitor-point--three" />
                        <span className="monitor-coordinates">SYS // 0x7E4A</span>
                        <span className="monitor-coordinate-bottom">LATENCY 12ms</span>
                    </div>

                    <div className="monitor-footer">
                        <span>BUILDING SYSTEMS THAT THINK</span>
                        <span className="monitor-waveform" aria-hidden="true">
                            {Array.from({ length: 22 }, (_, index) => <i key={index} />)}
                        </span>
                        <span>EST. 2024</span>
                    </div>
                </div>
            </div>

            <div className="hero-bottomline">
                <span><span className="hero-bottom-index">01</span> / INTRODUCTION</span>
                <span className="hero-scroll-cue">SCROLL TO EXPLORE <ChevronDown size={14} /></span>
            </div>
        </section>
    );
};

export default HeroSection;