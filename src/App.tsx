import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DoNotClickOverlay from './components/DoNotClickOverlay';
import AstronautMascot from './components/AstronautMascot';

const App: React.FC = () => {
  const [showDoNotClick, setShowDoNotClick] = useState(false);

  return (
    <div className="min-h-screen bg-background text-secondary font-mono relative overflow-hidden">
        {/* Background Textures/Dots */}
        <div className="fixed top-20 right-10 flex gap-4 opacity-20 pointer-events-none z-0">
             <div className="w-2 h-2 bg-secondary rounded-full"></div>
             <div className="w-2 h-2 bg-secondary rounded-full"></div>
             <div className="w-2 h-2 bg-secondary rounded-full"></div>
        </div>
        <div className="fixed bottom-40 left-10 grid grid-cols-4 gap-4 opacity-10 pointer-events-none z-0">
             {[...Array(16)].map((_,i) => <div key={i} className="w-1 h-1 bg-secondary rounded-full"></div>)}
        </div>

        {showDoNotClick && <DoNotClickOverlay onClose={() => setShowDoNotClick(false)} />}

        <Navbar onDoNotClick={() => setShowDoNotClick(true)} />
        <Sidebar />
        
        <main className="relative z-10">
          <Hero />
          <Projects />
          <Skills />
          <About />
          <Contact />
        </main>
        
        <Footer />
        
        {/* Floating Astronaut Mascot - Always on top */}
        <AstronautMascot />
    </div>
  );
};

export default App;