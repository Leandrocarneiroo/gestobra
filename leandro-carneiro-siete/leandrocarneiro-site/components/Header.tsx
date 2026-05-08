
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Sun, Moon } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Projetos', href: '#portfolio' },
    { name: 'Contato', href: '#contato' },
  ];

  const isDarkUI = theme === 'dark' || !isScrolled;

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 dark:bg-[#060e1c]/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#inicio" className="transition-transform hover:scale-105 active:scale-95">
            <Logo light={isDarkUI} />
          </a>

          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-xs font-bold tracking-[0.2em] uppercase font-mono hover:text-[#00c8ff] transition-colors ${isScrolled ? 'text-[#0a1628] dark:text-gray-200' : 'text-white/90'}`}
              >
                {link.name}
              </a>
            ))}
            
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-xl transition-all ${isScrolled ? 'bg-gray-100 dark:bg-white/10 text-[#0a1628] dark:text-white' : 'bg-white/10 text-white'} hover:scale-110 active:scale-90`}
              aria-label="Alternar tema"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <a 
              href="https://wa.me/5534991461770" 
              target="_blank" 
              className="btn-gradient text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg text-xs font-mono tracking-wider"
            >
              <Phone size={14} /> (34) 99146-1770
            </a>
          </nav>

          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-xl transition-all ${isScrolled ? 'text-[#0a1628] dark:text-white' : 'text-white'}`}
            >
              {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`${isScrolled ? 'text-[#0a1628] dark:text-white' : 'text-white'}`}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#060e1c] shadow-2xl absolute top-full left-0 w-full p-8 space-y-6 border-t border-gray-100 dark:border-white/5 animate-fadeIn">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className="block text-xl font-extrabold text-[#0a1628] dark:text-white hover:text-[#00c8ff] font-mono tracking-tight"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/5534991461770" 
            className="block w-full text-center btn-gradient text-white py-4 rounded-2xl font-bold shadow-lg text-lg font-mono"
          >
            Fale Conosco Agora
          </a>
        </div>
      )}
    </header>
  );
};
