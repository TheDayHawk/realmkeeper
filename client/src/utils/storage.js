import { BOSS_MAX_HP } from './rewards.js';
import { REGIONS } from '../data/regions.js';

const STORAGE_KEY = 'realmkeeper_save_v1';

export function getInitialState() {
  return {
    hasStarted: false,
    username: '',
    characterId: 'warrior',
    level: 1,
    xp: 0,
    coins: 0,
    streak: 1,
    lastActiveDate: new Date().toISOString().slice(0, 10),
    bossHp: BOSS_MAX_HP,
    bossDefeated: false,
    soundMuted: false,
    regionRestoration: {
      forgotten_village: 0,
      enchanted_forest: 0,
      crystal_river: 0,
      ancient_library: 0,
      shadow_castle: 0,
    },
    unlockedRegions: ['forgotten_village', 'enchanted_forest', 'crystal_river'],
    completedQuests: [], // { missionInstanceId, questId, questName, regionId, difficulty, xpEarned, coinsEarned, bossDamage, score, withinTimeLimit, completedAt }
    customQuests: [],
    achievements: [], // array of achievement ids
  };
}

export function loadGameState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialState();
    const parsed = JSON.parse(raw);
    const base = getInitialState();
    const merged = {
      ...base,
      ...parsed,
      regionRestoration: {
        ...base.regionRestoration,
        ...(parsed.regionRestoration || {}),
      },
      unlockedRegions: Array.isArray(parsed.unlockedRegions)
        ? parsed.unlockedRegions
        : base.unlockedRegions,
      completedQuests: Array.isArray(parsed.completedQuests) ? parsed.completedQuests : [],
      customQuests: Array.isArray(parsed.customQuests) ? parsed.customQuests : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
    };
    return updateDailyStreak(merged);
  } catch {
    return getInitialState();
  }
}

export function saveGameState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetGameState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return getInitialState();
}

function updateDailyStreak(state) {
  const today = new Date().toISOString().slice(0, 10);
  if (!state.lastActiveDate) {
    return { ...state, lastActiveDate: today, streak: 1 };
  }
  if (state.lastActiveDate === today) {
    return state;
  }
  const prev = new Date(state.lastActiveDate);
  const curr = new Date(today);
  const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return { ...state, lastActiveDate: today, streak: (state.streak || 0) + 1 };
  }
  return { ...state, lastActiveDate: today, streak: 1 };
}

export function computeUnlockedRegions(completedCount) {
  return REGIONS.filter((r) => completedCount >= r.unlockRequirement).map((r) => r.id);
}
