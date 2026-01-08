import React from 'react';
import { ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 max-w-5xl mx-auto px-6">
       {/* Section Header */}
       <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-medium text-header">
            <span className="text-primary">#</span>About-me
          </h2>
          <div className="h-[1px] bg-primary w-32 md:w-64"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2 text-secondary space-y-6">
                <p>
                    Hello, i’m Shakthinathan!
                </p>
                <p>
                    I’m a self-taught full stack developer based in the cloud. I specialize in building web applications 
                    from scratch, exclusively leveraging AI tools to accelerate development and creativity.
                </p>
                <p>
                    Transforming complex problems into simple, beautiful, and intuitive designs is my passion. 
                    I describe myself as a "Vibe coder" because I prioritize the flow and feel of the development process 
                    just as much as the final output.
                </p>
                <p>
                     At 17, I've already launched multiple apps ranging from productivity tools to language learning platforms.
                </p>
                
                 <a href="#contact" className="inline-flex items-center gap-2 px-6 py-2 border border-primary text-header hover:bg-primary/10 transition-colors w-fit mt-4">
                    Read more <ArrowRight size={16} />
                 </a>
            </div>

            {/* Right Side Graphic */}
            <div className="md:w-1/2 flex justify-center items-center relative">
                 <div className="w-64 h-80 border-b border-primary relative">
                     {/* Image Container */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-48 h-64 bg-surface flex items-end justify-center overflow-hidden border border-secondary group">
                        <img 
                           src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=80"
                           alt="Shakthinathan - Vibe Coder"
                           className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay opacity-50 group-hover:opacity-0 transition-opacity"></div>
                    </div>
                    
                    {/* Floating elements */}
                    <div className="absolute top-10 right-0 w-2 h-2 bg-primary animate-ping"></div>
                    <div className="absolute bottom-1/2 left-0 w-16 h-[1px] bg-primary"></div>
                 </div>
            </div>
        </div>
    </section>
  );
};

export default About;