import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * EmptyState Component.
 * Displayed when no accounts are currently being tracked.
 * Features floating Zzz sleep icons and an interactive cat emoji that
 * "wakes up" and opens its eyes when hovered.
 */
export const EmptyState: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="flex flex-col items-center justify-center p-12 text-center bg-white/75 backdrop-blur-md rounded-[2.5rem] border border-pink-100/60 shadow-[0_8px_30px_rgba(255,182,193,0.15)] max-w-md mx-auto mt-12 relative overflow-hidden"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 180, damping: 20 }}
    >
      <div className="relative mb-6 select-none">
        {/* Floating sleep Zzz symbols (only float when cat is asleep) */}
        {!isHovered && (
          <>
            <motion.span
              className="absolute -top-3 -right-2 text-xl font-extrabold text-pink-400/80"
              animate={{
                y: [0, -20],
                x: [0, 8],
                opacity: [0, 1, 0],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: 0,
                ease: "easeInOut"
              }}
            >
              z
            </motion.span>
            <motion.span
              className="absolute -top-6 -right-6 text-lg font-bold text-pink-300/80"
              animate={{
                y: [0, -18],
                x: [0, -6],
                opacity: [0, 1, 0],
                scale: [0.8, 1.1, 0.8]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: 1,
                ease: "easeInOut"
              }}
            >
              z
            </motion.span>
            <motion.span
              className="absolute -top-9 -right-1 text-sm font-semibold text-pink-200/80"
              animate={{
                y: [0, -15],
                x: [0, 4],
                opacity: [0, 1, 0],
                scale: [0.8, 1.0, 0.8]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: 2,
                ease: "easeInOut"
              }}
            >
              z
            </motion.span>
          </>
        )}

        {/* Sleeping Cat Emoji that wakes up on hover */}
        <motion.div
          className="text-7xl filter drop-shadow-[0_6px_10px_rgba(255,182,193,0.3)] flex items-center justify-center h-24 w-24"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          animate={isHovered ? {
            scale: 1.15,
            rotate: [0, -5, 5, -5, 0],
            y: -5
          } : {
            scale: 1,
            rotate: 0,
            y: 0
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          {isHovered ? '😺✨' : '💤🐈'}
        </motion.div>
      </div>

      <h3 className="text-xl font-extrabold text-slate-700 mb-2">Vườn đang trống...</h3>
      <p className="text-sm font-semibold text-slate-400 max-w-xs leading-relaxed">
        Thêm tài khoản ở phía trên để đánh thức boss và bắt đầu theo dõi thời gian hồi phục đi meow! 🐾
      </p>

      {/* Decorative Paw Marks */}
      <div className="absolute -bottom-6 -left-6 text-pink-100 opacity-20 text-6xl transform -rotate-12 pointer-events-none select-none">
        🐾
      </div>
      <div className="absolute -top-6 -right-6 text-pink-100 opacity-20 text-6xl transform rotate-45 pointer-events-none select-none">
        🐾
      </div>
    </motion.div>
  );
};
