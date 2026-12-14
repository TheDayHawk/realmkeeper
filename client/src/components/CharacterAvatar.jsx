import React from 'react';

export function CharacterAvatar({ characterId = 'warrior', size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-28 h-28',
    xl: 'w-36 h-36',
  };

  const sizeClass = sizes[size] || sizes.md;

  if (characterId === 'mage') {
    return (
      <div
        className={`${sizeClass} relative rounded-2xl bg-gradient-to-br from-violet-600/30 via-indigo-950 to-slate-950 border border-violet-400/50 flex items-center justify-center overflow-hidden shadow-lg shadow-violet-500/20 ${className}`}
      >
        <svg viewBox="0 0 100 100" className="w-[88%] h-[88%]">
          <defs>
            <linearGradient id="mageRobe" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          {/* Aura */}
          <circle cx="50" cy="48" r="38" fill="#a78bfa" opacity="0.14" />
          {/* Robe */}
          <path d="M24 92 L36 56 L64 56 L76 92 Z" fill="url(#mageRobe)" />
          {/* Hood / Hat */}
          <path d="M28 48 L50 12 L72 48 Z" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="2" />
          <ellipse cx="50" cy="48" rx="24" ry="6" fill="#5b21b6" stroke="#c4b5fd" strokeWidth="1.5" />
          {/* Glowing Eyes */}
          <circle cx="44" cy="54" r="2.5" fill="#fde047" />
          <circle cx="56" cy="54" r="2.5" fill="#fde047" />
          {/* Arcane Orb */}
          <circle cx="76" cy="62" r="7" fill="#38bdf8" opacity="0.9" />
          <circle cx="76" cy="62" r="11" fill="#38bdf8" opacity="0.25" />
        </svg>
      </div>
    );
  }

  if (characterId === 'ranger') {
    return (
      <div
        className={`${sizeClass} relative rounded-2xl bg-gradient-to-br from-emerald-600/30 via-teal-950 to-slate-950 border border-emerald-400/50 flex items-center justify-center overflow-hidden shadow-lg shadow-emerald-500/20 ${className}`}
      >
        <svg viewBox="0 0 100 100" className="w-[88%] h-[88%]">
          <circle cx="50" cy="48" r="38" fill="#34d399" opacity="0.14" />
          {/* Cloak */}
          <path d="M22 92 L34 54 L66 54 L78 92 Z" fill="#065f46" stroke="#6ee7b7" strokeWidth="1.5" />
          {/* Hood */}
          <path d="M32 54 C32 24, 68 24, 68 54 Z" fill="#047857" stroke="#6ee7b7" strokeWidth="1.5" />
          {/* Face shadow */}
          <circle cx="50" cy="46" r="11" fill="#0f172a" />
          {/* Glowing Eyes */}
          <circle cx="45" cy="45" r="2.3" fill="#6ee7b7" />
          <circle cx="55" cy="45" r="2.3" fill="#6ee7b7" />
          {/* Bow */}
          <path d="M75 24 Q90 50 75 76" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
          <line x1="75" y1="24" x2="75" y2="76" stroke="#e2e8f0" strokeWidth="1" opacity="0.7" />
        </svg>
      </div>
    );
  }

  // Default: Warrior
  return (
    <div
      className={`${sizeClass} relative rounded-2xl bg-gradient-to-br from-amber-500/30 via-orange-950 to-slate-950 border border-amber-400/50 flex items-center justify-center overflow-hidden shadow-lg shadow-amber-500/20 ${className}`}
    >
      <svg viewBox="0 0 100 100" className="w-[88%] h-[88%]">
        <circle cx="50" cy="48" r="38" fill="#f59e0b" opacity="0.15" />
        {/* Armor */}
        <path d="M22 92 L32 56 L68 56 L78 92 Z" fill="#78350f" stroke="#fcd34d" strokeWidth="1.8" />
        {/* Helmet */}
        <path d="M34 52 L36 26 L50 18 L64 26 L66 52 Z" fill="#92400e" stroke="#fde68a" strokeWidth="2" />
        {/* Visor */}
        <rect x="40" y="38" width="20" height="6" rx="2" fill="#0f172a" />
        <circle cx="45" cy="41" r="2" fill="#fbbf24" />
        <circle cx="55" cy="41" r="2" fill="#fbbf24" />
        {/* Sword */}
        <line x1="78" y1="22" x2="78" y2="72" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="71" y1="60" x2="85" y2="60" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function GuardianAvatar({ inspecting = false }) {
  return (
    <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
      <div
        className={`absolute inset-0 rounded-full bg-gradient-to-tr from-violet-500/40 via-amber-400/30 to-cyan-400/40 blur-xl ${
          inspecting ? 'animate-ping' : 'animate-pulse-glow'
        }`}
      />
      <div className="relative w-28 h-28 rounded-full bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-950 border-2 border-amber-300/60 flex items-center justify-center shadow-[0_0_35px_rgba(167,139,250,0.45)]">
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          {/* Halo */}
          <circle cx="50" cy="50" r="42" fill="none" stroke="#fcd34d" strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Robed Sentinel */}
          <path d="M26 84 L38 42 L62 42 L74 84 Z" fill="#312e81" stroke="#c4b5fd" strokeWidth="1.5" />
          <circle cx="50" cy="34" r="13" fill="#1e1b4b" stroke="#fcd34d" strokeWidth="1.8" />
          {/* All-Seeing Eyes */}
          <circle cx="45" cy="34" r="2.5" fill="#38bdf8" />
          <circle cx="55" cy="34" r="2.5" fill="#38bdf8" />
          <polygon points="50,23 53,28 47,28" fill="#fde047" />
        </svg>
      </div>
    </div>
  );
}

export function BossWraithIllustration({ defeated = false }) {
  return (
    <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
      <div
        className={`absolute inset-0 rounded-full blur-2xl transition-all duration-700 ${
          defeated ? 'bg-amber-400/35' : 'bg-rose-600/35 animate-pulse-glow'
        }`}
      />
      <svg
        viewBox="0 0 120 120"
        className={`relative w-40 h-40 transition-all duration-700 ${
          defeated ? 'opacity-30 scale-90 grayscale' : 'animate-float-slow'
        }`}
      >
        {/* Dark Wings / Cloak */}
        <path
          d="M15 90 Q35 40 60 22 Q85 40 105 90 Q80 78 60 98 Q40 78 15 90 Z"
          fill="#2e1065"
          stroke="#fb7185"
          strokeWidth="2"
        />
        {/* Crown of Shadows */}
        <polygon points="44,30 50,14 60,26 70,14 76,30" fill="#4c0519" stroke="#fda4af" strokeWidth="1.5" />
        {/* Wraith Face */}
        <ellipse cx="60" cy="48" rx="16" ry="20" fill="#09090b" stroke="#f43f5e" strokeWidth="1.5" />
        {/* Burning Eyes */}
        <ellipse cx="53" cy="46" rx="3.5" ry="2.2" fill={defeated ? '#64748b' : '#fb7185'} />
        <ellipse cx="67" cy="46" rx="3.5" ry="2.2" fill={defeated ? '#64748b' : '#fb7185'} />
        {/* Core */}
        <circle cx="60" cy="72" r="7" fill={defeated ? '#fde047' : '#e11d48'} opacity="0.85" />
      </svg>
    </div>
  );
}
