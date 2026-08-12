import React, { useRef, useState } from "react";

const ProjectCard = ({ project }) => {
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setTilt({
            x: (y - 0.5) * -10,
            y: (x - 0.5) * 10,
        });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
        setIsHovered(false);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            className="group relative glass-card rounded-2xl p-6 gradient-border cursor-default"
            style={{
                transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${isHovered ? 'translateY(-8px)' : 'translateY(0)'}`,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
        >
            {/* Hover glow halo */}
            <div
                className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"
                style={{
                    background: 'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.15), transparent 70%)',
                }}
            />

            {/* Project Image */}
            <div className="w-full h-48 rounded-xl mb-5 overflow-hidden relative">
                {/* Skeleton shimmer */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 via-indigo-800/30 to-indigo-900/20 animate-shimmer rounded-xl" />

                <img
                    src={project?.image || "/api/placeholder/400/300"}
                    alt={project?.projectName || "Project"}
                    className="relative w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                        e.target.style.display = 'none';
                    }}
                />
            </div>

            {/* Project Title */}
            <h3 className="text-xl font-semibold mb-2 text-indigo-200 group-hover:text-white transition-colors duration-300">
                {project?.projectName || "Project Title"}
            </h3>

            {/* Project Description */}
            <p className="text-indigo-300/60 text-sm mb-5 leading-relaxed line-clamp-3">
                {project?.description || "A brief description of this amazing project that showcases cutting-edge technology and innovative solutions."}
            </p>

            {/* Footer with Link */}
            <div className="flex justify-end items-center">
                <a
                    href={project?.hyperlink || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium
                        text-indigo-400 hover:text-violet-300
                        transition-all duration-300 group/link
                        cursor-pointer relative z-10"
                >
                    View Project
                    <span className="inline-block group-hover/link:translate-x-1 transition-transform duration-300">
                        →
                    </span>
                </a>
            </div>
        </div>
    );
};

export default ProjectCard;