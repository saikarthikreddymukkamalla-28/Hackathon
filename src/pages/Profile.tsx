import { useState } from 'react';
import { useApp } from '@/lib/store';
import { PageHeader } from '@/components/Shell';
import { AnimatedBar } from '@/components/AnimatedBar';
import { ProgressRing } from '@/components/ProgressRing';
import { Brain, AlertCircle, Split, UserX, TrendingUp, ChevronDown } from 'lucide-react';

const EVOLUTION_STEPS = [
  { label: 'Programming', color: 'text-amber-400', bg: 'from-amber-500/20 to-orange-600/10' },
  { label: 'Software Engineering', color: 'text-accent-400', bg: 'from-accent-500/20 to-accent-600/10' },
  { label: 'AI', color: 'text-violet-400', bg: 'from-violet-500/20 to-violet-600/10' },
  { label: 'Cloud', color: 'text-cyan-400', bg: 'from-cyan-500/20 to-cyan-600/10' },
];

type EdgeCase = 'entertainment-heavy' | 'conflicted' | 'low-confidence';

const EDGE_CASES: Record<EdgeCase, { label: string; icon: any; clusters: { label: string; weight: number }[]; note: string }> = {
  'entertainment-heavy': {
    label: 'Entertainment-heavy user',
    icon: UserX,
    clusters: [
      { label: 'Entertainment', weight: 88 },
      { label: 'Software Engineering', weight: 35 },
      { label: 'DSA', weight: 22 },
      { label: 'Hardware', weight: 18 },
    ],
    note: 'Low technology signal. AI recommends introductory programming content to gently shift interests.',
  },
  'conflicted': {
    label: 'Conflicted interests',
    icon: Split,
    clusters: [
      { label: 'Software Engineering', weight: 72 },
      { label: 'Hardware', weight: 68 },
      { label: 'AI', weight: 65 },
      { label: 'Cybersecurity', weight: 60 },
    ],
    note: 'Multiple strong clusters with no clear winner. AI diversifies recommendations across clusters.',
  },
  'low-confidence': {
    label: 'Low-confidence user',
    icon: AlertCircle,
    clusters: [
      { label: 'Software Engineering', weight: 45 },
      { label: 'DSA', weight: 38 },
      { label: 'AI', weight: 30 },
      { label: 'Cloud', weight: 25 },
    ],
    note: 'Few interactions recorded. All clusters show Low confidence. AI asks for more signal before strong recommendations.',
  },
};

export default function Profile() {
  const { clusters } = useApp();
  const [edge, setEdge] = useState<EdgeCase>('entertainment-heavy');
  const ec = EDGE_CASES[edge];

  return (
    <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader title="Your AI Interest Profile" subtitle="Interests inferred from multiple behavioral signals — not keywords." />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main profile */}
        <div className="lg:col-span-2 space-y-6">
          <section className="card p-6">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Brain size={16} className="text-accent-400" /> Interest Clusters
            </h3>
            <div className="space-y-3.5">
              {clusters.map((c, i) => (
                <AnimatedBar key={c.id} value={c.weight} label={c.label} delay={i * 0.06} />
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-accent-400" /> Interest Evolution
            </h3>
            <div className="flex flex-col items-center gap-1">
              {EVOLUTION_STEPS.map((s, i) => (
                <div key={s.label} className="flex flex-col items-center w-full max-w-sm">
                  <div className={`rounded-xl border border-white/10 bg-gradient-to-br ${s.bg} px-4 py-3 w-full text-center`}>
                    <span className={`text-sm font-semibold ${s.color}`}>{s.label}</span>
                  </div>
                  {i < EVOLUTION_STEPS.length - 1 && <ChevronDown size={16} className="text-slate-600 my-0.5" />}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">
              The AI continuously updates your interest profile based on interactions.
            </p>
          </section>

          <section className="card p-6">
            <h3 className="text-sm font-semibold text-white mb-3">How AI Understands You</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              TechScroll AI doesn't just track what you watch — it infers <span className="text-slate-200">why</span> you
              watch it. Each interaction contributes weighted signals to interest clusters based on
              semantic attributes like technical depth, career relevance, and educational value.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed mt-3">
              A Java meme alone says "programming humor." But combined with a software-engineer
              lifestyle reel, a coding-interview joke, and a laptop comparison, the pattern reveals a
              broader <span className="text-accent-300">Software Engineering / Technology</span> interest — and the AI
              recommends accordingly.
            </p>
          </section>
        </div>

        {/* Right: confidence summary */}
        <div className="space-y-6">
          <section className="card p-5 text-center">
            <ProgressRing value={clusters[0]?.weight ?? 0} size={130} label="Top Interest" sublabel={clusters[0]?.label} />
            <div className="mt-4 space-y-2 text-left">
              {clusters.slice(0, 4).map((c) => (
                <div key={c.id} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{c.label}</span>
                  <span
                    className={`font-semibold ${
                      c.confidence === 'High' ? 'text-emerald-400' : c.confidence === 'Medium' ? 'text-amber-400' : 'text-slate-500'
                    }`}
                  >
                    {c.confidence}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Edge case testing */}
      <section className="card p-6 mt-6">
        <h3 className="text-sm font-semibold text-white mb-4">Edge-Case Testing</h3>
        <div className="flex flex-wrap gap-2 mb-5">
          {(Object.keys(EDGE_CASES) as EdgeCase[]).map((k) => {
            const Icon = EDGE_CASES[k].icon;
            return (
              <button
                key={k}
                onClick={() => setEdge(k)}
                className={`btn text-xs px-3 py-2 ${edge === k ? 'btn-primary' : 'btn-ghost'}`}
              >
                <Icon size={13} /> {EDGE_CASES[k].label}
              </button>
            );
          })}
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            {ec.clusters.map((c, i) => (
              <AnimatedBar key={c.label} value={c.weight} label={c.label} delay={i * 0.05} />
            ))}
          </div>
          <div className="rounded-xl border border-white/8 bg-white/3 p-4">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">AI Response</div>
            <p className="text-sm text-slate-300 leading-relaxed">{ec.note}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
