import React from 'react';
import { motion } from 'framer-motion';
import { Skull, Swords, Crown, Sparkles, ArrowRight } from 'lucide-react';
import { BossWraithIllustration, CharacterAvatar } from '../components/CharacterAvatar.jsx';
import { BOSS_MAX_HP, getLevelFromXp } from '../utils/rewards.js';

export default function BossBattleScreen({ gameState, onOpenQuests, onResetBoss }) {
  const { level } = getLevelFromXp(gameState.xp);
  const bossHpPct = Math.max(0, Math.round((gameState.bossHp / BOSS_MAX_HP) * 100));
  const defeated = gameState.bossHp <= 0;

  const recentStrikes = gameState.completedQuests.slice(-5).reverse();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6 relative z-10">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/35 text-rose-300 text-xs font-bold uppercase tracking-widest">
          <Skull className="w-3.5 h-3.5" />
          <span>Final Confrontation</span>
        </div>
        <h1 className="font-fantasy text-3xl sm:text-5xl font-black text-gold-gradient">
          The Procrastination Wraith
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Every verified chore strikes the Wraith directly. Easy quests deal 10 damage, Medium deal
          20, and Hard quests deal 35 damage!
        </p>
      </div>

      {/* Main Arena */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rpg-panel rounded-2xl p-6 sm:p-8 border ${
          defeated ? 'border-amber-400/60' : 'border-rose-500/40'
        } space-y-6`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Player Side */}
          <div className="flex flex-col items-center text-center space-y-2 p-4 rounded-2xl bg-black/30 border border-white/10">
            <CharacterAvatar characterId={gameState.characterId} size="lg" />
            <div className="font-fantasy text-lg font-bold text-amber-200">
              {gameState.username}
            </div>
            <div className="text-xs text-slate-300">
              Level {level} • {gameState.xp} Total XP
            </div>
          </div>

          {/* VS / Victory Banner */}
          <div className="text-center space-y-3">
            {defeated ? (
              <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-400/40 space-y-2">
                <Crown className="w-10 h-10 text-amber-300 mx-auto" />
                <h2 className="font-fantasy text-2xl font-bold text-amber-200">
                  VICTORY OVER CHAOS!
                </h2>
                <p className="text-xs text-amber-100/90">
                  The Procrastination Wraith has shattered into golden light. Aetheria hails you as
                  its Eternal Realmkeeper!
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <Swords className="w-10 h-10 text-rose-400 mx-auto animate-pulse" />
                <div className="font-fantasy text-xl font-bold text-rose-200">
                  Battle in Progress
                </div>
                <p className="text-xs text-slate-400">
                  Complete AI-verified quests to deal damage.
                </p>
              </div>
            )}
          </div>

          {/* Boss Side */}
          <div className="flex flex-col items-center text-center space-y-3 p-4 rounded-2xl bg-black/35 border border-rose-500/25">
            <BossWraithIllustration defeated={defeated} />
            <div className="w-full space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-rose-300">Wraith HP</span>
                <span className="text-white">
                  {gameState.bossHp} / {BOSS_MAX_HP}
                </span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-slate-950 border border-rose-500/30 overflow-hidden">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: `${bossHpPct}%` }}
                  transition={{ duration: 0.7 }}
                  className="h-full bg-gradient-to-r from-rose-600 via-red-500 to-amber-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={onOpenQuests}
            className="rpg-btn-gold px-6 py-3 rounded-xl font-fantasy font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{defeated ? 'Continue Restoring Realms' : 'Accept a Quest to Attack'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {defeated && (
            <button
              onClick={onResetBoss}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white cursor-pointer"
            >
              Challenge Wraith Again
            </button>
          )}
        </div>
      </motion.div>

      {/* Combat Log */}
      <div className="rpg-panel rounded-2xl p-6 space-y-3">
        <h3 className="font-fantasy text-lg font-bold text-amber-200">Recent Battle Strikes</h3>
        {recentStrikes.length > 0 ? (
          <div className="space-y-2">
            {recentStrikes.map((q) => (
              <div
                key={q.missionInstanceId}
                className="flex items-center justify-between p-3 rounded-xl bg-black/30 border border-white/10 text-sm"
              >
                <div>
                  <span className="font-semibold text-white">{q.questName}</span>
                  <span className="text-xs text-slate-400 ml-2">({q.difficulty})</span>
                </div>
                <span className="font-fantasy font-bold text-rose-300">-{q.bossDamage} Boss HP</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">
            No strikes landed yet. Complete your first AI-verified quest to wound the Wraith!
          </p>
        )}
      </div>
    </div>
  );
}
