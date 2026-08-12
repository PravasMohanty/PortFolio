import React from 'react';
import SocialLink from './SocialLink';
import { Github, Linkedin, Code, Mail } from 'lucide-react';

const SocialLinks = () => {
    const socialData = [
        {
            href: import.meta.env.VITE_GITHUB,
            icon: Github,
            title: "GitHub",
            description: "Check out my repositories"
        },
        {
            href: import.meta.env.VITE_LINKEDIN,
            icon: Linkedin,
            title: "LinkedIn",
            description: "Professional network"
        },
        {
            href: import.meta.env.VITE_LEETCODE,
            icon: Code,
            title: "LeetCode",
            description: "Coding challenges & solutions"
        }
    ];

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold text-indigo-200 mb-6">Connect with me</h3>
            <div className="space-y-4">
                {socialData.map((social, index) => (
                    <SocialLink key={index} {...social} index={index} />
                ))}

                {/* Email card */}
                <div className="flex items-center gap-4 p-4 glass-card rounded-xl">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                        <Mail size={20} className="text-indigo-400" />
                    </div>
                    <div>
                        <h4 className="font-medium text-indigo-200 text-sm">Email</h4>
                        <p className="text-xs text-indigo-400/60">{import.meta.env.VITE_EMAIL}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SocialLinks;
