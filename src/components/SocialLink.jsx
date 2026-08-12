import React from 'react';

const SocialLink = ({ href, icon: Icon, title, description, index = 0 }) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-4 glass-card rounded-xl gradient-border
                hover:-translate-y-1 transition-all duration-300"
        >
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center
                group-hover:bg-violet-500/15 transition-colors duration-300">
                <Icon size={20} className="text-indigo-400 group-hover:text-violet-300 transition-colors duration-300" />
            </div>
            <div>
                <h4 className="font-medium text-indigo-200 group-hover:text-white text-sm transition-colors duration-300">
                    {title}
                </h4>
                <p className="text-xs text-indigo-400/60">{description}</p>
            </div>
            <span className="ml-auto text-indigo-500/40 group-hover:text-violet-400/60 group-hover:translate-x-1 transition-all duration-300">
                →
            </span>
        </a>
    );
};

export default SocialLink;
