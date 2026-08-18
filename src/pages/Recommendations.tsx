import { useApp } from '@/lib/store';
import { PageHeader } from '@/components/Shell';
import { ReelCard } from '@/components/ReelCard';
import { Sparkles } from 'lucide-react';

export default function Recommendations() {
  const { recommendations } = useApp();

  return (
    <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader title="AI Recommendations" subtitle="Technology content selected based on your evolving interests." />

      {recommendations.length === 0 ? (
        <div className="card p-12 text-center">
          <Sparkles size={32} className="text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">
            No recommendations yet. Watch reels in the feed to generate personalized recommendations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {recommendations.map((rec) => (
            <ReelCard
              key={rec.reel.id}
              reel={rec.reel}
              match={rec.match}
              confidence={rec.confidence}
              difficulty={rec.reel.difficulty}
              reasoning={rec.explanation}
            />
          ))}
        </div>
      )}
    </div>
  );
}
