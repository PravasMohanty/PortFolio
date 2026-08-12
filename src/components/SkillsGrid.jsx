import React, { useRef, useEffect, useState } from 'react';
import skillsData from '../data/skills.json';

const SkillsGrid = () => {
    const skills = skillsData.skills;
    const containerRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={containerRef} className="flex flex-wrap gap-3 mt-8">
            {skills.map((skill, index) => (
                <span
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm font-medium
                        bg-indigo-900/20 border border-indigo-700/30
                        text-indigo-200 hover:text-white
                        hover:bg-indigo-600/20 hover:border-violet-500/40
                        hover:shadow-md hover:shadow-indigo-500/15
                        transition-all duration-300
                        hover:-translate-y-0.5"
                    style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(15px)',
                        transition: `all 0.4s ease ${index * 0.06}s`,
                    }}
                >
                    {skill}
                </span>
            ))}
        </div>
    );
};

export default SkillsGrid;
