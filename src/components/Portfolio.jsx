import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';

import Navigation from './Navigation';
import HeroSection from './HeroSection';

// Lazy-load below-the-fold sections so their Three.js canvases
// don't initialise until the user actually scrolls near them
const AboutSection = lazy(() => import('./AboutSection'));
const ExperienceSection = lazy(() => import('./ExperienceSection'));
const ProjectsSection = lazy(() => import('./ProjectsSection'));
const ContactSection = lazy(() => import('./ContactSection'));
const Footer = lazy(() => import('./Footer'));

// Minimal loading placeholder that matches the dark theme
const SectionFallback = () => (
    <div className="min-h-[60vh]" />
);

// Main Portfolio Component
const Portfolio = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const cursorGlowRef = useRef(null);

    // Cursor glow follower
    useEffect(() => {
        const glow = cursorGlowRef.current;
        if (!glow) return;

        let rafId;
        const handleMouseMove = (e) => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                glow.style.left = e.clientX + 'px';
                glow.style.top = e.clientY + 'px';
                glow.style.opacity = '1';
            });
        };

        const handleMouseLeave = () => {
            glow.style.opacity = '0';
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(rafId);
        };
    }, []);

    // Active section detection — handles lazy-loaded sections
    // that aren't in the DOM on initial mount
    useEffect(() => {
        const sectionIds = ['home', 'about', 'experience', 'projects', 'contact'];
        const observed = new Set();

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.3 }
        );

        // Try to observe any sections currently in the DOM
        const tryObserve = () => {
            sectionIds.forEach((id) => {
                if (observed.has(id)) return;
                const el = document.getElementById(id);
                if (el) {
                    sectionObserver.observe(el);
                    observed.add(id);
                }
            });
        };

        tryObserve();

        // Watch for lazy-loaded sections appearing in the DOM
        const mutationObserver = new MutationObserver(() => {
            if (observed.size < sectionIds.length) {
                tryObserve();
            } else {
                mutationObserver.disconnect(); // all found, stop watching
            }
        });

        mutationObserver.observe(document.body, {
            childList: true,
            subtree: true,
        });

        return () => {
            sectionObserver.disconnect();
            mutationObserver.disconnect();
        };
    }, []);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
    };

    return (
        <div className="min-h-screen bg-[var(--clr-bg)] text-[#c7d2fe] overflow-x-hidden" style={{ fontFamily: 'var(--font-primary)' }}>
            {/* Cursor glow follower */}
            <div ref={cursorGlowRef} className="cursor-glow hidden md:block" style={{ opacity: 0 }} />

            {/* Subtle noise overlay for depth */}
            <div className="noise-overlay" />

            <Navigation
                isMenuOpen={isMenuOpen}
                setIsMenuOpen={setIsMenuOpen}
                scrollToSection={scrollToSection}
                activeSection={activeSection}
            />

            <HeroSection
                scrollToSection={scrollToSection}
            />

            <Suspense fallback={<SectionFallback />}>
                <div className="section-divider" />
                <AboutSection />

                <div className="section-divider" />
                <ExperienceSection />

                <div className="section-divider" />
                <ProjectsSection />

                <div className="section-divider" />
                <ContactSection />

                <Footer />
            </Suspense>
        </div>
    );
};

export default Portfolio;