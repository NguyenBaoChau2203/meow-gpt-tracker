import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * CustomCursor Component.
 * Replaces the default pointer with a responsive, springy, pink cat paw cursor.
 * Detects touch screens and hoverable targets dynamically.
 */
export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Position values for the cursor (offsets by half cursor width/height)
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring configuration
  const springConfig = { damping: 28, stiffness: 280, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Detect touch-only screens (mobiles/tablets)
    const checkTouchDevice = () => {
      setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouchDevice();

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    // Watch for interactions dynamically
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.closest('button, a, input, select, textarea, [role="button"]') ||
          target.getAttribute('data-hoverable') === 'true')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Apply global stylesheet cursor modification
    const style = document.createElement('style');
    style.innerHTML = `
      @media (min-width: 769px) {
        html, body, a, button, input, select, textarea, [role="button"] {
          cursor: none !important;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.head.removeChild(style);
    };
  }, [cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-9999 text-pink-400 drop-shadow-[0_2px_6px_rgba(255,123,136,0.35)]"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
      animate={{
        scale: isClicked ? 0.8 : isHovered ? 1.25 : 1.0,
        rotate: isHovered ? 12 : 0,
        color: isHovered ? '#ff5364' : '#ff8b94',
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
        {/* Large central pad */}
        <path d="M50 42 C65 42, 75 52, 75 68 C75 82, 62 92, 50 92 C38 92, 25 82, 25 68 C25 52, 35 42, 50 42 Z" />
        {/* Four toe pads */}
        <circle cx="28" cy="30" r="9" />
        <circle cx="43" cy="18" r="9" />
        <circle cx="57" cy="18" r="9" />
        <circle cx="72" cy="30" r="9" />
      </svg>
    </motion.div>
  );
};
