import React, { useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { HapticPresets } from '../utils/haptics';

// Helper to generate random number
const random = (min: number, max: number) => Math.random() * (max - min) + min;

// Helper to generate a jagged crack path
const generateCrackPath = (width: number, height: number) => {
  const startX = random(0, width);
  const startY = random(0, height);
  let path = `M ${startX} ${startY}`;
  
  const segments = Math.floor(random(3, 6));
  let currentX = startX;
  let currentY = startY;

  for (let i = 0; i < segments; i++) {
    currentX += random(-20, 20);
    currentY += random(-20, 20);
    path += ` L ${currentX} ${currentY}`;
  }
  return path;
};

const About: React.FC = () => {
  const [clickCount, setClickCount] = useState(0);
  const [cracks, setCracks] = useState<string[]>([]);
  const [isExploded, setIsExploded] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [particles, setParticles] = useState<Array<{id: number, tx: string, ty: string, rot: string, x: number, y: number, w: number, h: number}>>([]);
  
  const buttonRef = useRef<HTMLButtonElement>(null);
  const MAX_CLICKS = 5;

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();

    if (isExploded) return;

    // Haptic feedback on click
    HapticPresets.click();

    // Trigger Shake
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);

    const newCount = clickCount + 1;
    setClickCount(newCount);

    // Add visual cracks
    if (buttonRef.current) {
       const rect = buttonRef.current.getBoundingClientRect();
       const newCrack = generateCrackPath(rect.width, rect.height);
       setCracks(prev => [...prev, newCrack]);
    }

    // Explosion Threshold
    if (newCount >= MAX_CLICKS) {
      triggerExplosion();
    }
  };

  const triggerExplosion = () => {
    if (!buttonRef.current) return;

    // Heavy impact for explosion moment
    HapticPresets.impact();

    const rect = buttonRef.current.getBoundingClientRect();
    const particleCount = 30;
    const newParticles = [];

    // Generate particles
    for (let i = 0; i < particleCount; i++) {
        // Random starting positions within the button
        const startX = random(0, rect.width);
        const startY = random(0, rect.height);

        // Random trajectories
        const tx = `${random(-150, 150)}px`;
        const ty = `${random(-150, 150)}px`;
        const rot = `${random(-720, 720)}deg`;

        // Random sizes for debris
        const w = random(4, 12);
        const h = random(4, 12);

        newParticles.push({
            id: i,
            tx, ty, rot,
            x: startX,
            y: startY,
            w, h
        });
    }

    setParticles(newParticles);
    setIsExploded(true);
  };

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
                
                 <div className="mt-4 relative h-12 w-48">
                    {!isExploded ? (
                        <button 
                            ref={buttonRef}
                            onClick={handleButtonClick}
                            className={`
                                relative overflow-hidden inline-flex items-center gap-2 px-6 py-2 
                                border border-primary text-header transition-colors select-none
                                hover:bg-primary/10
                                ${isShaking ? 'animate-shake-hard' : ''}
                            `}
                        >
                            <span>Read more</span>
                            <ArrowRight size={16} />
                            
                            {/* Cracks Overlay */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                                {cracks.map((d, i) => (
                                    <path 
                                        key={i} 
                                        d={d} 
                                        stroke="rgb(var(--color-primary))" 
                                        strokeWidth="1.5" 
                                        fill="none" 
                                    />
                                ))}
                            </svg>
                        </button>
                    ) : (
                        /* Particle Explosion System */
                        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                            {particles.map((p) => (
                                <div
                                    key={p.id}
                                    className="absolute bg-primary particle"
                                    style={{
                                        left: p.x,
                                        top: p.y,
                                        width: `${p.w}px`,
                                        height: `${p.h}px`,
                                        '--tx': p.tx,
                                        '--ty': p.ty,
                                        '--rot': p.rot,
                                    } as React.CSSProperties}
                                ></div>
                            ))}
                        </div>
                    )}
                 </div>
            </div>

            {/* Right Side Graphic */}
            <div className="md:w-1/2 flex justify-center items-center relative">
                 <div className="w-64 h-80 border-b border-primary relative">
                     {/* Image Container */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-48 h-64 bg-surface flex items-end justify-center overflow-hidden border border-secondary group">
                        <img 
                           src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=80"
                           alt="Shakthinathan - Vibe Coder"
                           className="w-full h-full object-cover filter transition-all duration-500"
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