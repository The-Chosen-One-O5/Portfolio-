import React, { useState } from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { getHapticsEnabled, setHapticsEnabled, HapticPresets } from '../utils/haptics';

const Footer: React.FC = () => {
  const [hapticsEnabled, setHapticsState] = useState(getHapticsEnabled());

  const toggleHaptics = () => {
    const newState = !hapticsEnabled;
    setHapticsState(newState);
    setHapticsEnabled(newState);
    HapticPresets.click();
  };

  return (
    <footer className="border-t border-secondary/30 py-8 bg-background">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-header">
                <div className="w-4 h-4 border border-header bg-primary"></div>
                <span>Shakthinathan</span>
                <span className="text-secondary font-normal text-sm ml-2">shakthinathan@proton.me</span>
            </div>
            <p className="text-secondary text-sm">Web designer and AI-driven full-stack developer</p>
        </div>

        <div className="text-center md:text-right">
            <h3 className="text-header font-medium mb-2">Media</h3>
            <div className="flex gap-4 justify-center md:justify-end text-secondary">
                <a href="https://github.com/The-Chosen-One-O5" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Github size={20} /></a>
                <div className="hover:text-primary transition-colors cursor-default"><Twitter size={20} /></div>
                <div className="hover:text-primary transition-colors cursor-default"><Linkedin size={20} /></div>
            </div>
        </div>
      </div>

      <div className="text-center text-secondary text-xs mt-8 space-y-1">
        <div className="flex items-center justify-center gap-2">
            <span>Haptics:</span>
            <button
              onClick={toggleHaptics}
              className={`px-3 py-1 rounded border transition-all ${
                hapticsEnabled
                  ? 'border-primary text-primary bg-primary/10'
                  : 'border-secondary text-secondary hover:border-primary'
              }`}
            >
              {hapticsEnabled ? 'ON' : 'OFF'}
            </button>
        </div>
        <div>
            Haptics best on Android • Visual vibes everywhere
        </div>
        <div>
            © Copyright 2026. Made by Shakthinathan
        </div>
      </div>
    </footer>
  );
};

export default Footer;