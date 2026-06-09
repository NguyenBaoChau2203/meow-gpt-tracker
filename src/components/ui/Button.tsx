import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  className?: string;
}

/**
 * Reusable Button component styled with Taste-Skill guidelines.
 * Includes interactive hover/click animations using Framer Motion
 * and high-contrast soft color variants.
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const baseStyle = "px-6 py-3 rounded-2xl font-bold text-sm tracking-wide transition-all focus:outline-none focus:ring-4 focus:ring-pink-200/50 flex items-center justify-center gap-2 select-none";

  const variants = {
    primary: "bg-linear-to-r from-pink-400 to-rose-400 text-white shadow-[0_6px_20px_-5px_rgba(255,123,136,0.35)] hover:from-pink-500 hover:to-rose-500 hover:shadow-[0_8px_25px_rgba(255,123,136,0.5)]",
    secondary: "bg-pink-100/70 text-pink-600 hover:bg-pink-200/80 border border-pink-200/40",
    danger: "bg-rose-50 text-rose-500 hover:bg-rose-100/80 border border-rose-200/30",
    ghost: "bg-transparent text-pink-500 hover:bg-pink-50/70"
  };

  return (
    <motion.button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.025, y: -1 }}
      whileTap={{ scale: 0.975, y: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};
