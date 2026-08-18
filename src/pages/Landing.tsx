import { Link, useNavigate } from 'react-router-dom';
import {
  Zap,
  Eye,
  Brain,
  Filter,
  Sparkles,
  GraduationCap,
  ArrowRight,
  Play,
  ChevronRight,
} from 'lucide-react';
import { useDemoMode } from '@/lib/useDemoMode';

const PIPELINE = [
  { icon: Eye, label: 'Observe', color: 'text-accent-400' },
  { icon: Brain, label: 'Understand', color: 'text-violet-400' },
  { icon: Filter, label: 'Filter', color: 'text-fuchsia-400' },
  { icon: Sparkles, label: 'Recommend', color: 'text-emerald-400' },
  { icon: GraduationCap, label: 'Learn', color: 'text-amber-400' },
];

export default function Landing() {
  const navigate = useNavigate();
  const demo = useDemoMode();

  const launchDemo = () => {
    demo.start();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative px-6 md:px-12 pt-16 md:pt-24 pb-12 max-w-6xl mx-auto">
        <div className="flex justify-center mb-6">
          <span className="chip border-accent-500/30 bg-accent-500/10 text-accent-300">
            <Zap size={12} fill="currentColor" /> TechScroll AI
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white text-center tracking-tight leading-[1.05]">
          Make Your Scroll <span className="bg-gradient-to-r from-accent-400 to-violet-400 bg-clip-text text-transparent">Smarter.</span>
        </h1>
        <p className="text-slate-400 text-center mt-5 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          AI understands what you're really interested in — and turns your next Reel into an
          opportunity to learn.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <button onClick={launchDemo} className="btn btn-primary px-6 py-3 text-sm">
            <Play size={16} fill="white" /> Launch Live Demo
          </button>
          <Link to="/dashboard" className="btn btn-ghost px-6 py-3 text-sm">
            Explore Dashboard <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Pipeline */}
      <section className="px-6 md:px-12 max-w-5xl mx-auto pb-16">
        <div className="card p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {PIPELINE.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="flex items-center gap-4 md:gap-0">
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-14 w-14 rounded-2xl glass flex items-center justify-center">
                      <Icon size={22} className={step.color} />
                    </div>
                    <span className="text-xs font-semibold text-slate-300">{step.label}</span>
                  </div>
                  {i < PIPELINE.length - 1 && (
                    <ChevronRight size={18} className="text-slate-600 mx-2 hidden md:block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problem & Approach */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto pb-20 grid md:grid-cols-2 gap-6">
        <div className="card p-6 md:p-8">
          <h3 className="text-lg font-bold text-white mb-3">The Problem</h3>
          <p className="text-slate-400 leading-relaxed">
            Students don't necessarily need less social media.
          </p>
          <p className="text-slate-300 mt-2 leading-relaxed">
            They need better recommendations.
          </p>
          <div className="mt-5 flex items-center gap-2 text-sm text-rose-300">
            <span className="h-px flex-1 bg-rose-400/20" />
            <span className="text-xs">Entertainment-only scroll</span>
            <span className="h-px flex-1 bg-rose-400/20" />
          </div>
        </div>

        <div className="card p-6 md:p-8">
          <h3 className="text-lg font-bold text-white mb-3">Our Approach</h3>
          <p className="text-slate-400 leading-relaxed">
            Traditional systems ask:
          </p>
          <p className="text-slate-200 mt-1 italic">"What keyword did the student watch?"</p>
          <div className="h-px bg-white/8 my-4" />
          <p className="text-slate-400 leading-relaxed">TechScroll AI asks:</p>
          <p className="text-accent-300 mt-1 italic">
            "What does the student's behavior reveal about their broader interests?"
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto pb-24 text-center">
        <div className="card p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white">See it in action.</h2>
          <p className="text-slate-400 mt-3">
            Watch the automated demo walk through the full AI pipeline — from raw scroll data to a
            smarter recommendation.
          </p>
          <button onClick={launchDemo} className="btn btn-primary px-6 py-3 text-sm mt-6">
            <Play size={16} fill="white" /> Launch Live Demo
          </button>
        </div>
      </section>
    </div>
  );
}
