import React from 'react';
import { Trophy, History, RotateCcw, Sparkles, Coins, CheckCircle2 } from 'lucide-react';
import { CharacterAvatar } from '../components/CharacterAvatar.jsx';
import { CHARACTERS } from '../data/characters.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { getLevelFromXp, getGlobalRestoration } from '../utils/rewards.js';

export default function ProfileHistoryScreen({ gameState, onResetProgress }) {
  const character = CHARACTERS.find((c) => c.id === gameState.characterId) || CHARACTERS[0];
  const { level } = getLevelFromXp(gameState.xp);
  const globalRestoration = getGlobalRestoration(gameState.regionRestoration);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 relative z-10">
      {/* Hero Profile Card */}
      <div className="rpg-panel rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <CharacterAvatar characterId={gameState.characterId} size="lg" />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
              {character.name} • {character.title}
            </span>
            <h1 className="font-fantasy text-3xl font-bold text-white mt-0.5">
              {gameState.username}
            </h1>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-2 text-xs text-slate-300">
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                Level {level}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-violet-500/15 border border-violet-400/30 text-violet-200">
                {gameState.xp} Total XP
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-200">
                {gameState.coins} Gold Coins
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-200">
                {globalRestoration}% Kingdom Restored
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={onResetProgress}
          className="px-4 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/35 text-rose-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Campaign</span>
        </button>
      </div>

      {/* Achievements */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-300" />
          <h2 className="font-fantasy text-2xl font-bold text-amber-200">Achievements</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = gameState.achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-2xl p-4 border transition ${
                  unlocked
                    ? 'rpg-panel border-amber-400/45'
                    : 'bg-slate-950/60 border-white/10 opacity-55'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="font-fantasy font-bold text-white">{ach.name}</h3>
                  {unlocked && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <p className="text-xs text-slate-300">{ach.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quest History */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-violet-300" />
          <h2 className="font-fantasy text-2xl font-bold text-violet-200">
            Verified Quest Chronicle
          </h2>
        </div>

        {gameState.completedQuests.length > 0 ? (
          <div className="space-y-2.5">
            {gameState.completedQuests
              .slice()
              .reverse()
              .map((item) => (
                <div
                  key={item.missionInstanceId}
                  className="rpg-panel rounded-xl p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-fantasy font-bold text-white">{item.questName}</div>
                    <div className="text-xs text-slate-400">
                      {item.difficulty} • Score {item.score}/100 •{' '}
                      {new Date(item.completedAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold">
                    <span className="inline-flex items-center gap-1 text-violet-300">
                      <Sparkles className="w-3.5 h-3.5" />+{item.xpEarned} XP
                    </span>
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <Coins className="w-3.5 h-3.5" />+{item.coinsEarned}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="rpg-panel rounded-xl p-6 text-center text-sm text-slate-400">
            No quests verified yet. Complete your first chore to record it in the Chronicle!
          </div>
        )}
      </section>
    </div>
  );
}
