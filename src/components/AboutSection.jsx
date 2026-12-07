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
                        radial-gradient(ellipse 50% 40% at 20% 50%, rgba(53, 180, 91, 0.045) 0%, transparent 70%),
                        radial-gradient(ellipse 40% 30% at 80% 30%, rgba(31, 112, 62, 0.035) 0%, transparent 60%)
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
                                <div className="profile-green-glow absolute -inset-1 rounded-xl" />

                                <div className="relative w-full max-w-md mx-auto glass-card rounded-2xl p-2 md:p-3">
                                    <img
                                        src="images/pvas.jpg"
                                        alt="PVAS"
                                        className="w-full h-auto rounded-xl"
                                    />
                                </div>
                            </div>

                        </div>
                    </AnimatedText>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;