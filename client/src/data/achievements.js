export const ACHIEVEMENTS = [
  {
    id: 'first_spark',
    name: 'First Spark of Light',
    description: 'Complete your very first AI-verified quest.',
    icon: 'Sparkles',
    check: (state) => state.completedQuests.length >= 1,
  },
  {
    id: 'speed_runner',
    name: 'Swift Realmkeeper',
    description: 'Complete a verified quest within the suggested time limit.',
    icon: 'Zap',
    check: (state) => state.completedQuests.some((q) => q.withinTimeLimit),
  },
  {
    id: 'village_savior',
    name: 'Hearthkeeper',
    description: 'Reach 100% restoration in any region of Aetheria.',
    icon: 'Crown',
    check: (state) => Object.values(state.regionRestoration).some((pct) => pct >= 100),
  },
  {
    id: 'five_quests',
    name: 'Bane of Clutter',
    description: 'Complete 5 verified quests across the kingdom.',
    icon: 'ShieldCheck',
    check: (state) => state.completedQuests.length >= 5,
  },
  {
    id: 'boss_slayer',
    name: 'Dawnbringer',
    description: 'Defeat The Procrastination Wraith in the Boss Battle.',
    icon: 'Swords',
    check: (state) => state.bossHp <= 0,
  },
  {
    id: 'coin_hoarder',
    name: 'Royal Treasurer',
    description: 'Accumulate 100 or more Gold Coins.',
    icon: 'Coins',
    check: (state) => state.coins >= 100,
  },
];
