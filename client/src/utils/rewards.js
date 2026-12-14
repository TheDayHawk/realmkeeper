export const DIFFICULTY_CONFIG = {
  Easy: {
    xp: 50,
    coins: 10,
    bossDamage: 10,
    restorationBoost: 34,
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
  },
  Medium: {
    xp: 100,
    coins: 20,
    bossDamage: 20,
    restorationBoost: 35,
    badge: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
  },
  Hard: {
    xp: 150,
    coins: 30,
    bossDamage: 35,
    restorationBoost: 45,
    badge: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
  },
};

export const BOSS_MAX_HP = 150;

export function getLevelFromXp(xp) {
  // 150 XP per level for snappy, rewarding progression
  const level = Math.floor(xp / 150) + 1;
  const currentLevelXp = xp % 150;
  const xpForNextLevel = 150;
  const progressPct = Math.round((currentLevelXp / xpForNextLevel) * 100);
  return { level, currentLevelXp, xpForNextLevel, progressPct };
}

export function getGlobalRestoration(regionRestoration) {
  const values = Object.values(regionRestoration || {});
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Math.round(sum / values.length);
}
