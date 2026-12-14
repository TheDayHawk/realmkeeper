import React from 'react';
import { X, Camera, Sparkles, ShieldCheck, Swords } from 'lucide-react';

export default function HelpModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="rpg-panel max-w-xl w-full rounded-2xl p-6 relative border border-amber-400/40">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-fantasy text-2xl font-bold text-amber-200 mb-2">
          Realmkeeper&apos;s Field Guide
        </h2>
        <p className="text-sm text-slate-300 mb-5">
          Aetheria is restored through real-world action. Here is how your quests are verified:
        </p>

        <div className="space-y-4 text-sm">
          <div className="flex gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <Camera className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-200">1. Capture Before &amp; After Photos</h3>
              <p className="text-slate-300">
                Upload or snap a clear BEFORE photo of the messy area, complete your chore during the mission timer, then capture an AFTER photo from the same angle.
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <ShieldCheck className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-violet-200">2. AI Guardian Inspection</h3>
              <p className="text-slate-300">
                The AI Guardian compares both images using Google Gemini Vision. Rewards are only granted when the Guardian verifies visible completion in the same area.
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <Sparkles className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-emerald-200">3. Restore Regions &amp; Earn Bonuses</h3>
              <p className="text-slate-300">
                Finishing before the timer expires awards bonus XP and Gold Coins. Every verified quest increases its region&apos;s restoration percentage!
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <Swords className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-rose-200">4. Strike The Procrastination Wraith</h3>
              <p className="text-slate-300">
                Easy quests deal 10 damage, Medium deal 20 damage, and Hard quests deal 35 damage to the final boss.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2.5 rounded-xl font-fantasy font-bold rpg-btn-gold cursor-pointer"
        >
          Return to Aetheria
        </button>
      </div>
    </div>
  );
}
