import React, { useState, useEffect, lazy, Suspense } from 'react';

import Navigation from './Navigation';
import HeroSection from './HeroSection';

// Lazy-load below-the-fold sections so their Three.js canvases
// don't initialise until the user actually scrolls near them
const AboutSection = lazy(() => import('./AboutSection'));
const ExperienceSection = lazy(() => import('./ExperienceSection'));
const ProjectsSection = lazy(() => import('./ProjectsSection'));
const ContactSection = lazy(() => import('./ContactSection'));
const SnakeGame = lazy(() => import('./SnakeGame'));
const Footer = lazy(() => import('./Footer'));

// Minimal loading placeholder that matches the dark theme
const SectionFallback = () => (
    <div className="min-h-[60vh]" />
);

// Main Portfolio Component
const Portfolio = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    // Active section detection — handles lazy-loaded sections
    // that aren't in the DOM on initial mount
    useEffect(() => {
        const sectionIds = ['home', 'about', 'experience', 'projects', 'contact', 'play'];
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
        <div className="portfolio-shell min-h-screen bg-[var(--clr-bg)] text-[var(--clr-text)] overflow-x-hidden" style={{ fontFamily: 'var(--font-primary)' }}>
            <div className="ambient-code" aria-hidden="true">
                {Array.from({ length: 6 }, (_, column) => (
                    <div className="ambient-code-stream" key={column} style={{ animationDelay: `${column * -6}s` }}>
                        {Array.from({ length: 12 }, (_, line) => (
                            <span key={line}>
                                {['0x4f2a // route: /home', 'const signal = await connect()', '01001110 01000101 01010100', 'if (access) { return data; }', ':: packet accepted / 200 ::'][((column + line) % 5)]}
                            </span>
                        ))}
                    </div>
                ))}
            </div>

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

                <SnakeGame />

                <Footer />
            </Suspense>
        </div>
    );
};

export default Portfolio;