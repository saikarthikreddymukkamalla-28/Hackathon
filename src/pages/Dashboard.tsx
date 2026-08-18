import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Play,
  Sparkles,
  Brain,
  Ban,
  Filter,
  Zap,
  ChevronRight,
  X,
  Info,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { useDemoMode, DEMO_STEPS } from '@/lib/useDemoMode';
import { detectJavaTrap, evaluateHype } from '@/lib/engine';
import { SEED_REELS, ALL_REELS } from '@/lib/data';
import { PageHeader, EngineBadge } from '@/components/Shell';
import { ActivityPanel } from '@/components/ActivityPanel';
import { AnimatedBar } from '@/components/AnimatedBar';
import { ProgressRing } from '@/components/ProgressRing';
import { ReelCard } from '@/components/ReelCard';

export default function Dashboard() {
  const { clusters, recommendations, savedIds, toggleSave, markNotInterested } = useApp();
  const navigate = useNavigate();
  const demo = useDemoMode();
  const [scoreModalOpen, setScoreModalOpen] = useState(false);

  const javaTrap = useMemo(() => detectJavaTrap(SEED_REELS), []);
  const hypeReel = ALL_REELS.find((r) => r.id === 'r5')!;
  const hype = evaluateHype(hypeReel, ALL_REELS);
  const topRec = recommendations[0] ?? null;
  const currentReel = SEED_REELS[0];
  const recommendedReel = ALL_REELS.find((r) => r.id === 'r6')!;

  const launchDemo = () => {
    demo.start();
    navigate('/dashboard');
  };

  return (
    <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader title="Dashboard" subtitle="AI-powered technology discovery">
        <EngineBadge />
      </PageHeader>

      {/* Hero */}
      <section className="card p-6 md:p-8 mb-6 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent-500/10 blur-3xl" />
        <div className="relative">
          <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
            Your scrolling has a pattern.
          </h2>
          <p className="text-slate-400 mt-3 max-w-xl">
            AI analyzes your interactions to understand what you're actually interested in.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <button onClick={launchDemo} className="btn btn-primary px-5 py-2.5 text-sm">
              <Sparkles size={15} /> Analyze My Reels
            </button>
            <button onClick={launchDemo} className="btn btn-ghost px-5 py-2.5 text-sm">
              <Play size={15} fill="currentColor" /> Launch Live Demo
            </button>
          </div>
        </div>
      </section>

      {/* Demo runner */}
      <DemoRunner />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Left column: main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Interest Profile */}
          <section className="card p-6">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Brain size={16} className="text-accent-400" /> AI Interest Profile
            </h3>
            <div className="space-y-3.5">
              {clusters.map((c, i) => (
                <AnimatedBar key={c.id} value={c.weight} label={c.label} delay={i * 0.08} />
              ))}
            </div>
          </section>

          {/* Current Reel Analysis */}
          <section className="card p-6">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">Current Reel</div>
            <div className="flex flex-col md:flex-row gap-5">
              <div className="flex-shrink-0">
                <div className={`h-28 w-44 rounded-xl bg-gradient-to-br ${currentReel.gradient} flex items-center justify-center`}>
                  <span className="text-4xl">{currentReel.emoji}</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{currentReel.title}</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="chip text-slate-300">{currentReel.category}</span>
                  <span className="chip text-accent-300 border-accent-500/20 bg-accent-500/10">
                    Watched {currentReel.initialWatch}%
                  </span>
                </div>
                <div className="mt-4 p-3 rounded-lg bg-accent-500/8 border border-accent-500/20">
                  <div className="text-[10px] uppercase tracking-wider text-accent-300 mb-1">
                    Interest Detected
                  </div>
                  <div className="font-semibold text-white">Software Engineering / Technology</div>
                </div>
                <div className="mt-3">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">Why</div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Your interactions combine programming humor, software-engineering lifestyle
                    content, coding interviews and developer hardware. These signals indicate a
                    broader software-engineering interest rather than Java alone.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Recommended Tech Reel */}
          <section className="card p-6">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">
              Recommended Tech Reel
            </div>
            <div className="flex flex-col md:flex-row gap-5">
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <ProgressRing value={92} size={110} label="Match" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{recommendedReel.title}</h3>
                <div className="grid grid-cols-3 gap-3 mt-3">
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <div className="text-[10px] uppercase text-slate-500">Category</div>
                    <div className="text-sm font-semibold text-white mt-0.5">DSA</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <div className="text-[10px] uppercase text-slate-500">Difficulty</div>
                    <div className="text-sm font-semibold text-accent-400 mt-0.5">Intermediate</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <div className="text-[10px] uppercase text-slate-500">Confidence</div>
                    <div className="text-sm font-semibold text-emerald-400 mt-0.5">High</div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">
                    Why this recommendation
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Your coding and interview interactions indicate interest in deeper programming
                    concepts. This recommendation expands beyond Java while remaining strongly
                    connected to your software-engineering interest.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <button
                    onClick={() => navigate('/feed')}
                    className="btn btn-primary text-xs px-3 py-2"
                  >
                    <Play size={13} fill="white" /> Watch Reel
                  </button>
                  <button
                    onClick={() => toggleSave(recommendedReel.id)}
                    className={`btn text-xs px-3 py-2 ${savedIds.has(recommendedReel.id) ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    {savedIds.has(recommendedReel.id) ? 'Saved' : 'Save'}
                  </button>
                  <button
                    onClick={() => markNotInterested(recommendedReel.id)}
                    className="btn btn-ghost text-xs px-3 py-2"
                  >
                    Not Interested
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Java Trap Visualization */}
          <section className="card p-6">
            <h3 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
              <Ban size={16} className="text-rose-400" /> The Java Trap
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {/* Traditional */}
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                <div className="text-[10px] uppercase tracking-wider text-rose-300 mb-3">
                  Traditional Keyword Recommendation
                </div>
                <div className="space-y-2 text-sm">
                  <div className="text-slate-300">Java Meme</div>
                  <ChevronRight size={14} className="text-slate-600" />
                  <div className="text-slate-300">Keyword = Java</div>
                  <ChevronRight size={14} className="text-slate-600" />
                  <div className="text-rose-300 font-semibold">❌ More Java Content</div>
                </div>
              </div>
              {/* TechScroll AI */}
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <div className="text-[10px] uppercase tracking-wider text-emerald-300 mb-3">
                  TechScroll AI
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="text-slate-300">Java Meme + SE Lifestyle + Coding Interview + Laptop</div>
                  <ChevronRight size={14} className="text-slate-600" />
                  <div className="text-slate-300">Context + Behavior Analysis</div>
                  <ChevronRight size={14} className="text-slate-600" />
                  <div className="text-accent-300 font-semibold">Software Engineering / Technology</div>
                  <ChevronRight size={14} className="text-slate-600" />
                  <div className="text-emerald-300 font-semibold">✅ How HashMaps Actually Work</div>
                </div>
              </div>
            </div>
          </section>

          {/* AI Reasoning Graph */}
          <ReasoningGraph />

          {/* Content Quality Guard */}
          <section className="card p-6">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Filter size={16} className="text-fuchsia-400" /> AI Content Quality Guard
            </h3>
            <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-white">"10 AI Tools That Will Get You a Job"</span>
                <span className="chip border-amber-400/30 bg-amber-400/10 text-amber-300">
                  <AlertTriangle size={11} /> Hype Signal
                </span>
              </div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs text-slate-400">Hype Score</span>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-rose-500"
                    style={{ width: `${hype.hypeScore}%`, animation: 'growBar 1s ease-out both' }}
                  />
                </div>
                <span className="text-xs font-bold text-amber-300">{hype.hypeScore}/100</span>
              </div>
              <p className="text-xs text-slate-400">{hype.reason}</p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <div className="text-[10px] uppercase tracking-wider text-emerald-300 mb-1">
                Better Alternative
              </div>
              <div className="text-sm font-semibold text-white">{hype.betterAlternative}</div>
              <p className="text-xs text-slate-400 mt-1">{hype.betterReason}</p>
            </div>
          </section>

          {/* Recommendation Engine */}
          <section className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <TrendingUp size={16} className="text-accent-400" /> Recommendation Engine
              </h3>
              <button
                onClick={() => setScoreModalOpen(true)}
                className="btn btn-ghost text-xs px-3 py-1.5"
              >
                <Info size={13} /> Why this score?
              </button>
            </div>
            <div className="text-xs text-slate-400 leading-relaxed mb-4 font-mono">
              Score = Similarity × 0.35 + Behavior × 0.20 + Educational × 0.20 + Career × 0.15 +
              Novelty × 0.10 − Hype × 0.30
            </div>
            {topRec && (
              <div className="flex items-center gap-4">
                <ProgressRing value={topRec.match} size={90} stroke={7} label="Match" />
                <div className="flex-1 space-y-2">
                  {topRec.reasons.map((r) => (
                    <div key={r.label} className="flex items-center gap-3">
                      <span className="text-xs text-slate-400 w-36 shrink-0">{r.label}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent-500 to-violet-500"
                          style={{ width: `${Math.min(100, r.value * 3)}%`, animation: 'growBar 0.8s ease-out both' }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-white tabular-nums w-10 text-right">
                        {r.value}%
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 pt-1 border-t border-white/8">
                    <span className="text-xs text-rose-300 w-36 shrink-0">Hype Penalty</span>
                    <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500"
                        style={{ width: `${Math.min(100, topRec.hypePenalty * 3)}%`, animation: 'growBar 0.8s ease-out both' }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-rose-300 tabular-nums w-10 text-right">
                      -{topRec.hypePenalty}%
                    </span>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right column: activity + top recs */}
        <div className="space-y-6">
          <ActivityPanel className="h-[420px]" />

          <section className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Top Recommendations</h3>
              <Link to="/recommendations" className="text-xs text-accent-400 hover:text-accent-300 flex items-center gap-1">
                All <ArrowRight size={12} />
              </Link>
            </div>
            <div className="space-y-3">
              {recommendations.slice(0, 3).map((rec) => (
                <Link
                  key={rec.reel.id}
                  to="/recommendations"
                  className="flex items-center gap-3 rounded-lg p-2 hover:bg-white/5 transition-colors"
                >
                  <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${rec.reel.gradient} flex items-center justify-center shrink-0`}>
                    <span className="text-lg">{rec.reel.emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-white truncate">{rec.reel.title}</div>
                    <div className="text-[10px] text-slate-500">{rec.reel.category}</div>
                  </div>
                  <span className="text-xs font-bold text-accent-400 tabular-nums">{rec.match}%</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      {scoreModalOpen && topRec && (
        <ScoreModal rec={topRec} onClose={() => setScoreModalOpen(false)} />
      )}
    </div>
  );
}

