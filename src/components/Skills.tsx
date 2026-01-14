import React from 'react';
import { SKILLS } from '../constants';
import { HapticPresets } from '../utils/haptics';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-16 max-w-5xl mx-auto px-6">
       {/* Section Header */}
       <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-medium text-header">
            <span className="text-primary">#</span>Skills
          </h2>
          <div className="h-[1px] bg-primary w-32 md:w-64"></div>
        </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Left decoration (Optional graphic placeholder) */}
        <div className="hidden md:block w-1/3 relative">
            <div className="absolute top-4 left-4 w-24 h-24 border border-secondary"></div>
            <div className="absolute top-12 left-12 w-12 h-12 bg-primary/20"></div>
            <div className="absolute top-24 left-24 w-4 h-4 bg-secondary"></div>
             {/* Decorative dots grid */}
            <div className="absolute top-40 left-8 grid grid-cols-5 gap-4">
                 {[...Array(15)].map((_, i) => (
                    <div key={i} className="w-1 h-1 bg-secondary rounded-full"></div>
                 ))}
            </div>
        </div>

        {/* Skills Grid */}
        <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SKILLS.map((skillGroup) => (
            <div key={skillGroup.category} className="border border-secondary h-fit">
              <h3 className="p-2 border-b border-secondary text-header font-semibold">
                {skillGroup.category}
              </h3>
              <div className="p-2 text-secondary flex flex-wrap gap-2">
                {skillGroup.items.map((item) => (
                   <span
                     key={item}
                     onPointerEnter={HapticPresets.vibe}
                     className="hover:text-primary transition-colors cursor-pointer"
                   >
                     {item}
                   </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;