import React from 'react';
import { CheckCircle2, AlertCircle, Sparkles, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  description?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-xl backdrop-blur-md animate-fade-in transition-all ${
            t.type === 'success'
              ? 'border-emerald-200 dark:border-emerald-800/80 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white'
              : t.type === 'error'
              ? 'border-rose-200 dark:border-rose-800/80 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white'
              : 'border-indigo-200 dark:border-indigo-800/80 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white'
          }`}
        >
          {t.type === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />}
          {t.type === 'error' && <AlertCircle className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />}
          {t.type === 'info' && <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />}

          <div className="flex-1">
            <h5 className="text-xs font-bold text-slate-900 dark:text-white">{t.title}</h5>
            {t.description && <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{t.description}</p>}
          </div>

          <button
            onClick={() => onDismiss(t.id)}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
