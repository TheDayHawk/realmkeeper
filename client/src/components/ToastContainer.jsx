import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function ToastContainer({ toasts }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isWarn = toast.type === 'warning';
          const isSuccess = toast.type === 'success';
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className={`pointer-events-auto rounded-xl px-4 py-3 border backdrop-blur-md shadow-xl flex items-start gap-3 ${
                isWarn
                  ? 'bg-rose-950/90 border-rose-400/40 text-rose-100'
                  : isSuccess
                  ? 'bg-emerald-950/90 border-emerald-400/40 text-emerald-100'
                  : 'bg-indigo-950/90 border-amber-400/40 text-amber-100'
              }`}
            >
              {isWarn ? (
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              ) : isSuccess ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <Sparkles className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              )}
              <div className="text-sm leading-snug">{toast.message}</div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
