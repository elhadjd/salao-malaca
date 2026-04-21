// src/components/Header.tsx
import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

interface HeaderProps {
    isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

    const navItems: string[] = ['Início', 'Serviços', 'Cabelo', 'Manicure', 'Galeria', 'Contato'];

    const scrollToSection = (section: string): void => {
        const element = document.getElementById(section.toLowerCase());
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
            }`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('início')}>
                    <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500" />
                    <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
                        ESPAÇO MALACA
                    </span>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-6 lg:space-x-8">
                    {navItems.map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item)}
                            className="text-gray-700 hover:text-rose-500 font-medium transition-colors text-sm lg:text-base"
                        >
                            {item}
                        </button>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden animate-fade-in">
                        {navItems.map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item)}
                                className="block w-full text-left px-6 py-4 text-gray-700 hover:bg-rose-50 hover:text-rose-500 transition-colors border-b border-gray-100"
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;