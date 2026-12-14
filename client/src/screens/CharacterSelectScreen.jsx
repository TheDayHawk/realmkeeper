import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Swords } from 'lucide-react';
import { CHARACTERS } from '../data/characters.js';
import { CharacterAvatar } from '../components/CharacterAvatar.jsx';

export default function CharacterSelectScreen({ initialUsername = '', initialCharacter = 'warrior', onStartAdventure }) {
  const [selectedId, setSelectedId] = useState(initialCharacter);
  const [username, setUsername] = useState(initialUsername);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      setError('Enter your Realmkeeper name to enter Aetheria.');
      return;
    }
    onStartAdventure({ username: trimmed, characterId: selectedId });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl w-full"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Forge Your Hero</span>
          </div>
          <h1 className="font-fantasy text-3xl sm:text-5xl font-bold text-gold-gradient mb-2">
            Choose Your Class
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Select a guardian archetype and inscribe your name into the Chronicles of Aetheria.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CHARACTERS.map((char) => {
              const isSelected = selectedId === char.id;
              return (
                <motion.button
                  key={char.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedId(char.id)}
                  className={`text-left rounded-2xl p-6 transition-all cursor-pointer relative overflow-hidden bg-gradient-to-b ${char.gradient} border ${
                    isSelected
                      ? `${char.border} ring-2 ring-amber-400/70 shadow-2xl ${char.glow}`
                      : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-4 right-4 w-7 h-7 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                  )}

                  <div className="flex flex-col items-center text-center">
                    <CharacterAvatar characterId={char.id} size="lg" className="mb-4" />
                    <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border mb-2 ${char.badgeBg}`}>
                      {char.trait}
                    </span>
                    <h2 className="font-fantasy text-2xl font-bold text-white">{char.name}</h2>
                    <p className="text-xs uppercase tracking-wider text-amber-300/80 font-semibold mb-3">
                      {char.title}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed">{char.description}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="rpg-panel rounded-2xl p-6 max-w-xl mx-auto">
            <label className="block text-sm font-semibold text-amber-200 mb-2">
              Realmkeeper Name
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                maxLength={24}
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g., Aria the Bold"
                className="flex-1 px-4 py-3 rounded-xl bg-slate-950/90 border border-amber-500/30 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="rpg-btn-gold px-6 py-3 rounded-xl font-fantasy font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Swords className="w-4 h-4" />
                <span>Start Adventure</span>
              </button>
            </div>
            {error && <p className="text-rose-400 text-xs mt-2">{error}</p>}
          </div>
        </form>
      </motion.div>
    </div>
  );
}
