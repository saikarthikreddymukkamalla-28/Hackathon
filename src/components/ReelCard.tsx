import type { Reel } from '@/lib/types';
import { useApp } from '@/lib/store';
import { Heart, Bookmark, X, Play, Eye } from 'lucide-react';

interface ReelCardProps {
  reel: Reel;
  match?: number;
  confidence?: 'Low' | 'Medium' | 'High';
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  reasoning?: string;
  showReasoning?: boolean;
  compact?: boolean;
}

const confColor: Record<string, string> = {
  High: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Low: 'text-slate-400 bg-white/5 border-white/10',
};

const diffColor: Record<string, string> = {
  Beginner: 'text-emerald-400',
  Intermediate: 'text-accent-400',
  Advanced: 'text-violet-400',
};

export function ReelCard({
  reel,
  match,
  confidence,
  difficulty,
  reasoning,
  showReasoning = true,
  compact = false,
}: ReelCardProps) {
  const { likedIds, savedIds, notInterestedIds, toggleLike, toggleSave, markNotInterested, recordInteraction } = useApp();
  const liked = likedIds.has(reel.id);
  const saved = savedIds.has(reel.id);
  const notInterested = notInterestedIds.has(reel.id);

  return (
    <div className={`card card-hover overflow-hidden ${notInterested ? 'opacity-50' : ''}`}>
      {/* Thumbnail */}
      <div className={`relative h-32 bg-gradient-to-br ${reel.gradient} flex items-center justify-center`}>
        <span className="text-4xl">{reel.emoji}</span>
        <div className="absolute top-2 left-2">
          <span className="chip text-slate-200">{reel.category}</span>
        </div>
        {match !== undefined && (
          <div className="absolute top-2 right-2">
            <span className="chip border-accent-500/30 bg-accent-500/10 text-accent-300">
              {match}% match
            </span>
          </div>
        )}
        {reel.hypeScoreVisible && reel.hypeScore >= 70 && (
          <div className="absolute bottom-2 left-2">
            <span className="chip border-amber-400/30 bg-amber-400/10 text-amber-300">
              ⚠ Hype {reel.hypeScore}/100
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className={`font-semibold text-white ${compact ? 'text-sm' : 'text-base'} leading-snug`}>
          {reel.title}
        </h3>

        <div className="flex flex-wrap items-center gap-2 mt-2">
          {difficulty && (
            <span className={`text-xs font-semibold ${diffColor[difficulty]}`}>{difficulty}</span>
          )}
          {confidence && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${confColor[confidence]}`}>
              {confidence} confidence
            </span>
          )}
        </div>

        {showReasoning && reasoning && (
          <p className="text-xs text-slate-400 mt-3 leading-relaxed">{reasoning}</p>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 mt-4">
          <button
            onClick={() => recordInteraction(reel.id, 'watch', 100)}
            className="btn btn-primary text-xs px-3 py-2"
          >
            <Play size={14} /> Watch
          </button>
          <button
            onClick={() => toggleSave(reel.id)}
            className={`btn text-xs px-3 py-2 ${saved ? 'btn-primary' : 'btn-ghost'}`}
            aria-label="Save"
          >
            <Bookmark size={14} className={saved ? 'fill-current' : ''} />
            {saved ? 'Saved' : 'Save'}
          </button>
          <button
            onClick={() => toggleLike(reel.id)}
            className={`btn text-xs px-3 py-2 ${liked ? 'btn-primary' : 'btn-ghost'}`}
            aria-label="Like"
          >
            <Heart size={14} className={liked ? 'fill-current' : ''} />
          </button>
          <button
            onClick={() => markNotInterested(reel.id)}
            className="btn btn-ghost text-xs px-3 py-2"
            aria-label="Not interested"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ReelThumb({ reel, progress }: { reel: Reel; progress?: number }) {
  return (
    <div className={`relative h-full w-full bg-gradient-to-br ${reel.gradient} flex items-center justify-center overflow-hidden`}>
      <span className="text-5xl drop-shadow-lg">{reel.emoji}</span>
      {progress !== undefined && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/30">
          <div
            className="h-full bg-gradient-to-r from-accent-500 to-violet-500"
            style={{ width: `${progress}%`, transition: 'width 0.4s ease' }}
          />
        </div>
      )}
    </div>
  );
}

export function WatchBadge({ progress }: { progress: number }) {
  return (
    <span className="chip text-slate-300">
      <Eye size={11} /> {progress}%
    </span>
  );
}
