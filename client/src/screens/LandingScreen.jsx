import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, ArrowRight } from 'lucide-react';

export default function LandingScreen({ onBegin }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Illustrated Aetheria Citadel Silhouette Backdrop */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 opacity-40">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
          <path
            fill="#0b0d1f"
            d="M0,256L80,224L160,245L260,180L340,235L420,160L480,210L560,120L640,200L720,90L800,195L880,140L960,215L1060,165L1140,230L1240,185L1340,240L1440,205L1440,320L0,320Z"
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-3xl w-full text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-semibold uppercase tracking-[0.2em] mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI-Verified Fantasy Chore RPG</span>
        </div>

        <div className="flex items-center justify-center gap-3 mb-3">
          <Shield className="w-10 h-10 sm:w-12 sm:h-12 text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]" />
          <h1 className="font-fantasy text-4xl sm:text-6xl md:text-7xl font-black tracking-wider text-gold-gradient drop-shadow-lg">
            REALMKEEPER
          </h1>
        </div>

        <p className="text-lg sm:text-xl text-amber-200/90 font-medium italic mb-8">
          &ldquo;Your world is falling apart. Restore it, one chore at a time.&rdquo;
        </p>

        <div className="rpg-panel rounded-2xl p-6 sm:p-8 text-left space-y-4 mb-9 border border-amber-500/30">
          <p className="text-slate-200 leading-relaxed text-base sm:text-lg">
            Once upon a time, <span className="text-amber-300 font-semibold">Aetheria</span> was a
            beautiful kingdom filled with thriving villages, enchanted forests and crystal-clear
            rivers.
          </p>
          <p className="text-slate-300 leading-relaxed">
            But an ancient force known as{' '}
            <span className="text-rose-400 font-semibold">The Procrastination</span> slowly
            corrupted the land. Villages fell into chaos. Forests withered. Rivers turned dark.
          </p>
          <p className="text-slate-200 leading-relaxed font-medium">
            Now, only one person can restore the kingdom.{' '}
            <span className="text-emerald-300 font-semibold">You are the last Realmkeeper.</span>{' '}
            Your real-world actions will determine the fate of Aetheria.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBegin}
          className="rpg-btn-gold inline-flex items-center gap-3 px-8 py-4 rounded-xl font-fantasy font-extrabold text-lg tracking-wider uppercase cursor-pointer"
        >
          <span>Begin Your Journey</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  );
}
