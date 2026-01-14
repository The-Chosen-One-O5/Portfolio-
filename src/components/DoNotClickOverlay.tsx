import React, { useState, useEffect } from 'react';
import { HapticPresets } from '../utils/haptics';

interface Props {
  onClose: () => void;
}

const DoNotClickOverlay: React.FC<Props> = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const [text, setText] = useState('');
  const [showFinal, setShowFinal] = useState(false);
  const [isWhiteTheme, setIsWhiteTheme] = useState(false);

  // Sequences configuration
  const sequences = [
    { 
      text: "Oh, didn't I specifically tell your cute little finger NOT to smash that big red button? Like, with words and everything?", 
      delayAfter: 3000,
      speed: 40
    },
    { 
      text: "But nooo, you just had to go full rebel mode, didn't you, my sweet little disobedient pookie bear?", 
      delayAfter: 3000,
      speed: 40
    },
    { 
      text: "Fine. You asked for it.", 
      delayAfter: 3000,
      speed: 40
    },
    { 
      text: "*snaps fingers dramatically*", 
      delayAfter: 1500,
      speed: 40
    },
    { 
      text: "Swoooosh~", 
      delayAfter: 1500,
      speed: 80,
      triggerTheme: true
    }
  ];

  useEffect(() => {
    if (step >= sequences.length) {
      setShowFinal(true);
      return;
    }

    const currentSeq = sequences[step];
    
    // Handle Theme Change
    if (currentSeq.triggerTheme) {
      setIsWhiteTheme(true);
    }

    // Typing Logic
    let charIndex = 0;
    setText('');
    
    const typeInterval = setInterval(() => {
      setText(currentSeq.text.substring(0, charIndex + 1));
      charIndex++;

      if (charIndex === currentSeq.text.length) {
        clearInterval(typeInterval);
        setTimeout(() => {
          setStep(s => s + 1);
        }, currentSeq.delayAfter);
      }
    }, currentSeq.speed);

    return () => clearInterval(typeInterval);
  }, [step]);

  if (showFinal) {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-black animate-in fade-in duration-500">
         <button
            onClick={onClose}
            onPointerDown={HapticPresets.flowSuccess}
            className="px-10 py-5 bg-black text-white text-2xl font-bold rounded-lg shadow-2xl hover:scale-105 transition-transform"
         >
             GO BACK
         </button>
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-8 transition-colors duration-700 ${isWhiteTheme ? 'bg-white text-black' : 'bg-[#1E2127] text-white'}`}>
       <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold font-mono leading-tight text-center max-w-5xl">
          {text}
          <span className="animate-pulse inline-block ml-1">_</span>
       </h1>
    </div>
  );
};

export default DoNotClickOverlay;