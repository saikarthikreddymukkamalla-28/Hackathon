import { useApp } from '@/lib/store';
import { useEffect, useRef } from 'react';
import { Activity, Cpu, Filter, Sparkles, Ban, Brain, Target } from 'lucide-react';

const kindIcon = {
  analyze: Activity,
  detect: Target,
  reject: Ban,
  infer: Brain,
  recommend: Sparkles,
  feedback: Cpu,
  guard: Filter,
} as const;

const kindColor = {
  analyze: 'text-accent-400',
  detect: 'text-violet-400',
  reject: 'text-rose-400',
  infer: 'text-amber-400',
  recommend: 'text-emerald-400',
  feedback: 'text-sky-400',
  guard: 'text-fuchsia-400',
} as const;

export function ActivityPanel({ className = '' }: { className?: string }) {
  const { activity } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activity]);

  return (
    <div className={`card flex flex-col ${className}`}>
      <div className="px-4 py-3 border-b border-white/8 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulseDot" />
        <h3 className="text-sm font-semibold text-white">Live AI Activity</h3>
        <span className="ml-auto text-[10px] text-slate-500 tabular-nums">{activity.length}</span>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-1.5 max-h-80">
        {activity.length === 0 && (
          <div className="text-xs text-slate-500 py-6 text-center">
            Interact with reels to see live AI analysis.
          </div>
        )}
        {activity.map((ev) => {
          const Icon = kindIcon[ev.kind];
          const color = kindColor[ev.kind];
          const time = new Date(ev.timestamp).toLocaleTimeString('en-GB', { hour12: false });
          return (
            <div
              key={ev.id}
              className="flex items-start gap-2.5 text-xs animate-slideUp rounded-lg px-2 py-1.5 hover:bg-white/3"
            >
              <Icon size={13} className={`mt-0.5 shrink-0 ${color}`} />
              <span className="text-slate-500 tabular-nums shrink-0">{time}</span>
              <span className="text-slate-300">{ev.message}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
