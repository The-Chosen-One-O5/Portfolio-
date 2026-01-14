import React, { useEffect, useRef } from 'react';
import { HapticPresets } from '../utils/haptics';

const AstronautMascot: React.FC = () => {
  const mascotRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    const mascot = mascotRef.current;
    if (!mascot) return;

    let isDragging = false;
    let pointerId: number | null = null;
    let velX = 0, velY = 0;
    let lastX = 0, lastY = 0, lastTime = 0;
    let animationFrame: number;

    // Set up initial position
    const setInitialPosition = () => {
      const rect = mascot.getBoundingClientRect();
      mascot.style.position = 'fixed';
      // Use the current computed style if it's already set by CSS, otherwise default to bottom/right
      const style = window.getComputedStyle(mascot);
      mascot.style.left = style.left !== 'auto' ? style.left : `${window.innerWidth - rect.width - 40}px`;
      mascot.style.top = style.top !== 'auto' ? style.top : `${window.innerHeight - rect.height - 40}px`;
      mascot.style.bottom = 'auto';
      mascot.style.right = 'auto';
    };

    setInitialPosition();

    function updatePosition() {
      if (!mascot) return;
      const rect = mascot.getBoundingClientRect();
      const maxX = window.innerWidth - rect.width - 20;
      const maxY = window.innerHeight - rect.height - 20;

      let x = parseFloat(mascot.style.left) || rect.left;
      let y = parseFloat(mascot.style.top) || rect.top;

      velX *= 0.96; // friction
      velY *= 0.96;

      x += velX;
      y += velY;

      // Bounce softly at edges
      if (x < 20) { x = 20; velX = -velX * 0.6; }
      if (x > maxX) { x = maxX; velX = -velX * 0.6; }
      if (y < 20) { y = 20; velY = -velY * 0.6; }
      if (y > maxY) { y = maxY; velY = -velY * 0.6; }

      mascot.style.left = `${x}px`;
      mascot.style.top = `${y}px`;
      mascot.style.transform = ''; 

      if (Math.abs(velX) > 0.1 || Math.abs(velY) > 0.1) {
        animationFrame = requestAnimationFrame(updatePosition);
      }
    }

    const handlePointerDown = (e: PointerEvent) => {
      if (isDragging) return;
      isDragging = true;
      pointerId = e.pointerId;
      mascot.setPointerCapture(pointerId); 
      mascot.style.cursor = 'grabbing';

      // Haptic feedback for tactile feel
      HapticPresets.click();

      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = Date.now();
      velX = velY = 0;

      mascot.style.transform = 'scale(1.1)';

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
      e.preventDefault();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging || e.pointerId !== pointerId) return;

      const currentTime = Date.now();
      const dt = currentTime - lastTime || 16;

      const rect = mascot.getBoundingClientRect();
      const newX = e.clientX - (rect.width / 2); 
      const newY = e.clientY - (rect.height / 2);

      velX = (e.clientX - lastX) * (1000 / dt) * 0.016;
      velY = (e.clientY - lastY) * (1000 / dt) * 0.016;

      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = currentTime;

      mascot.style.left = `${newX}px`;
      mascot.style.top = `${newY}px`;

      e.preventDefault();
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging || e.pointerId !== pointerId) return;
      isDragging = false;
      if (pointerId !== null) {
        mascot.releasePointerCapture(pointerId);
      }
      pointerId = null;
      mascot.style.cursor = 'grab';
      mascot.style.transform = 'scale(1)'; 

      updatePosition(); 
    };

    const handlePointerCancel = (e: PointerEvent) => {
      if (!isDragging || e.pointerId !== pointerId) return;
      isDragging = false;
      if (pointerId !== null) {
        mascot.releasePointerCapture(pointerId);
      }
      pointerId = null;
      mascot.style.cursor = 'grab';
      mascot.style.transform = 'scale(1)';
    };

    mascot.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('pointercancel', handlePointerCancel);

    return () => {
      mascot.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('pointercancel', handlePointerCancel);
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div 
      ref={mascotRef}
      id="astronaut-mascot"
    >
      <dotlottie-wc
        ref={playerRef}
        src="https://lottie.host/e20d7988-af6f-4872-ac0b-03748f3b3699/wqap1NQ2ru.lottie"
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