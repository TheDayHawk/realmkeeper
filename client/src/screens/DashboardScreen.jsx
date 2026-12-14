import React from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  Sparkles,
  CheckCircle2,
  Flame,
  Trophy,
  ArrowRight,
  ScrollText,
  Skull,
} from 'lucide-react';
import { REGIONS } from '../data/regions.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { getGlobalRestoration, BOSS_MAX_HP } from '../utils/rewards.js';
import RegionIllustration from '../components/RegionIllustration.jsx';

export default function DashboardScreen({
  gameState,
  activeQuest,
  onSelectRegion,
  onResumeQuest,
  onOpenBoss,
  onOpenQuests,
}) {
  const globalRestoration = getGlobalRestoration(gameState.regionRestoration);
  const completedTotal = gameState.completedQuests.length;
  const recentAchievements = ACHIEVEMENTS.filter((a) => gameState.achievements.includes(a.id)).slice(-3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-8 relative z-10">
      {/* Global Kingdom Restoration Banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="rpg-panel rounded-2xl p-6 relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
              <Sparkles className="w-4 h-4" />
              <span>Kingdom of Aetheria</span>
            </div>
            <h1 className="font-fantasy text-2xl sm:text-4xl font-bold text-gold-gradient">
              Kingdom Restoration: {globalRestoration}%
            </h1>
            <p className="text-sm text-slate-300">
              Complete real-world chores and submit before-and-after proof to the AI Guardian to
              drive back The Procrastination.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onOpenQuests}
              className="rpg-btn-gold px-5 py-2.5 rounded-xl font-fantasy font-bold text-sm flex items-center gap-2 cursor-pointer"
            >
              <ScrollText className="w-4 h-4" />
              <span>Browse Quests</span>
            </button>
            <button
              onClick={onOpenBoss}
              className="px-5 py-2.5 rounded-xl font-fantasy font-bold text-sm bg-rose-950/70 hover:bg-rose-900/70 text-rose-200 border border-rose-500/40 flex items-center gap-2 transition cursor-pointer"
            >
              <Skull className="w-4 h-4 text-rose-400" />
              <span>Boss HP: {gameState.bossHp}/{BOSS_MAX_HP}</span>
            </button>
          </div>
        </div>

        {/* Animated Global Progress Bar */}
        <div className="mt-5">
          <div className="w-full h-4 rounded-full bg-slate-950/90 border border-amber-400/25 overflow-hidden p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${globalRestoration}%` }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-emerald-400 to-cyan-400 shadow-[0_0_16px_rgba(52,211,153,0.6)]"
            />
          </div>
        </div>
      </motion.section>

      {/* Stats + Active Mission Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Active Mission Card */}
        <div className="lg:col-span-2 rpg-panel-violet rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-fantasy text-lg font-bold text-violet-200">Current Active Mission</h2>
            {activeQuest && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/40">
                In Progress
              </span>
            )}
          </div>

          {activeQuest ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-black/30 rounded-xl p-4 border border-white/10">
              <div>
                <h3 className="font-fantasy text-xl font-bold text-white">{activeQuest.name}</h3>
                <p className="text-sm text-slate-300 mt-1">{activeQuest.description}</p>
              </div>
              <button
                onClick={onResumeQuest}
                className="rpg-btn-emerald px-5 py-2.5 rounded-xl font-fantasy font-bold text-sm shrink-0 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Resume Mission</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-black/25 rounded-xl p-4 border border-dashed border-violet-400/30">
              <p className="text-sm text-slate-300">
                No active mission right now. Select a region below or open the Quest Board to begin!
              </p>
              <button
                onClick={onOpenQuests}
                className="px-4 py-2 rounded-xl bg-violet-600/30 hover:bg-violet-600/50 border border-violet-400/40 text-violet-200 text-sm font-semibold shrink-0 cursor-pointer transition"
              >
                Accept a Quest
              </button>
            </div>
          )}
        </div>

        {/* Quick Stats & Recent Achievements */}
        <div className="rpg-panel rounded-2xl p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Missions Done</span>
              </div>
              <div className="text-2xl font-fantasy font-bold text-white mt-1">{completedTotal}</div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>Daily Streak</span>
              </div>
              <div className="text-2xl font-fantasy font-bold text-amber-300 mt-1">
                {gameState.streak} {gameState.streak === 1 ? 'Day' : 'Days'}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2">
              <Trophy className="w-3.5 h-3.5" />
              <span>Recent Achievements</span>
            </div>
            {recentAchievements.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {recentAchievements.map((ach) => (
                  <span
                    key={ach.id}
                    className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs font-medium"
                  >
                    {ach.name}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">Complete your first verified quest to unlock badges.</p>
            )}
          </div>
        </div>
      </div>

      {/* Illustrated 5-Region Kingdom Map */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-fantasy text-2xl font-bold text-amber-200">
              World Map of Aetheria
            </h2>
            <p className="text-sm text-slate-400">
              Click any unlocked realm to view and accept its restoration quests.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REGIONS.map((region, idx) => {
            const unlocked = gameState.unlockedRegions.includes(region.id);
            const restoration = gameState.regionRestoration[region.id] || 0;
            const regionCompletedCount = gameState.completedQuests.filter(
              (q) => q.regionId === region.id
            ).length;

            return (
              <motion.div
                key={region.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                whileHover={unlocked ? { y: -4 } : undefined}
                onClick={() => unlocked && onSelectRegion(region.id)}
                className={`rounded-2xl p-5 bg-gradient-to-b ${region.gradient} border ${
                  unlocked
                    ? `${region.borderColor} cursor-pointer hover:shadow-2xl`
                    : 'border-white/10 opacity-70 cursor-not-allowed'
                } transition-all flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <RegionIllustration
                    regionId={region.id}
                    restoration={restoration}
                    locked={!unlocked}
                  />

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className={`font-fantasy text-xl font-bold ${region.accentText}`}>
                        {region.name}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium">{region.subtitle}</p>
                    </div>
                    {!unlocked ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/90 border border-white/15 text-xs text-slate-300">
                        <Lock className="w-3 h-3" />
                        <span>{region.unlockRequirement} Quests</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-black/40 border border-white/15 text-xs font-bold text-slate-200">
                        {regionCompletedCount} Done
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{region.lore}</p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Restoration</span>
                    <span className="font-bold text-white">{restoration}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-950/90 border border-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${region.barColor} transition-all duration-700`}
                      style={{ width: `${restoration}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
