import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { Menu, X, Terminal, Sun, Moon } from 'lucide-react';
import { HapticPresets } from '../utils/haptics';

interface NavbarProps {
  onDoNotClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onDoNotClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check local storage or default to dark
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
        setIsOpen(false);
    }
  };

  const DoNotClickButton = () => (
    <button
      onClick={() => {
        setIsOpen(false);
        onDoNotClick();
      }}
      onPointerDown={HapticPresets.impact}
      className="px-4 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-sm shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:shadow-[0_0_25px_rgba(239,68,68,0.8)] hover:scale-105 transition-all duration-300 animate-pulse hover:animate-none whitespace-nowrap"
    >
      Dont click
    </button>
  );

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 pt-6 pb-4 px-6 md:px-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div
          className="flex items-center gap-2 font-bold text-header tracking-wider cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          onPointerDown={HapticPresets.click}
        >
            <Terminal size={20} className="text-primary" />
            <span>Shakthinathan</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            <DoNotClickButton />
            <ul className="flex gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    onPointerDown={HapticPresets.click}
                    className="text-secondary hover:text-header transition-colors duration-200 cursor-pointer"
                  >
                    <span className="text-primary">#</span>{link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Theme Toggle Desktop */}
          <button
            onClick={toggleTheme}
            onPointerDown={HapticPresets.click}
            className="text-secondary hover:text-primary transition-colors p-1"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle + Menu */}
        <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={toggleTheme}
              onPointerDown={HapticPresets.click}
              className="text-secondary hover:text-primary transition-colors"
            >
               {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              className="text-header"
              onClick={() => setIsOpen(!isOpen)}
              onPointerDown={HapticPresets.click}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-surface p-4 flex flex-col gap-4 shadow-lg items-start">
           <div className="mb-2">
             <DoNotClickButton />
           </div>
            {NAV_LINKS.map((link) => (
             <a
               key={link.name}
               href={link.href}
               onClick={(e) => handleScroll(e, link.href)}
               onPointerDown={HapticPresets.click}
               className="text-secondary hover:text-header transition-colors duration-200 block py-2 w-full"
             >
               <span className="text-primary">#</span>{link.name}
             </a>
           ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;