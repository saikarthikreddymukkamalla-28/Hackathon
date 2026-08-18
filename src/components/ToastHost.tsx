import { useApp } from '@/lib/store';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export function ToastHost() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="glass-strong rounded-xl px-4 py-3 flex items-center gap-3 shadow-card pointer-events-auto animate-slideInRight max-w-sm"
        >
          {t.kind === 'success' && <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />}
          {t.kind === 'info' && <Info size={18} className="text-accent-400 shrink-0" />}
          {t.kind === 'warning' && <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <span className="text-sm text-slate-100 flex-1">{t.message}</span>
          <button onClick={() => dismissToast(t.id)} className="text-slate-500 hover:text-slate-300">
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
