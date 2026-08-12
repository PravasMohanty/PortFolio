import React, { useRef, useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import projects from "../data/projects.json";
import { SceneCanvas, ProjectsScene } from "./FloatingGeometry";

const ProjectsSection = () => {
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
            id="projects"
            ref={sectionRef}
            className="py-24 px-4 relative overflow-hidden"
        >
            {/* Background ambient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `
                        radial-gradient(ellipse 60% 40% at 50% 20%, rgba(99, 102, 241, 0.04) 0%, transparent 70%),
                        radial-gradient(ellipse 40% 50% at 70% 80%, rgba(139, 92, 246, 0.03) 0%, transparent 60%)
                    `
                }}
            />

            {/* 3D Particle Field */}
            <SceneCanvas>
                <ProjectsScene />
            </SceneCanvas>

            <div className="max-w-6xl mx-auto relative z-10">
                <div
                    style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                        transition: 'all 0.7s ease',
                    }}
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 gradient-text tracking-tight">
                        My Projects
                    </h2>
                    <div className="w-20 h-1 mx-auto mb-16 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 animate-glow-pulse" />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            style={{
                                opacity: isVisible ? 1 : 0,
                                transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                                transition: `all 0.6s ease ${0.1 + index * 0.1}s`,
                            }}
                        >
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
