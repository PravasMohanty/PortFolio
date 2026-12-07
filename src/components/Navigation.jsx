import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = ({ isMenuOpen, setIsMenuOpen, scrollToSection, activeSection }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = ['Home', 'About', 'Experience', 'Projects', 'Contact', 'Play'];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-500 ${
                scrolled
                    ? 'glass shadow-lg shadow-indigo-900/10'
                    : 'bg-transparent'
            }`}
            style={{
                borderBottom: scrolled
                    ? '1px solid rgba(98, 229, 140, 0.12)'
                    : '1px solid transparent',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <button
                        onClick={() => scrollToSection('home')}
                        className="text-2xl font-bold gradient-text-hero shimmer-text cursor-pointer bg-transparent border-none"
                    >
                        Portfolio
                    </button>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => {
                            const sectionId = item.toLowerCase();
                            const isActive = activeSection === sectionId;

                            return (
                                <button
                                    key={item}
                                    id={`nav-${sectionId}`}
                                    onClick={() => scrollToSection(sectionId)}
                                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                                        isActive
                                            ? 'text-white bg-indigo-500/10'
                                            : 'text-indigo-200/70 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    {item}
                                    {/* Active indicator */}
                                    <span
                                        className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 ${
                                            isActive
                                                ? 'w-6 bg-gradient-to-r from-indigo-500 to-violet-500'
                                                : 'w-0'
                                        }`}
                                    />
                                </button>
                            );
                        })}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg text-indigo-300 hover:text-white hover:bg-white/5 transition-all duration-300"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-400 ease-out overflow-hidden ${
                    isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="glass-subtle mx-4 mb-4 rounded-xl p-2 space-y-1">
                    {navItems.map((item) => {
                        const sectionId = item.toLowerCase();
                        const isActive = activeSection === sectionId;

                        return (
                            <button
                                key={item}
                                onClick={() => {
                                    scrollToSection(sectionId);
                                    setIsMenuOpen(false);
                                }}
                                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                                    isActive
                                        ? 'text-white bg-indigo-500/15'
                                        : 'text-indigo-200/70 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                {item}
                            </button>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
};

export default Navigation;