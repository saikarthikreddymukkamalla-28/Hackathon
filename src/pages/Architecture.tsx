import { PageHeader } from '@/components/Shell';
import {
  Eye,
  Brain,
  Activity,
  Layers,
  Sparkles,
  Gauge,
  Filter,
  Target,
  RefreshCw,
  Cpu,
  Code2,
  Boxes,
  GitCompare,
} from 'lucide-react';

const PIPELINE = [
  { icon: Eye, label: 'Reel Interactions', color: 'text-accent-400', bg: 'from-accent-500/20 to-accent-600/10' },
  { icon: Code2, label: 'Content Understanding', color: 'text-sky-400', bg: 'from-sky-500/20 to-sky-600/10' },
  { icon: Activity, label: 'Behavior Analysis', color: 'text-cyan-400', bg: 'from-cyan-500/20 to-cyan-600/10' },
  { icon: Layers, label: 'Interest Clustering', color: 'text-violet-400', bg: 'from-violet-500/20 to-violet-600/10' },
  { icon: Brain, label: 'Semantic Interest Inference', color: 'text-fuchsia-400', bg: 'from-fuchsia-500/20 to-fuchsia-600/10' },
  { icon: Sparkles, label: 'Candidate Generation', color: 'text-emerald-400', bg: 'from-emerald-500/20 to-emerald-600/10' },
  { icon: Gauge, label: 'Recommendation Scoring', color: 'text-amber-400', bg: 'from-amber-500/20 to-amber-600/10' },
  { icon: Filter, label: 'Hype / Quality Filter', color: 'text-rose-400', bg: 'from-rose-500/20 to-rose-600/10' },
  { icon: Target, label: 'Personalized Tech Recommendation', color: 'text-accent-400', bg: 'from-accent-500/20 to-accent-600/10' },
  { icon: RefreshCw, label: 'Feedback Loop', color: 'text-emerald-400', bg: 'from-emerald-500/20 to-emerald-600/10' },
];

const TECH = [
  { label: 'React', icon: Code2 },
  { label: 'TypeScript', icon: Cpu },
  { label: 'AI Engine', icon: Brain },
  { label: 'Semantic Similarity', icon: GitCompare },
  { label: 'Recommendation Engine', icon: Gauge },
  { label: 'Recharts', icon: Boxes },
];

export default function Architecture() {
  return (
    <div className="px-4 md:px-8 py-6 max-w-5xl mx-auto">
      <PageHeader title="Architecture & AI Explanation" subtitle="How TechScroll AI turns raw scroll data into smarter technology discovery." />

      {/* Pipeline */}
      <section className="card p-6 md:p-8 mb-6">
        <h3 className="text-sm font-semibold text-white mb-6">AI Pipeline</h3>
        <div className="flex flex-col items-center gap-1">
          {PIPELINE.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="flex flex-col items-center w-full max-w-md">
                <div className={`relative rounded-2xl border border-white/10 bg-gradient-to-br ${step.bg} px-5 py-4 w-full text-center`}>
                  <div className="flex items-center justify-center gap-2.5">
                    <Icon size={18} className={step.color} />
                    <span className="text-sm font-semibold text-white">{step.label}</span>
                  </div>
                </div>
                {i < PIPELINE.length - 1 && (
                  <div className="h-7 w-px bg-gradient-to-b from-white/15 to-white/5" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Tech labels */}
      <section className="card p-6">
        <h3 className="text-sm font-semibold text-white mb-4">Technology Stack</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {TECH.map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.label} className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/3 px-4 py-3">
                <Icon size={16} className="text-accent-400" />
                <span className="text-sm text-slate-200">{t.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Explanation */}
      <section className="card p-6 mt-6">
        <h3 className="text-sm font-semibold text-white mb-3">How the AI Engine Works</h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          Each reel carries semantic attributes — topic, intent, technical depth, career relevance,
          educational value, entertainment value, hype score, and related topics. These attributes
          map to weighted contributions across interest clusters.
        </p>
        <p className="text-sm text-slate-400 leading-relaxed mt-3">
          When you interact (watch, like, save, or dismiss), the engine updates cluster weights using
          behavioral multipliers. It then scores candidate reels using a transparent formula that
          combines similarity, behavior, educational value, career relevance, and novelty — minus a
          hype penalty that filters out exaggerated career-claim content.
        </p>
        <p className="text-sm text-slate-400 leading-relaxed mt-3">
          The engine is structured behind a clean interface so an external LLM can be connected later
          for richer semantic inference without changing the UI.
        </p>
      </section>
    </div>
  );
}
