import React, { useMemo } from 'react';

export default function ParticleBackground() {
  const particles = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: `${(i * 41) % 100}%`,
      top: `${(i * 67) % 100}%`,
      size: 2 + (i % 4),
      duration: 5 + (i % 6),
      delay: (i % 5) * 0.7,
      color:
        i % 3 === 0
          ? 'bg-amber-300/45 shadow-[0_0_10px_rgba(251,191,36,0.6)]'
          : i % 3 === 1
          ? 'bg-violet-400/40 shadow-[0_0_10px_rgba(167,139,250,0.55)]'
          : 'bg-emerald-400/35 shadow-[0_0_10px_rgba(52,211,153,0.5)]',
    }));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-violet-700/15 blur-[130px]" />
      <div className="absolute bottom-0 right-0 w-[620px] h-[360px] rounded-full bg-amber-600/10 blur-[140px]" />
      {particles.map((p) => (
        <span
          key={p.id}
          className={`absolute rounded-full ${p.color} animate-float-slow`}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