function ReasoningGraph() {
  const signals = [
    { reel: 'Java Meme', signal: 'Programming Signal', color: 'from-amber-500/30 to-orange-600/20' },
    { reel: 'Software Engineer Lifestyle', signal: 'Career Signal', color: 'from-sky-500/30 to-blue-600/20' },
    { reel: 'Coding Interview', signal: 'DSA Signal', color: 'from-violet-500/30 to-purple-600/20' },
    { reel: 'Laptop Comparison', signal: 'Technology Signal', color: 'from-emerald-500/30 to-teal-600/20' },
  ];

  return (
    <section className="card p-6">
      <h3 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
        <Brain size={16} className="text-violet-400" /> AI Reasoning Graph
      </h3>
      <div className="flex flex-col items-center">
        {/* Signal nodes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
          {signals.map((s) => (
            <div key={s.signal} className="flex flex-col items-center gap-2">
              <div className={`rounded-xl border border-white/10 bg-gradient-to-br ${s.color} px-3 py-3 text-center w-full`}>
                <div className="text-[10px] text-slate-400 leading-tight">{s.reel}</div>
                <div className="text-xs font-semibold text-white mt-1">{s.signal}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Convergence lines */}
        <div className="flex flex-col items-center my-2">
          <div className="h-6 w-px bg-gradient-to-b from-accent-500/40 to-violet-500/40" />
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-accent-500/20 blur-xl animate-nodePulse" />
            <div className="relative rounded-xl border border-accent-500/40 bg-accent-500/15 px-5 py-3 text-center">
              <div className="text-sm font-bold text-white">Software Engineering / Technology</div>
            </div>
          </div>
          <div className="h-6 w-px bg-gradient-to-b from-violet-500/40 to-emerald-500/40" />
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2">
            <div className="text-sm font-semibold text-emerald-300">How HashMaps Actually Work</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScoreModal({ rec, onClose }: { rec: any; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="glass-strong rounded-2xl p-6 max-w-md w-full animate-slideUp">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Why this score?</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={18} />
          </button>
        </div>
        <div className="flex justify-center mb-5">
          <ProgressRing value={rec.match} size={120} label="Final Match" />
        </div>
        <div className="space-y-3">
          {rec.reasons.map((r: any) => (
            <div key={r.label} className="rounded-lg bg-white/5 p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">{r.label}</span>
                <span className="text-sm font-bold text-white">{r.value}%</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{r.detail}</p>
            </div>
          ))}
          <div className="rounded-lg bg-rose-500/8 border border-rose-500/15 p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-rose-300">Hype Penalty</span>
              <span className="text-sm font-bold text-rose-300">-{rec.hypePenalty}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DemoRunner() {
  const demo = useDemoMode();
  const navigate = useNavigate();

  return (
    <section className="card p-5 mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Zap size={16} className="text-accent-400" /> Live Demo Mode
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Automated {DEMO_STEPS.length}-step AI pipeline presentation.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!demo.running && !demo.finished && (
            <button onClick={demo.start} className="btn btn-primary text-xs px-3 py-2">
              <Play size={13} fill="white" /> Start
            </button>
          )}
          {demo.running && (
            <button onClick={demo.pause} className="btn btn-ghost text-xs px-3 py-2">
              Pause
            </button>
          )}
          {!demo.running && demo.currentStep >= 0 && !demo.finished && (
            <button onClick={demo.resume} className="btn btn-ghost text-xs px-3 py-2">
              Resume
            </button>
          )}
          <button onClick={demo.stepBack} className="btn btn-ghost text-xs px-2 py-2" disabled={demo.currentStep <= 0}>
            ‹
          </button>
          <button onClick={demo.stepForward} className="btn btn-ghost text-xs px-2 py-2" disabled={demo.currentStep >= DEMO_STEPS.length - 1}>
            ›
          </button>
          <button onClick={demo.reset} className="btn btn-ghost text-xs px-3 py-2">
            Reset
          </button>
          <div className="flex items-center gap-1 ml-1">
            {[0.5, 1, 2].map((s) => (
              <button
                key={s}
                onClick={() => demo.changeSpeed(s)}
                className={`text-xs px-2 py-1 rounded-md ${
                  demo.speed === s ? 'bg-accent-500/20 text-accent-300' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden mb-4">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-500 to-violet-500 transition-all duration-500"
          style={{ width: `${((demo.currentStep + 1) / DEMO_STEPS.length) * 100}%` }}
        />
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {DEMO_STEPS.map((step, i) => {
          const active = i === demo.currentStep;
          const done = i < demo.currentStep || demo.finished;
          return (
            <div
              key={i}
              className={`flex items-start gap-2.5 rounded-lg p-2.5 text-xs transition-all ${
                active
                  ? 'bg-accent-500/12 border border-accent-500/30'
                  : done
                  ? 'bg-emerald-500/5 border border-emerald-500/15'
                  : 'bg-white/3 border border-white/8'
              }`}
            >
              <div
                className={`mt-0.5 h-4 w-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 ${
                  done ? 'bg-emerald-500 text-white' : active ? 'bg-accent-500 text-white animate-pulseDot' : 'bg-white/10 text-slate-500'
                }`}
              >
                {done ? '✓' : i + 1}
              </div>
              <div>
                <div className={`font-semibold ${active ? 'text-white' : done ? 'text-emerald-300' : 'text-slate-400'}`}>
                  {step.title}
                </div>
                {active && <div className="text-slate-400 mt-0.5">{step.detail}</div>}
              </div>
            </div>
          );
        })}
      </div>

      {demo.finished && (
        <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center animate-slideUp">
          <div className="text-2xl mb-1">🎉</div>
          <div className="text-sm font-bold text-white">Recommendation Ready</div>
          <div className="text-xs text-slate-400 mt-1">
            Software Engineering / Technology → <span className="text-emerald-300 font-semibold">How HashMaps Actually Work</span> · 92% Match
          </div>
          <button onClick={() => navigate('/recommendations')} className="btn btn-primary text-xs px-4 py-2 mt-3">
            View Recommendations <ArrowRight size={13} />
          </button>
        </div>
      )}
    </section>
  );
}
