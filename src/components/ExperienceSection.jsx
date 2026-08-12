import React, { useRef, useEffect, useState } from 'react';
import experienceData from '../data/experience.json';

const AnimatedItem = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
                transition: `all 0.6s ease ${delay}s`,
                willChange: 'transform, opacity',
            }}
        >
            {children}
        </div>
    );
};

const ExperienceCard = ({ experience, index }) => {
    return (
        <div className="relative pl-8 md:pl-12 pb-12 last:pb-0 group">
            {/* Timeline line */}
            <div
                className="absolute left-0 md:left-4 top-2 bottom-0 w-px"
                style={{
                    background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.4) 0%, rgba(139, 92, 246, 0.1) 100%)',
                }}
            />

            {/* Timeline dot */}
            <div className="absolute left-[-5px] md:left-[11px] top-2 w-[11px] h-[11px] rounded-full border-2 border-indigo-500 bg-[var(--clr-bg)] z-10 group-hover:border-violet-400 group-hover:shadow-[0_0_12px_rgba(99,102,241,0.5)] transition-all duration-300" />

            {/* Card */}
            <AnimatedItem delay={0.1 + index * 0.15}>
                <div className="glass-card rounded-2xl p-6 md:p-8 gradient-border hover:shadow-[var(--shadow-card-hover)] transition-all duration-500">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                        <div>
                            <h3 className="text-xl md:text-2xl font-semibold text-white">
                                {experience.role}
                            </h3>
                            <p className="text-indigo-400 font-medium mt-1">
                                {experience.company}
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 whitespace-nowrap self-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                            {experience.duration}
                        </span>
                    </div>

                    {/* Description */}
                    <p className="text-indigo-200/70 leading-relaxed mb-5">
                        {experience.description}
                    </p>

                    {/* Highlights */}
                    {experience.highlights && experience.highlights.length > 0 && (
                        <ul className="space-y-2.5">
                            {experience.highlights.map((highlight, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-indigo-200/60">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 shrink-0" />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </AnimatedItem>
        </div>
    );
};

const ExperienceSection = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="experience"
            ref={sectionRef}
            className="py-24 px-4 relative overflow-hidden"
        >
            {/* Background ambient glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `
                        radial-gradient(ellipse 50% 40% at 30% 40%, rgba(99, 102, 241, 0.04) 0%, transparent 70%),
                        radial-gradient(ellipse 40% 30% at 70% 60%, rgba(139, 92, 246, 0.03) 0%, transparent 60%)
                    `
                }}
            />

            <div className="max-w-4xl mx-auto relative z-10">
                <div
                    style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
                        transition: 'all 0.7s ease',
                    }}
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 gradient-text tracking-tight">
                        Experience
                    </h2>
                    <div className="w-20 h-1 mx-auto mb-16 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 animate-glow-pulse" />
                </div>

                {/* Timeline */}
                <div className="relative">
                    {experienceData.map((experience, index) => (
                        <ExperienceCard
                            key={index}
                            experience={experience}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
