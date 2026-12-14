import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Sparkles,
  Coins,
  Plus,
  X,
  Lock,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { REGIONS } from '../data/regions.js';
import { DIFFICULTY_CONFIG } from '../utils/rewards.js';

export default function QuestBoardScreen({
  quests,
  gameState,
  selectedRegionId,
  onSelectRegion,
  onStartQuest,
  onCreateCustomQuest,
}) {
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [customDifficulty, setCustomDifficulty] = useState('Easy');
  const [customTime, setCustomTime] = useState(15);
  const [customRegion, setCustomRegion] = useState(
    selectedRegionId && selectedRegionId !== 'all' ? selectedRegionId : 'forgotten_village'
  );

  const filteredQuests =
    !selectedRegionId || selectedRegionId === 'all'
      ? quests
      : quests.filter((q) => q.regionId === selectedRegionId);

  const completedIds = new Set(gameState.completedQuests.map((c) => c.questId));

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!customName.trim()) return;
    const tier = DIFFICULTY_CONFIG[customDifficulty] || DIFFICULTY_CONFIG.Easy;
    onCreateCustomQuest({
      id: `custom_${Date.now()}`,
      regionId: customRegion,
      name: customName.trim(),
      description:
        customDesc.trim() || 'Complete this custom chore and present proof to the AI Guardian.',
      expectedOutcome: `Visible completion of: ${customName.trim()}`,
      difficulty: customDifficulty,
      timeLimitMinutes: Math.max(5, Number(customTime) || 15),
      xpReward: tier.xp,
      coinReward: tier.coins,
      objectives: [
        'Capture a clear BEFORE photograph',
        `Complete "${customName.trim()}"`,
        'Capture an AFTER photograph from the same angle',
      ],
      isCustom: true,
    });
    setCustomName('');
    setCustomDesc('');
    setShowCustomModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6 relative z-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-fantasy text-3xl font-bold text-gold-gradient">Guild Quest Board</h1>
          <p className="text-sm text-slate-300">
            Accept a mission, capture before-and-after proof, and earn Aetheria&apos;s gratitude.
          </p>
        </div>

        <button
          onClick={() => setShowCustomModal(true)}
          className="rpg-btn-gold px-5 py-2.5 rounded-xl font-fantasy font-bold text-sm inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Custom Quest</span>
        </button>
      </div>

      {/* Region Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onSelectRegion('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
            !selectedRegionId || selectedRegionId === 'all'
              ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
              : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
          }`}
        >
          All Realms
        </button>

        {REGIONS.map((region) => {
          const unlocked = gameState.unlockedRegions.includes(region.id);
          const active = selectedRegionId === region.id;
          return (
            <button
              key={region.id}
              onClick={() => onSelectRegion(region.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border inline-flex items-center gap-1.5 transition cursor-pointer ${
                active
                  ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {!unlocked && <Lock className="w-3 h-3 text-slate-400" />}
              <span>{region.name}</span>
            </button>
          );
        })}
      </div>

      {/* Quest Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredQuests.map((quest) => {
          const region = REGIONS.find((r) => r.id === quest.regionId);
          const unlocked = gameState.unlockedRegions.includes(quest.regionId);
          const diffStyle = DIFFICULTY_CONFIG[quest.difficulty]?.badge || DIFFICULTY_CONFIG.Easy.badge;
          const isCompleted = completedIds.has(quest.id);

          return (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rpg-panel rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                !unlocked ? 'opacity-65' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-semibold ${region?.accentText || 'text-amber-300'}`}>
                    {region?.name}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${diffStyle}`}>
                    {quest.difficulty}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-fantasy text-xl font-bold text-white">{quest.name}</h3>
                    {isCompleted && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-400 shrink-0"
                        title="Completed previously"
                      />
                    )}
                  </div>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {quest.description}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    {quest.timeLimitMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-1 text-violet-300 font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />+{quest.xpReward} XP
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                    <Coins className="w-3.5 h-3.5" />+{quest.coinReward}
                  </span>
                </div>

                {unlocked ? (
                  <button
                    onClick={() => onStartQuest(quest)}
                    className={`w-full py-2.5 rounded-xl font-fantasy font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
                      isCompleted ? 'rpg-btn-emerald' : 'rpg-btn-gold'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{isCompleted ? 'Replay Quest' : 'Start Quest'}</span>
                  </button>
                ) : (
                  <div className="w-full py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-400 text-xs font-semibold flex items-center justify-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Complete {region?.unlockRequirement} quests to unlock {region?.name}</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Create Custom Quest Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="rpg-panel max-w-lg w-full rounded-2xl p-6 relative border border-amber-400/40">
            <button
              onClick={() => setShowCustomModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="font-fantasy text-2xl font-bold text-amber-200 mb-4">
              Forge a Custom Quest
            </h2>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Chore / Mission Name
                </label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g., Fold Laundry Basket"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={customDesc}
                  onChange={(e) => setCustomDesc(e.target.value)}
                  placeholder="Describe what needs to be restored..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Difficulty
                  </label>
                  <select
                    value={customDifficulty}
                    onChange={(e) => setCustomDifficulty(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Easy">Easy (50 XP / 10 Coins)</option>
                    <option value="Medium">Medium (100 XP / 20 Coins)</option>
                    <option value="Hard">Hard (150 XP / 30 Coins)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Time Limit (Minutes)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={180}
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Associated Region
                </label>
                <select
                  value={customRegion}
                  onChange={(e) => setCustomRegion(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:border-amber-400"
                >
                  {REGIONS.filter((r) => gameState.unlockedRegions.includes(r.id)).map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-fantasy font-bold rpg-btn-gold cursor-pointer"
              >
                Add Quest to Board
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
