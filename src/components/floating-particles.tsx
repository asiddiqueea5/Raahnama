"use client";

import { motion } from "framer-motion";

const particles = [
  { id: 1, left: 8, top: 15, size: 3, duration: 6, delay: 0 },
  { id: 2, left: 18, top: 72, size: 5, duration: 8, delay: 1 },
  { id: 3, left: 28, top: 35, size: 4, duration: 7, delay: 2 },
  { id: 4, left: 40, top: 80, size: 3, duration: 9, delay: 1 },
  { id: 5, left: 52, top: 18, size: 6, duration: 8, delay: 0 },
  { id: 6, left: 63, top: 60, size: 4, duration: 7, delay: 3 },
  { id: 7, left: 75, top: 28, size: 5, duration: 10, delay: 2 },
  { id: 8, left: 88, top: 75, size: 3, duration: 6, delay: 1 },
  { id: 9, left: 92, top: 12, size: 4, duration: 9, delay: 0 },
  { id: 10, left: 15, top: 48, size: 5, duration: 8, delay: 2 },
];

export default function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/40"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}