import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function ConfettiBurst({ active }) {
  const pieces = useMemo(() => {
    const colors = ['#fbbf24', '#34d399', '#a78bfa', '#38bdf8', '#fb7185'];
    return Array.from({ length: 36 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 520,
      y: -120 - Math.random() * 240,
      rotate: (Math.random() - 0.5) * 540,
      color: colors[i % colors.length],
      size: 6 + (i % 6),
    }));
  }, [active]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{
            opacity: [1, 1, 0],
            x: p.x,
            y: [0, p.y, p.y + 380],
            scale: [0.6, 1.15, 0.8],
            rotate: p.rotate,
          }}
          transition={{ duration: 1.9, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.id % 2 === 0 ? '9999px' : '2px',
            boxShadow: `0 0 10px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}
