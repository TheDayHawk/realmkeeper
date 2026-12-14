import React from 'react';

/**
 * Custom illustrated fantasy region scene that visually transforms
 * from corrupted darkness to luminous restoration as percentage increases.
 */
export default function RegionIllustration({ regionId, restoration = 0, locked = false }) {
  const isRestored = restoration >= 60;
  const glowOpacity = Math.min(1, 0.15 + (restoration / 100) * 0.85);

  return (
    <div className="relative w-full h-28 rounded-xl overflow-hidden border border-white/10 bg-slate-950">
      <svg viewBox="0 0 320 110" className={`w-full h-full ${locked ? 'grayscale opacity-45' : ''}`}>
        {/* Sky backdrop */}
        <defs>
          <linearGradient id={`sky-${regionId}`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={
                regionId === 'forgotten_village'
                  ? isRestored ? '#451a03' : '#18181b'
                  : regionId === 'enchanted_forest'
                  ? isRestored ? '#064e3b' : '#0f172a'
                  : regionId === 'crystal_river'
                  ? isRestored ? '#0c4a6e' : '#1e1b4b'
                  : regionId === 'ancient_library'
                  ? isRestored ? '#4c1d95' : '#18181b'
                  : isRestored ? '#701a75' : '#09090b'
              }
            />
            <stop offset="100%" stopColor="#050711" />
          </linearGradient>
        </defs>
        <rect width="320" height="110" fill={`url(#sky-${regionId})`} />

        {/* Stars / Magical sparkles */}
        <circle cx="40" cy="22" r="1.5" fill="#fde68a" opacity={glowOpacity} />
        <circle cx="115" cy="14" r="1.8" fill="#c4b5fd" opacity={glowOpacity} />
        <circle cx="245" cy="24" r="1.5" fill="#6ee7b7" opacity={glowOpacity} />
        <circle cx="290" cy="18" r="2" fill="#fde68a" opacity={glowOpacity} />

        {/* Region-specific silhouettes */}
        {regionId === 'forgotten_village' && (
          <>
            <path d="M0 95 Q80 75 160 90 T320 88 L320 110 L0 110 Z" fill="#1c1917" />
            {/* Cottages */}
            <polygon points="48,88 70,62 92,88" fill="#44403c" />
            <rect x="54" y="80" width="32" height="18" fill="#292524" />
            <rect x="64" y="84" width="8" height="8" fill={restoration > 0 ? '#fbbf24' : '#1c1917'} opacity={glowOpacity} />
            <polygon points="150,86 180,52 210,86" fill="#44403c" />
            <rect x="158" y="76" width="44" height="22" fill="#292524" />
            <rect x="174" y="82" width="10" height="10" fill={restoration > 0 ? '#fbbf24' : '#1c1917'} opacity={glowOpacity} />
          </>
        )}

        {regionId === 'enchanted_forest' && (
          <>
            <path d="M0 95 Q160 80 320 95 L320 110 L0 110 Z" fill="#064e3b" opacity="0.6" />
            {/* Trees */}
            <polygon points="45,92 65,34 85,92" fill={restoration > 0 ? '#059669' : '#1f2937'} />
            <polygon points="110,94 135,24 160,94" fill={restoration > 0 ? '#10b981' : '#1e293b'} />
            <polygon points="215,92 240,36 265,92" fill={restoration > 0 ? '#059669' : '#1f2937'} />
            <circle cx="135" cy="45" r="5" fill="#6ee7b7" opacity={glowOpacity} />
            <circle cx="240" cy="54" r="4" fill="#a7f3d0" opacity={glowOpacity} />
          </>
        )}

        {regionId === 'crystal_river' && (
          <>
            <path d="M0 78 L85 50 L165 76 L245 48 L320 75 L320 110 L0 110 Z" fill="#0f172a" />
            <path
              d="M0 95 Q90 80 175 94 T320 88 L320 110 L0 110 Z"
              fill={restoration > 0 ? '#0ea5e9' : '#1e293b'}
              opacity={0.45 + restoration / 200}
            />
            <path d="M60 98 Q140 90 240 98" stroke="#bae6fd" strokeWidth="2" fill="none" opacity={glowOpacity} />
          </>
        )}

        {regionId === 'ancient_library' && (
          <>
            <rect x="35" y="42" width="18" height="68" fill="#312e81" />
            <rect x="85" y="34" width="22" height="76" fill="#3b0764" />
            <rect x="215" y="34" width="22" height="76" fill="#3b0764" />
            <rect x="265" y="42" width="18" height="68" fill="#312e81" />
            <polygon points="115,42 160,18 205,42" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="1" />
            <circle cx="160" cy="56" r="9" fill="#fde047" opacity={glowOpacity * 0.75} />
          </>
        )}

        {regionId === 'shadow_castle' && (
          <>
            <rect x="95" y="42" width="26" height="68" fill="#18181b" stroke="#fb7185" strokeWidth="0.8" />
            <polygon points="92,42 108,16 124,42" fill="#3f3f46" />
            <rect x="140" y="28" width="40" height="82" fill="#09090b" stroke="#fb7185" strokeWidth="1" />
            <polygon points="136,28 160,6 184,28" fill="#4c0519" />
            <rect x="198" y="42" width="26" height="68" fill="#18181b" stroke="#fb7185" strokeWidth="0.8" />
            <polygon points="195,42 211,16 227,42" fill="#3f3f46" />
            <circle cx="160" cy="55" r="7" fill={isRestored ? '#fbbf24' : '#e11d48'} opacity="0.85" />
          </>
        )}
      </svg>

      {restoration >= 100 && (
        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/25 text-emerald-200 border border-emerald-400/40">
          Restored
        </span>
      )}
    </div>
  );
}
