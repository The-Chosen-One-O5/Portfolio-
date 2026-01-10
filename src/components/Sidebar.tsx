import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <div className="fixed top-0 left-4 h-screen hidden lg:flex flex-col justify-between items-center z-40 w-8">
      {/* Top Line decoration */}
      <div className="h-[200px] w-[1px] bg-secondary opacity-50"></div>
      
      <div className="flex flex-col gap-4 bg-background py-4">
        {SOCIAL_LINKS.map((link) => (
           link.href ? (
              <a 
                key={link.label} 
                href={link.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-secondary hover:text-header transition-colors hover:-translate-y-1 transform duration-200"
              >
                <link.icon size={20} />
              </a>
           ) : (
              <div 
                key={link.label}
                className="text-secondary hover:text-header transition-colors cursor-default"
              >
                 <link.icon size={20} />
              </div>
           )
        ))}
      </div>
      
      {/* Bottom Line decoration (simulated with top line relative positioning or just empty space) */}
      <div className="h-[100px] w-[1px] bg-secondary opacity-0"></div> 
    </div>
  );
};

export default Sidebar;