import React, { useEffect, useRef } from 'react';

const AstronautMascot: React.FC = () => {
  const mascotRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const mascot = mascotRef.current;
    const player = playerRef.current;

    if (!mascot || !player) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let velX = 0;
    let velY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastTime = 0;

    // Set up initial position - bottom right
    const setInitialPosition = () => {
      const rect = mascot.getBoundingClientRect();
      const maxX = window.innerWidth - rect.width - 40;
      const maxY = window.innerHeight - rect.height - 40;
      
      mascot.style.position = 'fixed';
      mascot.style.bottom = '40px';
      mascot.style.right = '40px';
      mascot.style.left = 'auto';
      mascot.style.top = 'auto';
      mascot.style.transform = 'none';
    };

    setInitialPosition();

    // Handle window resize to keep mascot in bounds
    const handleResize = () => {
      const rect = mascot.getBoundingClientRect();
      const maxX = window.innerWidth - rect.width - 20;
      const maxY = window.innerHeight - rect.height - 20;
      
      let x = rect.left;
      let y = rect.top;
      
      // Clamp to viewport bounds
      x = Math.max(20, Math.min(x, maxX));
      y = Math.max(20, Math.min(y, maxY));
      
      mascot.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener('resize', handleResize);

    function updatePosition() {
      if (!mascot) return;
      
      const rect = mascot.getBoundingClientRect();
      const maxX = window.innerWidth - rect.width - 20;
      const maxY = window.innerHeight - rect.height - 20;

      let x = rect.left;
      let y = rect.top;

      // Apply velocity + friction (zero-gravity feel)
      velX *= 0.96; // friction coefficient
      velY *= 0.96;

      x += velX;
      y += velY;

      // Gentle bounce at edges with energy loss
      if (x < 20) {
        x = 20;
        velX = -velX * 0.6; // bounce back with energy loss
      }
      if (x > maxX) {
        x = maxX;
        velX = -velX * 0.6;
      }
      if (y < 20) {
        y = 20;
        velY = -velY * 0.6;
      }
      if (y > maxY) {
        y = maxY;
        velY = -velY * 0.6;
      }

      // Apply transform
      mascot.style.transform = `translate(${x}px, ${y}px)`;

      // Continue animation if still moving significantly
      if (Math.abs(velX) > 0.1 || Math.abs(velY) > 0.1) {
        animationFrameRef.current = requestAnimationFrame(updatePosition);
      }
    }

    // Start drag
    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      mascot.style.cursor = 'grabbing';
      startX = e.clientX - mascot.getBoundingClientRect().left;
      startY = e.clientY - mascot.getBoundingClientRect().top;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = Date.now();
      velX = 0;
      velY = 0;
      
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      e.preventDefault();
    };

    // Move
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      
      const currentTime = Date.now();
      const dt = currentTime - lastTime || 16;

      const newX = e.clientX - startX;
      const newY = e.clientY - startY;

      // Calculate velocity (px per frame, smoothed)
      velX = (e.clientX - lastX) * (1000 / dt) * 0.016;
      velY = (e.clientY - lastY) * (1000 / dt) * 0.016;

      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = currentTime;

      // Ensure it stays within bounds during drag
      const maxX = window.innerWidth - mascot.getBoundingClientRect().width - 20;
      const maxY = window.innerHeight - mascot.getBoundingClientRect().height - 20;
      
      const clampedX = Math.max(20, Math.min(newX, maxX));
      const clampedY = Math.max(20, Math.min(newY, maxY));

      mascot.style.transform = `translate(${clampedX}px, ${clampedY}px)`;
      e.preventDefault();
    };

    // Release → apply momentum
    const handlePointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      mascot.style.cursor = 'grab';
      updatePosition(); // start inertia loop
    };

    // Touch cancel / leave window
    const handlePointerCancel = () => {
      isDragging = false;
      mascot.style.cursor = 'grab';
    };

    // Add event listeners
    mascot.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('pointercancel', handlePointerCancel);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      mascot.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('pointercancel', handlePointerCancel);
      
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={mascotRef}
      id="astronaut-mascot"
      className="fixed bottom-10 right-10 w-30 h-30 z-[9999] cursor-grab select-none touch-none"
      style={{
        width: '120px',
        height: '120px',
        userSelect: 'none',
        touchAction: 'none'
      }}
    >
      {/* 
        Replace the src below with your actual Lottie JSON URL
        Get this from your LottieFiles download - it should be a direct JSON link
        Example: src="https://assets.lottiefiles.com/packages/lf20_abc123def.json"
      */}
      <lottie-player
        ref={playerRef}
        src="https://assets.lottiefiles.com/packages/lf20_placeholder.json" // TODO: Replace with your actual Lottie JSON URL
        background="transparent"
        speed="0.7"
        loop
        autoplay
        style={{
          width: '100%',
          height: '100%',
          filter: 'drop-shadow(0 0 10px rgba(199, 120, 221, 0.3))' // Subtle glow matching theme
        }}
      />
    </div>
  );
};

export default AstronautMascot;