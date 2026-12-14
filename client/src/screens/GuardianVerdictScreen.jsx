import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Coins,
  Swords,
  ArrowRight,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { GuardianAvatar } from '../components/CharacterAvatar.jsx';
import RegionIllustration from '../components/RegionIllustration.jsx';
import { REGIONS } from '../data/regions.js';

export default function GuardianVerdictScreen({
  inspecting,
  result,
  error,
  quest,
  beforeImage,
  afterImage,
  regionRestorationBefore,
  regionRestorationAfter,
  newlyUnlockedRegions,
  onRetryQuest,
  onContinueAdventure,
}) {
  const region = REGIONS.find((r) => r.id === quest?.regionId);

  if (inspecting) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14 text-center space-y-6 relative z-10">
        <GuardianAvatar inspecting />
        <div className="space-y-2">
          <h1 className="font-fantasy text-3xl sm:text-4xl font-bold text-gold-gradient">
            The Guardian is Inspecting Your Work...
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Comparing your before and after photographs across the Astral Lens.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto pt-4">
          <div className="rounded-xl p-2 bg-black/40 border border-white/10">
            <img src={beforeImage} alt="Before" className="h-36 w-full object-cover rounded-lg opacity-80" />
            <span className="block text-[11px] text-slate-400 mt-1">Before</span>
          </div>
          <div className="rounded-xl p-2 bg-black/40 border border-violet-400/30">
            <img src={afterImage} alt="After" className="h-36 w-full object-cover rounded-lg opacity-80" />
            <span className="block text-[11px] text-violet-300 mt-1">After</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto px-4 py-14 text-center space-y-5 relative z-10">
        <div className="rpg-panel rounded-2xl p-6 border border-rose-500/40 space-y-4">
          <ShieldAlert className="w-12 h-12 text-rose-400 mx-auto" />
          <h2 className="font-fantasy text-2xl font-bold text-rose-200">
            Connection to the Guardian Interrupted
          </h2>
          <p className="text-sm text-slate-300">{error}</p>
          <div className="flex justify-center gap-3">
            <button
              onClick={onRetryQuest}
              className="rpg-btn-gold px-5 py-2.5 rounded-xl font-bold text-sm cursor-pointer"
            >
              Return to Mission
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const isVerified = result.verified === true;
  const statusLabels = {
    completed: { label: 'Mission Verified', color: 'text-emerald-300', bg: 'bg-emerald-500/20 border-emerald-400/40', icon: CheckCircle2 },
    partially_completed: { label: 'Partially Completed', color: 'text-amber-300', bg: 'bg-amber-500/20 border-amber-400/40', icon: AlertTriangle },
    not_completed: { label: 'Not Completed', color: 'text-rose-300', bg: 'bg-rose-500/20 border-rose-400/40', icon: XCircle },
    insufficient_evidence: { label: 'Insufficient Evidence', color: 'text-rose-300', bg: 'bg-rose-500/20 border-rose-400/40', icon: AlertTriangle },
  };
  const badge = statusLabels[result.completion_status] || statusLabels.insufficient_evidence;
  const StatusIcon = badge.icon;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 relative z-10">
      {/* Demo Mode Notice if applicable */}
      {result.isDemo && (
        <div className="rounded-xl px-4 py-3 bg-amber-950/60 border border-amber-400/40 text-amber-200 text-xs sm:text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />
          <span>
            <strong>Demo Verification Mode:</strong> No <code>GEMINI_API_KEY</code> is configured on the server, so deterministic mock verification was used. Add your key in <code>.env</code> for live Gemini Vision AI.
          </span>
        </div>
      )}

      {/* Verdict Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rpg-panel rounded-2xl p-6 sm:p-8 border ${
          isVerified ? 'border-emerald-400/45' : 'border-rose-400/45'
        } space-y-6`}
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <GuardianAvatar />
          <div className="flex-1 text-center sm:text-left space-y-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${badge.bg} ${badge.color}`}>
              <StatusIcon className="w-4 h-4" />
              <span>{badge.label}</span>
            </span>
            <h1 className="font-fantasy text-2xl sm:text-3xl font-bold text-white">
              {result.feedback}
            </h1>
            <p className="text-sm text-slate-300">{result.reason}</p>
          </div>
          <div className="text-center px-5 py-3 rounded-2xl bg-black/40 border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Guardian Score</div>
            <div className={`font-fantasy text-4xl font-black ${isVerified ? 'text-emerald-300' : 'text-rose-300'}`}>
              {result.score}
            </div>
            <div className="text-[11px] text-slate-400">/ 100</div>
          </div>
        </div>

        {/* Improvements List */}
        {result.improvements && result.improvements.length > 0 && (
          <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Improvements Observed
            </div>
            <ul className="space-y-1.5 text-sm text-slate-200">
              {result.improvements.map((imp, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Before/After Thumbnails */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-2 bg-black/30 border border-white/10">
            <img src={beforeImage} alt="Before" className="h-40 w-full object-cover rounded-lg" />
            <span className="block text-center text-xs text-slate-400 mt-1">Before</span>
          </div>
          <div className="rounded-xl p-2 bg-black/30 border border-white/10">
            <img src={afterImage} alt="After" className="h-40 w-full object-cover rounded-lg" />
            <span className="block text-center text-xs text-slate-400 mt-1">After</span>
          </div>
        </div>

        {/* Rewards & Kingdom Restoration (ONLY when verified) */}
        {isVerified ? (
          <div className="space-y-5 pt-2 border-t border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-violet-950/50 border border-violet-400/35 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-violet-300" />
                <div>
                  <div className="text-xs text-slate-400">XP Earned</div>
                  <div className="font-fantasy text-xl font-bold text-violet-200">
                    +{result.rewards?.totalXp || 0} XP
                  </div>
                  {result.rewards?.timeBonusXp > 0 && (
                    <div className="text-[11px] text-emerald-300">
                      Includes +{result.rewards.timeBonusXp} Speed Bonus
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-950/50 border border-amber-400/35 flex items-center gap-3">
                <Coins className="w-6 h-6 text-amber-300" />
                <div>
                  <div className="text-xs text-slate-400">Gold Coins</div>
                  <div className="font-fantasy text-xl font-bold text-amber-200">
                    +{result.rewards?.totalCoins || 0} Coins
                  </div>
                  {result.rewards?.timeBonusCoins > 0 && (
                    <div className="text-[11px] text-emerald-300">
                      Includes +{result.rewards.timeBonusCoins} Speed Bonus
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-400/35 flex items-center gap-3">
                <Swords className="w-6 h-6 text-rose-300" />
                <div>
                  <div className="text-xs text-slate-400">Wraith Damage</div>
                  <div className="font-fantasy text-xl font-bold text-rose-200">
                    -{result.rewards?.bossDamage || 0} HP
                  </div>
                </div>
              </div>
            </div>

            {/* SCREEN 7: KINGDOM RESTORATION ANIMATION */}
            {region && (
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-950 to-indigo-950/40 border border-emerald-400/35 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                      Kingdom Restoration
                    </span>
                    <h3 className="font-fantasy text-xl font-bold text-white">
                      {region.name} Transformed!
                    </h3>
                  </div>
                  <div className="font-fantasy text-lg font-bold text-emerald-300">
                    {regionRestorationBefore}% → {regionRestorationAfter}%
                  </div>
                </div>

                <RegionIllustration
                  regionId={region.id}
                  restoration={regionRestorationAfter}
                />

                <p className="text-sm text-emerald-100/90 italic">{region.restoredEffect}</p>

                <div className="w-full h-3 rounded-full bg-slate-950 border border-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: `${regionRestorationBefore}%` }}
                    animate={{ width: `${regionRestorationAfter}%` }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${region.barColor}`}
                  />
                </div>

                {newlyUnlockedRegions && newlyUnlockedRegions.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-sm font-semibold">
                    New Realm Unlocked: {newlyUnlockedRegions.map((r) => r.name).join(', ')}!
                  </div>
                )}
              </div>
            )}

            <button
              onClick={onContinueAdventure}
              className="w-full py-3.5 rounded-xl font-fantasy font-extrabold text-base rpg-btn-gold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Continue Adventure</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10 justify-between items-center">
            <p className="text-xs text-slate-400">
              No rewards were granted. Provide clearer or completed after-evidence to earn XP &amp; Coins.
            </p>
            <div className="flex gap-3">
              <button
                onClick={onRetryQuest}
                className="rpg-btn-gold px-5 py-2.5 rounded-xl font-fantasy font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
              <button
                onClick={onContinueAdventure}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold cursor-pointer"
              >
                Back to Kingdom
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
