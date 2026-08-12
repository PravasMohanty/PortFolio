import React, { useRef, useEffect, useState } from 'react';
import SkillsGrid from './SkillsGrid';
import { SceneCanvas, AboutScene } from './FloatingGeometry';
import aboutData from '../data/about.json';

const AnimatedText = ({ children, delay = 0 }) => {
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
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.7s ease ${delay}s`,
            }}
        >
            {children}
        </div>
    );
};

const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative overflow-hidden">
            {/* Background ambient glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `
                        radial-gradient(ellipse 50% 40% at 20% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 70%),
                        radial-gradient(ellipse 40% 30% at 80% 30%, rgba(139, 92, 246, 0.04) 0%, transparent 60%)
                    `
                }}
            />

            {/* 3D Background */}
            <SceneCanvas>
                <AboutScene />
            </SceneCanvas>

            <div className="max-w-6xl mx-auto relative z-10">
                <AnimatedText>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 gradient-text tracking-tight">
                        About Me
                    </h2>
                    <div className="w-20 h-1 mx-auto mb-16 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 animate-glow-pulse" />
                </AnimatedText>

                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* About Me Content - Left Side */}
                    <div className="space-y-6">
                        {aboutData.paragraphs.map((paragraph, index) => (
                            <AnimatedText key={index} delay={0.1 + index * 0.1}>
                                <p className="text-lg text-indigo-200/80 leading-relaxed">
                                    {paragraph}
                                </p>
                            </AnimatedText>
                        ))}

                        <AnimatedText delay={0.4}>
                            <SkillsGrid />
                        </AnimatedText>
                    </div>

                    {/* Profile Image - Right Side */}
                    <AnimatedText delay={0.2}>
                        <div className="relative md:order-last order-first">
                            <div className="relative group">
                                {/* Animated gradient ring */}
                                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-violet-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-35 transition-all duration-700 animate-gradient" style={{ backgroundSize: '200% 200%' }} />

                                <div className="relative w-full max-w-md mx-auto glass-card rounded-2xl p-2 md:p-3">
                                    <img
                                        src="images/pvas.jpg"
                                        alt="PVAS"
                                        className="w-full h-auto rounded-xl"
                                    />
                                </div>
                            </div>

                            {/* Floating decorative elements */}
                            <div className="absolute -top-4 -right-4 w-8 h-8 bg-indigo-500/25 rounded-full animate-float-slow" />
                            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-violet-500/15 rounded-full animate-float" />
                            <div className="absolute top-1/2 -left-8 w-6 h-6 bg-purple-500/20 rounded-full animate-float-slow" style={{ animationDelay: '1s' }} />
                        </div>
                    </AnimatedText>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;