import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Taste-Skill styled Card component.
 * Features ultra-rounded corners, subtle glassmorphic backdrop, 
 * soft pink-tinted shadows, and a gentle bouncy float-up hover effect.
 */
export const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    <motion.div
      className={`bg-white/90 backdrop-blur-md border border-pink-100/70 rounded-3xl p-6 shadow-[0_8px_30px_rgba(255,182,193,0.18)] hover:shadow-[0_15px_35px_rgba(255,182,193,0.3)] transition-shadow duration-300 ${className}`}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};
