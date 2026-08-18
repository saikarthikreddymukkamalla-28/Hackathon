import { useState } from 'react';
import { useApp } from '@/lib/store';
import { SEED_REELS } from '@/lib/data';
import { PageHeader } from '@/components/Shell';
import { ReelThumb } from '@/components/ReelCard';
import { Heart, Bookmark, X, Eye, ChevronUp, ChevronDown } from 'lucide-react';

const PROGRESS_STEPS = [0, 25, 50, 75, 100];

export default function Feed() {
  const { watchProgress, likedIds, savedIds, recordInteraction, toggleLike, toggleSave, markNotInterested } = useApp();
  const [index, setIndex] = useState(0);
  const reel = SEED_REELS[index];
  const progress = watchProgress[reel.id] ?? 0;
  const liked = likedIds.has(reel.id);
  const saved = savedIds.has(reel.id);

  const setProgress = (p: number) => {
    recordInteraction(reel.id, 'watch', p);
    if (p === 100) {
      // auto-advance after a beat
      setTimeout(() => {
        if (index < SEED_REELS.length - 1) setIndex((i) => i + 1);
      }, 1200);
    }
  };

  return (
    <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader title="Reel Feed Simulator" subtitle="Scroll through sample reels. Watch completion updates your interest profile." />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vertical feed */}
        <div className="lg:col-span-2 flex justify-center">
          <div className="relative w-full max-w-sm">
            <div className="card overflow-hidden">
              <div className="relative aspect-[9/16] max-h-[560px]">
                <ReelThumb reel={reel} progress={progress} />

                {/* Overlay info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="chip text-slate-200">{reel.category}</span>
                    <span className="chip text-accent-300 border-accent-500/20 bg-accent-500/10">
                      <Eye size={11} /> {progress}%
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white leading-snug">{reel.title}</h3>
                  <p className="text-xs text-slate-300 mt-1">{reel.topic}</p>
                </div>

                {/* Right action rail */}
                <div className="absolute right-3 bottom-20 flex flex-col items-center gap-4">
                  <button
                    onClick={() => toggleLike(reel.id)}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className={`h-11 w-11 rounded-full glass flex items-center justify-center transition-transform ${liked ? 'scale-110' : ''}`}>
                      <Heart size={20} className={liked ? 'text-rose-400 fill-rose-400' : 'text-white'} />
                    </div>
                    <span className="text-[10px] text-white">Like</span>
                  </button>
                  <button
                    onClick={() => toggleSave(reel.id)}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className={`h-11 w-11 rounded-full glass flex items-center justify-center transition-transform ${saved ? 'scale-110' : ''}`}>
                      <Bookmark size={20} className={saved ? 'text-accent-400 fill-accent-400' : 'text-white'} />
                    </div>
                    <span className="text-[10px] text-white">Save</span>
                  </button>
                  <button
                    onClick={() => markNotInterested(reel.id)}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="h-11 w-11 rounded-full glass flex items-center justify-center">
                      <X size={20} className="text-white" />
                    </div>
                    <span className="text-[10px] text-white">Skip</span>
                  </button>
                </div>

                {/* Nav arrows */}
                <button
                  onClick={() => setIndex((i) => Math.max(0, i - 1))}
                  disabled={index === 0}
                  className="absolute top-3 left-1/2 -translate-x-1/2 h-9 w-9 rounded-full glass flex items-center justify-center disabled:opacity-30"
                >
                  <ChevronUp size={18} className="text-white" />
                </button>
                <button
                  onClick={() => setIndex((i) => Math.min(SEED_REELS.length - 1, i + 1))}
                  disabled={index === SEED_REELS.length - 1}
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 h-9 w-9 rounded-full glass flex items-center justify-center disabled:opacity-30"
                >
                  <ChevronDown size={18} className="text-white" />
                </button>
              </div>
            </div>

            {/* Watch progress controls */}
            <div className="card p-4 mt-4">
              <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">
                Watch Progress
              </div>
              <div className="flex items-center gap-2">
                {PROGRESS_STEPS.map((p) => (
                  <button
                    key={p}
                    onClick={() => setProgress(p)}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                      progress === p
                        ? 'bg-accent-500/20 text-accent-300 border border-accent-500/30'
                        : 'bg-white/5 text-slate-400 border border-white/8 hover:bg-white/8'
                    }`}
                  >
                    {p}%
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 mt-3">
                Reaching 100% updates your interest weights and re-ranks recommendations.
              </p>
            </div>
          </div>
        </div>

        {/* Side: reel list */}
        <div className="card p-4 h-fit">
          <h3 className="text-sm font-semibold text-white mb-3">Feed Queue</h3>
          <div className="space-y-2">
            {SEED_REELS.map((r, i) => {
              const p = watchProgress[r.id] ?? 0;
              const active = i === index;
              return (
                <button
                  key={r.id}
                  onClick={() => setIndex(i)}
                  className={`w-full flex items-center gap-3 rounded-lg p-2 text-left transition-all ${
                    active ? 'bg-accent-500/12 border border-accent-500/25' : 'hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${r.gradient} flex items-center justify-center shrink-0`}>
                    <span className="text-xl">{r.emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-xs font-medium truncate ${active ? 'text-white' : 'text-slate-300'}`}>
                      {r.title}
                    </div>
                    <div className="text-[10px] text-slate-500">{r.category} · {p}%</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
