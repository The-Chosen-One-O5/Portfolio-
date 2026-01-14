import React from 'react';
import { QUOTE } from '../constants';
import { MessageSquareQuote, Cpu } from 'lucide-react';
import { HapticPresets } from '../utils/haptics';

const Hero: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
  };

  return (
    <section id="home" className="pt-32 pb-16 min-h-screen flex flex-col justify-center max-w-5xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-header leading-tight">
            Hi, I'm a <span className="text-primary">Full Stack</span> dev and <span className="text-primary">Vibe</span> coder.
          </h1>
          <p className="text-secondary text-lg leading-relaxed">
            I craft responsive websites using AI-driven workflows. 
            At 17, I'm exploring the intersection of human creativity and artificial intelligence.
          </p>
          
          <a
            href="#contact"
            onClick={scrollToContact}
            onPointerDown={HapticPresets.click}
            className="inline-block px-6 py-2 border border-primary text-header hover:bg-primary/10 transition-colors font-medium mt-4 cursor-pointer"
          >
            Contact me !!
          </a>
        </div>

        {/* Visual / Graphic Content */}
        <div className="relative flex justify-center items-center">
          {/* Abstract geometric representation of "AI Vibe Coding" since no photo */}
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Background decorative elements */}
            <div className="absolute inset-0 border-2 border-secondary opacity-20 rotate-12"></div>
            <div className="absolute inset-0 border-2 border-primary opacity-20 -rotate-6"></div>
            
            {/* Central visual */}
            <div className="absolute inset-4 bg-surface/50 backdrop-blur-sm border border-secondary p-6 flex flex-col justify-center items-center text-center space-y-4">
               <Cpu size={64} className="text-primary animate-pulse" />
               <div className="text-xs font-mono text-secondary">
                  <span className="text-primary">const</span> vibe = <span className="text-green-400">true</span>;<br/>
                  <span className="text-primary">while</span>(vibe) {'{'}<br/>
                  &nbsp;&nbsp;code();<br/>
                  {'}'}
               </div>
            </div>

            {/* "Currently working on" Badge */}
            <div className="absolute -bottom-6 -right-6 md:right-0 bg-background border border-secondary p-2 flex items-center gap-2 shadow-xl z-10 max-w-[250px]">
              <div className="w-4 h-4 bg-primary animate-pulse"></div>
              <span className="text-sm text-secondary">Currently working on <span className="text-header font-bold">Portfolio</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Section */}
      <div className="mt-24 md:mt-32 max-w-2xl mx-auto relative">
        <div className="border border-secondary p-8 relative bg-background">
          <MessageSquareQuote className="absolute -top-3 -left-2 bg-background text-primary px-1" size={32} />
          <p className="text-xl md:text-2xl font-medium text-header font-mono leading-relaxed">
            "{QUOTE.text}"
          </p>
          <div className="absolute -bottom-3 right-4 bg-background border border-secondary px-4 py-1 text-secondary">
             - {QUOTE.author}
          </div>
        </div>
        {/* Decorative squares behind quote */}
        <div className="absolute top-0 right-0 -mr-2 -mt-2 w-4 h-4 border border-secondary"></div>
        <div className="absolute bottom-0 left-0 -ml-2 -mb-2 w-4 h-4 border border-secondary"></div>
      </div>
    </section>
  );
};

export default Hero;