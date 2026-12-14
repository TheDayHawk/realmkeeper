import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  Upload,
  RotateCcw,
  Play,
  Pause,
  XCircle,
  ShieldCheck,
  Sparkles,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { REGIONS } from '../data/regions.js';

const ENCOURAGING_MESSAGES = [
  'Stay strong, Realmkeeper. Every item put in its place weakens The Procrastination!',
  'The lanterns of Aetheria flicker brighter with every passing moment.',
  'Focus your will! The AI Guardian awaits your triumphant proof.',
  'Courage is built one small victory at a time.',
];

/**
 * Resizes/compresses uploaded images cleanly via canvas so payloads stay fast
 * and crisp for Gemini Vision API.
 */
function readFileAsCompressedDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        const maxDim = 1024;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function QuestExecutionScreen({
  quest,
  onCancelQuest,
  onSubmitToGuardian,
}) {
  const [step, setStep] = useState(1); // 1: Before Photo, 2: Active Timer, 3: After Photo & Submit
  const [beforeImage, setBeforeImage] = useState(null);
  const [afterImage, setAfterImage] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState((quest.timeLimitMinutes || 15) * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  const beforeFileRef = useRef(null);
  const beforeCamRef = useRef(null);
  const afterFileRef = useRef(null);
  const afterCamRef = useRef(null);

  const region = REGIONS.find((r) => r.id === quest.regionId);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  useEffect(() => {
    if (step !== 2) return undefined;
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % ENCOURAGING_MESSAGES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [step]);

  const handleImagePick = async (e, setter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsCompressedDataUrl(file);
      setter(dataUrl);
    } catch {
      // ignore
    }
    e.target.value = '';
  };

  const formatTime = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleStartMission = () => {
    if (!beforeImage) return;
    setStep(2);
    setTimerRunning(true);
  };

  const handleProceedToAfter = () => {
    setTimerRunning(false);
    setStep(3);
  };

  const handleSubmit = () => {
    if (!beforeImage || !afterImage) return;
    onSubmitToGuardian({
      quest,
      beforeImage,
      afterImage,
      withinTimeLimit: secondsLeft > 0,
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6 relative z-10">
      {/* Mission Header */}
      <div className="rpg-panel rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className={`text-xs font-bold uppercase tracking-widest ${region?.accentText || 'text-amber-300'}`}>
            {region?.name} • {quest.difficulty} Quest
          </span>
          <button
            onClick={onCancelQuest}
            className="inline-flex items-center gap-1.5 text-xs text-rose-300 hover:text-rose-200 cursor-pointer"
          >
            <XCircle className="w-4 h-4" />
            <span>Abandon Mission</span>
          </button>
        </div>

        <h1 className="font-fantasy text-2xl sm:text-4xl font-bold text-gold-gradient mb-2">
          {quest.name}
        </h1>
        <p className="text-slate-300 text-sm sm:text-base mb-4">{quest.description}</p>

        {/* Objectives */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          {(quest.objectives || []).map((obj, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl border flex items-start gap-2 ${
                step > idx + 1
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                  : step === idx + 1
                  ? 'bg-amber-950/40 border-amber-400/50 text-amber-100'
                  : 'bg-white/5 border-white/10 text-slate-400'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{obj}</span>
            </div>
          ))}
        </div>
      </div>

      {/* STEP 1: BEFORE PHOTO */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rpg-panel-violet rounded-2xl p-6 space-y-5"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Step 1 of 3 • Evidence Before
            </span>
            <h2 className="font-fantasy text-2xl font-bold text-white mt-1">
              Capture the Before Photograph
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Show the AI Guardian the current state before you begin.
            </p>
          </div>

          <input
            ref={beforeCamRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleImagePick(e, setBeforeImage)}
          />
          <input
            ref={beforeFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImagePick(e, setBeforeImage)}
          />

          {beforeImage ? (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-amber-400/40 bg-black/50 max-h-80 flex items-center justify-center">
                <img src={beforeImage} alt="Before chore" className="max-h-80 object-contain" />
              </div>
              <div className="flex flex-wrap gap-3 justify-between">
                <button
                  onClick={() => setBeforeImage(null)}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake / Replace</span>
                </button>
                <button
                  onClick={handleStartMission}
                  className="rpg-btn-gold px-6 py-2.5 rounded-xl font-fantasy font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Mission Timer</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-violet-400/35 rounded-2xl p-8 text-center space-y-4 bg-black/25">
              <Camera className="w-12 h-12 text-amber-300 mx-auto" />
              <p className="text-sm text-slate-300">
                Take a photo with your camera or upload an image from your device.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => beforeCamRef.current?.click()}
                  className="rpg-btn-gold px-5 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  <span>Use Camera</span>
                </button>
                <button
                  onClick={() => beforeFileRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Image</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* STEP 2: ACTIVE MISSION COUNTDOWN */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rpg-panel rounded-2xl p-6 sm:p-8 text-center space-y-6"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Clock className="w-3.5 h-3.5" />
            <span>Mission Active</span>
          </span>

          <div className="font-fantasy text-6xl sm:text-7xl font-black tracking-wider text-gold-gradient">
            {formatTime(secondsLeft)}
          </div>

          {secondsLeft === 0 ? (
            <p className="text-sm text-amber-300 font-medium">
              The bonus timer has expired, but you can still complete the chore and submit proof!
            </p>
          ) : (
            <p className="text-sm text-emerald-300 font-medium">
              Finish before the timer hits 00:00 to earn a Time Bonus!
            </p>
          )}

          <div className="max-w-lg mx-auto p-4 rounded-xl bg-violet-950/40 border border-violet-400/25 text-violet-200 text-sm italic flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span>{ENCOURAGING_MESSAGES[msgIndex]}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => setTimerRunning((r) => !r)}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{timerRunning ? 'Pause Timer' : 'Resume Timer'}</span>
            </button>

            <button
              onClick={handleProceedToAfter}
              className="rpg-btn-emerald px-6 py-2.5 rounded-xl font-fantasy font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Chore Finished • Upload After Photo</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 3: AFTER PHOTO & SIDE-BY-SIDE COMPARISON */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rpg-panel-violet rounded-2xl p-6 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                Step 3 of 3 • Final Proof
              </span>
              <h2 className="font-fantasy text-2xl font-bold text-white mt-1">
                Submit Before &amp; After to AI Guardian
              </h2>
            </div>
            <button
              onClick={() => {
                setStep(2);
                setTimerRunning(true);
              }}
              className="text-xs text-slate-300 hover:text-amber-200 underline cursor-pointer"
            >
              Back to Timer
            </button>
          </div>

          <input
            ref={afterCamRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleImagePick(e, setAfterImage)}
          />
          <input
            ref={afterFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImagePick(e, setAfterImage)}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Before Preview */}
            <div className="rounded-xl p-3 bg-black/35 border border-white/10 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Before Photograph
              </div>
              <div className="h-56 rounded-lg overflow-hidden bg-slate-950 flex items-center justify-center">
                <img src={beforeImage} alt="Before" className="max-h-56 object-contain" />
              </div>
            </div>

            {/* After Preview or Upload */}
            <div className="rounded-xl p-3 bg-black/35 border border-emerald-400/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  After Photograph
                </span>
                {afterImage && (
                  <button
                    onClick={() => setAfterImage(null)}
                    className="text-xs text-slate-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Replace
                  </button>
                )}
              </div>

              {afterImage ? (
                <div className="h-56 rounded-lg overflow-hidden bg-slate-950 flex items-center justify-center">
                  <img src={afterImage} alt="After" className="max-h-56 object-contain" />
                </div>
              ) : (
                <div className="h-56 rounded-lg border-2 border-dashed border-emerald-400/35 flex flex-col items-center justify-center gap-3 p-4 text-center">
                  <Camera className="w-8 h-8 text-emerald-300" />
                  <p className="text-xs text-slate-300">Capture or upload your AFTER photo</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <button
                      onClick={() => afterCamRef.current?.click()}
                      className="rpg-btn-emerald px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      Camera
                    </button>
                    <button
                      onClick={() => afterFileRef.current?.click()}
                      className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Upload
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button
            disabled={!afterImage}
            onClick={handleSubmit}
            className={`w-full py-3.5 rounded-xl font-fantasy font-extrabold text-base tracking-wider uppercase inline-flex items-center justify-center gap-2 transition ${
              afterImage
                ? 'rpg-btn-gold cursor-pointer'
                : 'bg-slate-800 text-slate-500 border border-white/10 cursor-not-allowed'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Submit to AI Guardian</span>
          </button>
        </motion.div>
      )}
    </div>
  );
}
