import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { Menu, X, Terminal, Sun, Moon } from 'lucide-react';

const Navbar: React.FC = () => {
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

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 pt-6 pb-4 px-6 md:px-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-header tracking-wider cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Terminal size={20} className="text-primary" />
            <span>Shakthinathan</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  onClick={(e) => handleScroll(e, link.href)}
                  className="text-secondary hover:text-header transition-colors duration-200 cursor-pointer"
                >
                  <span className="text-primary">#</span>{link.name}
                </a>
              </li>
            ))}
          </ul>
          
          {/* Theme Toggle Desktop */}
          <button 
            onClick={toggleTheme} 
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
              className="text-secondary hover:text-primary transition-colors"
            >
               {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              className="text-header"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-surface p-4 flex flex-col gap-4 shadow-lg">
           {NAV_LINKS.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              onClick={(e) => handleScroll(e, link.href)}
              className="text-secondary hover:text-header transition-colors duration-200 block py-2"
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