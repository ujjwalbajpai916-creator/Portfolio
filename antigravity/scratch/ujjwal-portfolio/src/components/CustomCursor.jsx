import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    if (typeof window !== 'undefined') {
      if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        setIsTouchDevice(true);
        return;
      }
    }

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const handleInteractiveElements = (e) => {
      const target = e.target;
      const isInteractive = target.closest('a, button, input, textarea, select, [role="button"], .interactive-hover');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseover', handleInteractiveElements);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', handleInteractiveElements);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Small central tracking dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-cyan-400 mix-blend-screen shadow-[0_0_12px_#22d3ee]"
        animate={{
          x: mousePosition.x - (isHovering ? 4 : 3),
          y: mousePosition.y - (isHovering ? 4 : 3),
          scale: isClicking ? 0.6 : isHovering ? 1.5 : 1,
          opacity: 1,
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 700,
          mass: 0.1,
        }}
        style={{
          width: 6,
          height: 6,
        }}
      />

      {/* Outer fluid trailing glowing ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-cyan-400/60 shadow-[0_0_20px_rgba(56,189,248,0.25)]"
        animate={{
          x: mousePosition.x - (isHovering ? 28 : 18),
          y: mousePosition.y - (isHovering ? 28 : 18),
          scale: isClicking ? 0.8 : isHovering ? 1.4 : 1,
          backgroundColor: isHovering ? 'rgba(56, 189, 248, 0.1)' : 'rgba(56, 189, 248, 0.02)',
          borderColor: isHovering ? 'rgba(168, 85, 247, 0.8)' : 'rgba(56, 189, 248, 0.5)',
        }}
        transition={{
          type: 'spring',
          damping: 26,
          stiffness: 280,
          mass: 0.35,
        }}
        style={{
          width: isHovering ? 56 : 36,
          height: isHovering ? 56 : 36,
        }}
      />
    </>
  );
}
