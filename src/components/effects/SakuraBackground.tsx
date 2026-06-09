import React, { useState } from 'react';

interface Petal {
  id: number;
  left: number; // percentage
  delay: number; // seconds
  duration: number; // seconds
  size: number; // pixels
  color: string;
  swayDir: number; // 1 or -1
  rotation: number; // degrees
}

const PETAL_COLORS = [
  '#FFB7B2', // Soft salmon-pink
  '#FFC6FF', // Pale lavender-pink
  '#FFA2AC', // Bright sakura pink
  '#FFE5EC', // Very pale pink
  '#FFC2D1', // Medium rose pink
];

/**
 * SakuraBackground Component.
 * Generates slow-falling cherry blossom petals that sway side to side.
 */
export const SakuraBackground: React.FC = () => {
  // Initialize petals lazily only on mount to prevent purity/effect lint issues
  const [petals] = useState<Petal[]>(() =>
    Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 15, // between 10s and 25s
      size: 10 + Math.random() * 14, // between 10px and 24px
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      swayDir: Math.random() > 0.5 ? 1 : -1,
      rotation: Math.random() * 360,
    }))
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Dynamic Keyframes injection so it works out-of-the-box */}
      <style>{`
        @keyframes sakura-fall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.85;
          }
          90% {
            opacity: 0.85;
          }
          100% {
            transform: translateY(105vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes sakura-sway {
          0%, 100% {
            margin-left: 0px;
          }
          50% {
            margin-left: 35px;
          }
        }
      `}</style>
      
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.left}%`,
            top: '-30px',
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            opacity: 0,
            animation: `
              sakura-fall ${petal.duration}s linear infinite,
              sakura-sway ${petal.duration / 3}s ease-in-out infinite alternate
            `,
            animationDelay: `${petal.delay}s`,
          }}
        >
          <svg
            viewBox="0 0 100 100"
            fill={petal.color}
            className="w-full h-full transform"
            style={{
              transform: `rotate(${petal.rotation}deg)`,
            }}
          >
            {/* Cherry Blossom Petal Shape */}
            <path d="M50 0 C65 30, 95 40, 75 75 C55 95, 45 90, 35 75 C15 40, 35 30, 50 0 Z" />
          </svg>
        </div>
      ))}
    </div>
  );
};
