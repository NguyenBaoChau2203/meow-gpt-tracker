import React from 'react';
import { motion } from 'framer-motion';

interface RunningCatProgressProps {
  percent: number;
}

/**
 * RunningCatProgress Component.
 * Displays a horizontal progress bar where a cat icon (🐈) moves from left
 * to right based on the countdown status.
 * Uses Framer Motion for spring physics on movement and completion jump animations.
 */
export const RunningCatProgress: React.FC<RunningCatProgressProps> = ({ percent }) => {
  const isCompleted = percent >= 100;

  return (
    <div className="relative w-full h-3 bg-pink-100/40 rounded-full border border-pink-200/20 overflow-visible mt-6 mb-6">
      {/* Active progress track */}
      <motion.div
        className="h-full bg-linear-to-r from-pink-300 via-pink-400 to-rose-400 rounded-full"
        style={{ width: `${percent}%` }}
        animate={{ width: `${percent}%` }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
      />

      {/* Floating Cat Marker */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 text-2xl select-none pointer-events-none"
        style={{ left: `${percent}%`, x: '-50%' }}
        animate={{ left: `${percent}%` }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
      >
        <motion.div
          className="origin-bottom flex items-center gap-1"
          animate={isCompleted ? {
            y: [0, -6, 0],
            scale: [1, 1.1, 1],
            rotate: [0, -8, 8, -8, 0]
          } : {
            y: [0, -2, 0],
            rotate: [0, -4, 4, 0]
          }}
          transition={{
            duration: isCompleted ? 0.8 : 0.4,
            repeat: Infinity,
            ease: isCompleted ? "easeInOut" : "linear"
          }}
        >
          <span className="text-[0.8em] opacity-80">{isCompleted ? '👑' : '🐾'}</span>
          <span className="inline-block scale-x-[-1]">🐈</span>
        </motion.div>
      </motion.div>
    </div>
  );
};
