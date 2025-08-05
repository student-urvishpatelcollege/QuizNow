import React, { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaLightbulb, FaCrown, FaListOl, FaQuestionCircle } from 'react-icons/fa';

const navItems = [
    { label: 'Trivia', icon: <FaQuestionCircle /> },
    { label: 'Quiz', icon: <FaListOl /> },
    { label: 'Leaderboard', icon: <FaCrown /> },
];

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState('');
    const [scrolled, setScrolled] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`w-full fixed top-0 z-50 transition-all ${scrolled ? 'shadow-md bg-purple-800' : 'bg-gradient-to-r from-purple-700 to-purple-900'
                } text-white`}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                {/* Logo */}
                <div className="flex items-center gap-2 text-2xl font-extrabold tracking-wide">
                    <FaLightbulb className="text-yellow-300" />
                    <span>
                        <span className="text-yellow-300">Quiz</span>
                        <span className="text-white">Now</span>
                    </span>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <div className="flex gap-6">
                        {navItems.map((item) => (
                            <span
                                key={item.label}
                                onClick={() => setActive(item.label)}
                                className={`flex items-center gap-2 cursor-pointer transition duration-300 ${active === item.label ? 'text-yellow-300' : 'hover:text-yellow-300'
                                    }`}
                            >
                                {item.icon}
                                {item.label}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-4">
                        <button className="hover:text-yellow-300 transition duration-300">Login</button>
                        <button className="bg-white text-purple-700 px-5 py-1.5 rounded-full font-semibold hover:bg-yellow-300 hover:text-black transition duration-300">
                            Registration
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={toggleMenu} className="text-2xl focus:outline-none">
                        {isOpen ? <HiX /> : <HiMenuAlt3 />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-purple-800 text-white px-6 pb-4 space-y-4">
                    {navItems.map((item) => (
                        <div
                            key={item.label}
                            onClick={() => {
                                setActive(item.label);
                                setIsOpen(false);
                            }}
                            className={`flex items-center gap-2 cursor-pointer transition duration-300 ${active === item.label ? 'text-yellow-300' : 'hover:text-yellow-300'
                                }`}
                        >
                            {item.icon}
                            {item.label}
                        </div>
                    ))}
                    <div className="pt-3 space-y-2">
                        <button className="block w-full text-left hover:text-yellow-300">Login</button>
                        <button className="w-full bg-white text-purple-700 px-4 py-2 rounded-full font-semibold hover:bg-yellow-300 hover:text-black transition duration-300">
                            Registration
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
