import React, { useState, useEffect, useRef } from 'react';
import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';
import { getHapticsEnabled, setHapticsEnabled, HapticPresets } from '../utils/haptics';

const Footer: React.FC = () => {
  const [hapticsEnabled, setHapticsState] = useState(getHapticsEnabled());
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const footerRef = useRef<HTMLElement>(null);

  const toggleHaptics = () => {
    const newState = !hapticsEnabled;
    setHapticsState(newState);
    setHapticsEnabled(newState);
    HapticPresets.click();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };

    const footer = footerRef.current;
    if (footer) {
      footer.addEventListener('mousemove', handleMouseMove);
      return () => footer.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const colors = {
    surface: 'rgb(45 49 56)',
    primary: 'rgb(199 120 221)',
    header: '#FFFFFF',
    secondary: 'rgb(171 178 191)',
    primaryAlpha: (alpha: number) => `rgba(199, 120, 221, ${alpha})`
  };

  const particlePositions = [
    { left: '10%', top: '20%', delay: '0s' },
    { left: '20%', top: '80%', delay: '1s' },
    { left: '30%', top: '40%', delay: '2s' },
    { left: '40%', top: '60%', delay: '0.5s' },
    { left: '50%', top: '30%', delay: '1.5s' },
    { left: '60%', top: '70%', delay: '2.5s' },
    { left: '70%', top: '50%', delay: '0.8s' },
    { left: '80%', top: '25%', delay: '1.8s' },
    { left: '90%', top: '75%', delay: '3s' },
    { left: '15%', top: '55%', delay: '1.2s' },
    { left: '25%', top: '15%', delay: '2.2s' },
    { left: '35%', top: '85%', delay: '0.3s' },
    { left: '45%', top: '45%', delay: '1.3s' },
    { left: '55%', top: '65%', delay: '2.3s' },
    { left: '65%', top: '35%', delay: '0.6s' },
    { left: '75%', top: '55%', delay: '1.6s' },
    { left: '85%', top: '80%', delay: '2.6s' },
    { left: '5%', top: '40%', delay: '0.9s' },
    { left: '95%', top: '60%', delay: '1.9s' },
    { left: '50%', top: '10%', delay: '2.9s' }
  ];

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden"
      style={{
        backgroundColor: colors.surface,
        color: colors.header,
        paddingTop: '4rem',
        paddingBottom: '2rem'
      }}
    >
      {/* SVG Filters for Gooey Effect */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
          <filter id="goo-strong">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Interactive Gooey Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          filter: 'url(#goo)',
          opacity: 0.6
        }}
      >
        {/* Floating Gooey Blobs */}
        <div
          className="absolute rounded-full animate-pulse"
          style={{
            width: '300px',
            height: '300px',
            backgroundColor: colors.primaryAlpha(0.3),
            left: '10%',
            top: '20%',
            animation: 'float 6s ease-in-out infinite'
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '200px',
            height: '200px',
            backgroundColor: colors.primaryAlpha(0.2),
            right: '15%',
            top: '30%',
            animation: 'float 8s ease-in-out infinite reverse'
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '150px',
            height: '150px',
            backgroundColor: colors.primaryAlpha(0.25),
            left: '50%',
            bottom: '20%',
            animation: 'float 7s ease-in-out infinite 1s'
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '100px',
            height: '100px',
            backgroundColor: colors.primaryAlpha(0.15),
            left: '30%',
            top: '60%',
            animation: 'float 5s ease-in-out infinite 0.5s'
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '250px',
            height: '250px',
            backgroundColor: colors.primaryAlpha(0.2),
            right: '30%',
            bottom: '30%',
            animation: 'float 9s ease-in-out infinite 2s'
          }}
        />

        {/* Mouse-following gooey dot */}
        <div
          className="absolute rounded-full transition-all duration-300 ease-out"
          style={{
            width: '80px',
            height: '80px',
            backgroundColor: colors.primaryAlpha(0.4),
            left: mousePos.x - 40,
            top: mousePos.y - 40,
            filter: 'blur(20px)'
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particlePositions.map((pos, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${4 + (i % 4)}px`,
              height: `${4 + (i % 4)}px`,
              backgroundColor: colors.primaryAlpha(0.3 + (i % 3) * 0.2),
              left: pos.left,
              top: pos.top,
              animation: `particle-float ${10 + (i % 5)}s ease-in-out infinite`,
              animationDelay: pos.delay
            }}
          />
        ))}
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Top Section with Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: colors.primaryAlpha(0.2) }}
              >
                <div
                  className="w-5 h-5 border-2 rounded"
                  style={{ borderColor: colors.primary, backgroundColor: colors.primaryAlpha(0.5) }}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold" style={{ color: colors.header }}>
                  Shakthinathan
                </h3>
                <p style={{ color: colors.secondary, fontSize: '0.875rem' }}>
                  Vibe Coder
                </p>
              </div>
            </div>
            <p style={{ color: colors.secondary, lineHeight: 1.6 }}>
              Web designer and AI-driven full-stack developer crafting digital experiences with code and creativity.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4
              className="text-lg font-semibold mb-4"
              style={{ color: colors.primary }}
            >
              Connect
            </h4>
            <div className="space-y-3">
              {[
                { icon: Github, label: 'GitHub', href: 'https://github.com/The-Chosen-One-O5' },
                { icon: Twitter, label: 'Twitter', href: '#' },
                { icon: Linkedin, label: 'LinkedIn', href: '#' },
                { icon: Mail, label: 'Email', href: 'mailto:shakthinathan@proton.me' }
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 group transition-all duration-300"
                  style={{ color: colors.secondary }}
                  onMouseEnter={() => HapticPresets.vibe()}
                >
                  <Icon size={18} className="group-hover:scale-110 transition-transform" />
                  <span
                    className="group-hover:translate-x-1 transition-transform"
                    style={{ color: colors.header }}
                  >
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Haptics & Settings Column */}
          <div className="space-y-4">
            <h4
              className="text-lg font-semibold mb-4"
              style={{ color: colors.primary }}
            >
              Experience
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div>
                  <p style={{ color: colors.header, fontWeight: 500 }}>Haptic Feedback</p>
                  <p style={{ color: colors.secondary, fontSize: '0.875rem' }}>
                    Vibrations on interaction
                  </p>
                </div>
                <button
                  onClick={toggleHaptics}
                  onPointerDown={() => HapticPresets.click()}
                  className="relative px-4 py-2 rounded-lg font-medium transition-all duration-300"
                  style={{
                    backgroundColor: hapticsEnabled ? colors.primaryAlpha(0.2) : 'rgba(255,255,255,0.05)',
                    color: hapticsEnabled ? colors.primary : colors.secondary,
                    border: `1px solid ${hapticsEnabled ? colors.primaryAlpha(0.5) : 'rgba(255,255,255,0.1)'}`
                  }}
                >
                  {hapticsEnabled ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-8"
          style={{
            background: `linear-gradient(90deg, transparent, ${colors.primaryAlpha(0.3)}, transparent)`
          }}
        />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p style={{ color: colors.secondary, fontSize: '0.875rem' }}>
            © 2026 Shakthinathan. All rights reserved.
          </p>
          <div className="flex items-center gap-2" style={{ color: colors.secondary, fontSize: '0.875rem' }}>
            <span>Made with</span>
            <Heart size={16} style={{ color: colors.primary }} className="animate-pulse" />
            <span>and lots of</span>
            <span style={{ color: colors.primary }}>vibes</span>
          </div>
        </div>
      </div>

      {/* Custom Styles for Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes particle-float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-30px) translateX(10px);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-20px) translateX(-10px);
            opacity: 0.4;
          }
          75% {
            transform: translateY(-40px) translateX(5px);
            opacity: 0.5;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
