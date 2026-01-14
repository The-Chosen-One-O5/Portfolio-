import React, { useState, useEffect, useRef } from 'react';
import { PROJECTS } from '../constants';
import { Globe, ArrowRight } from 'lucide-react';
import { HapticPresets, safeHaptic } from '../utils/haptics';

const Projects: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [observedProjects, setObservedProjects] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll-based intersection observer for flow haptics
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            if (!observedProjects.has(index)) {
              setObservedProjects((prev) => new Set([...prev, index]));
              // Gentle vibe when project comes into center view
              safeHaptic(() => {
                if (navigator.vibrate) navigator.vibrate(6);
              });
            }
          }
        });
      },
      { threshold: 0.6, rootMargin: '-10%' }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [observedProjects]);

  // Magnetic effect: vibe when cursor is near a card
  const handlePointerMove = (e: React.PointerEvent, index: number) => {
    if (!cardRefs.current[index]) return;

    const card = cardRefs.current[index];
    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
      Math.pow(e.clientX - cardCenterX, 2) +
      Math.pow(e.clientY - cardCenterY, 2)
    );

    // Vibe when within ~80px of card center
    if (distance < 80 && hoveredProject !== index) {
      setHoveredProject(index);
      safeHaptic(() => {
        if (navigator.vibrate) navigator.vibrate(6);
      });
    }
  };

  const handleCardPointerLeave = () => {
    setHoveredProject(null);
  };

  return (
    <section id="projects" className="py-16 max-w-5xl mx-auto px-6">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-12 w-full">
        <div className="flex items-center gap-4 w-2/3">
          <h2 className="text-3xl font-medium text-header">
            <span className="text-primary">#</span>Projects
          </h2>
          <div className="h-[1px] bg-primary w-1/3 md:w-1/2"></div>
        </div>
        <a href="#projects" className="text-header hover:text-primary transition-colors flex items-center gap-2 text-sm">
          View all <ArrowRight size={16} />
        </a>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <div
            key={index}
            ref={(el) => (cardRefs.current[index] = el)}
            data-index={index}
            onPointerDown={HapticPresets.click}
            onPointerEnter={HapticPresets.vibe}
            onPointerMove={(e) => handlePointerMove(e, index)}
            onPointerLeave={handleCardPointerLeave}
            className={`border border-secondary bg-surface/30 hover:transform hover:-translate-y-1 transition-all duration-300 ${
              hoveredProject === index ? 'shadow-lg shadow-primary/20' : ''
            }`}
          >
            {/* Project Image */}
            <div className="h-48 overflow-hidden border-b border-secondary relative group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover filter transition-all duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            {/* Tech Stack */}
            <div className="border-b border-secondary p-2 flex flex-wrap gap-2 text-sm text-secondary bg-background/50">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  onPointerEnter={HapticPresets.vibe}
                  className="text-xs cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              <h3 className="text-2xl font-medium text-header">{project.title}</h3>
              <p className="text-secondary text-sm line-clamp-3">
                {project.description}
              </p>

              <div className="pt-2">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerDown={HapticPresets.click}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-header text-sm hover:bg-primary/20 transition-colors"
                >
                  Live <Globe size={14} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;