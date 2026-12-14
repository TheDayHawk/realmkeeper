import React from 'react';
import {
  Map,
  ScrollText,
  Skull,
  User,
  Volume2,
  VolumeX,
  HelpCircle,
  Coins,
  Flame,
} from 'lucide-react';
import { CharacterAvatar } from './CharacterAvatar.jsx';
import { getLevelFromXp } from '../utils/rewards.js';

export default function TopHud({
  gameState,
  activeScreen,
  onNavigate,
  onToggleMute,
  onOpenHelp,
}) {
  const { level, currentLevelXp, xpForNextLevel, progressPct } = getLevelFromXp(gameState.xp);

  const navItems = [
    { id: 'dashboard', label: 'Kingdom', icon: Map },
    { id: 'quests', label: 'Quest Board', icon: ScrollText },
    { id: 'boss', label: 'Boss Battle', icon: Skull },
    { id: 'profile', label: 'Chronicle', icon: User },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-amber-500/20 bg-[#080914]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Player Avatar & XP */}
        <div className="flex items-center gap-3">
          <CharacterAvatar characterId={gameState.characterId} size="sm" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-fantasy font-bold text-amber-200 tracking-wide text-sm sm:text-base">
                {gameState.username || 'Realmkeeper'}
              </span>
              <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40">
                LVL {level}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-28 sm:w-40 h-2 rounded-full bg-slate-900 border border-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-400 font-medium">
                {currentLevelXp}/{xpForNextLevel} XP
              </span>
            </div>
          </div>
        </div>

        {/* Center: RPG Navigation */}
        <nav className="flex items-center gap-1 sm:gap-2 order-3 lg:order-2 w-full lg:w-auto justify-center pt-1 lg:pt-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                    : 'text-slate-300 hover:text-amber-200 hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Coins, Streak, Sound, Help */}
        <div className="flex items-center gap-2 sm:gap-3 order-2 lg:order-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-950/50 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-bold">
            <Coins className="w-4 h-4 text-amber-400" />
            <span>{gameState.coins}</span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-950/40 border border-orange-400/30 text-orange-300 text-xs sm:text-sm font-bold"
            title="Daily Streak"
          >
            <Flame className="w-4 h-4 text-orange-400" />
            <span>{gameState.streak}d</span>
          </div>

          <button
            onClick={onToggleMute}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-amber-200 transition cursor-pointer"
            title={gameState.soundMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {gameState.soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenHelp}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-amber-200 transition cursor-pointer"
            title="Guide & Instructions"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
