import { useApp } from '@/lib/store';
import { PageHeader } from '@/components/Shell';
import { useCountUp } from '@/components/useCountUp';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';
import { Film, Cpu, GraduationCap, Briefcase, Clapperboard } from 'lucide-react';

const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4'];

const CATEGORY_DATA = [
  { name: 'Programming Meme', value: 28 },
  { name: 'Career', value: 22 },
  { name: 'DSA', value: 18 },
  { name: 'AI', value: 14 },
  { name: 'Hardware', value: 10 },
  { name: 'Cloud', value: 8 },
];

const WATCH_DATA = [
  { name: '0-25%', value: 3 },
  { name: '25-50%', value: 5 },
  { name: '50-75%', value: 7 },
  { name: '75-100%', value: 9 },
];

const EVOLUTION_DATA = [
  { day: 'Mon', se: 45, ai: 30, dsa: 25, hw: 20 },
  { day: 'Tue', se: 55, ai: 40, dsa: 35, hw: 28 },
  { day: 'Wed', se: 68, ai: 52, dsa: 42, hw: 35 },
  { day: 'Thu', se: 75, ai: 64, dsa: 55, hw: 42 },
  { day: 'Fri', se: 82, ai: 72, dsa: 62, hw: 51 },
  { day: 'Sat', se: 88, ai: 80, dsa: 68, hw: 57 },
  { day: 'Sun', se: 92, ai: 84, dsa: 71, hw: 61 },
];

function StatCard({ icon: Icon, label, value, suffix, color }: { icon: any; label: string; value: number; suffix?: string; color: string }) {
  const animated = useCountUp(value);
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={15} className={color} />
        <span className="text-xs text-slate-400">{label}</span>
      </div>
      <div className="text-2xl font-bold text-white tabular-nums">
        {animated}
        {suffix}
      </div>
    </div>
  );
}

export default function Analytics() {
  const { clusters, recommendations } = useApp();

  const interestRadar = clusters.map((c) => ({
    subject: c.label.split(' ')[0],
    value: c.weight,
  }));

  const recScoreData = recommendations.slice(0, 6).map((r) => ({
    name: r.reel.title.length > 22 ? r.reel.title.slice(0, 20) + '…' : r.reel.title,
    score: r.match,
    category: r.reel.category,
  }));

  return (
    <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader title="Analytics" subtitle="Understand how your scrolling patterns translate into technology discovery." />

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <StatCard icon={Film} label="Total Reels Analyzed" value={24} color="text-accent-400" />
        <StatCard icon={Cpu} label="Technology Content" value={68} suffix="%" color="text-violet-400" />
        <StatCard icon={GraduationCap} label="Educational Content" value={54} suffix="%" color="text-emerald-400" />
        <StatCard icon={Briefcase} label="Career Content" value={37} suffix="%" color="text-amber-400" />
        <StatCard icon={Clapperboard} label="Entertainment" value={32} suffix="%" color="text-rose-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interest Distribution (Radar) */}
        <section className="card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Interest Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={interestRadar}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#8b93a7', fontSize: 11 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#5b6478', fontSize: 10 }} />
              <Radar dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </section>

        {/* Content Category Distribution (Pie) */}
        <section className="card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Content Category Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={CATEGORY_DATA}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                innerRadius={45}
                paddingAngle={2}
              >
                {CATEGORY_DATA.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#0f1422', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8 }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </section>

        {/* Watch Completion (Bar) */}
        <section className="card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Watch Completion</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={WATCH_DATA}>
              <XAxis dataKey="name" stroke="#5b6478" fontSize={11} />
              <YAxis stroke="#5b6478" fontSize={11} />
              <Tooltip
                contentStyle={{ background: '#0f1422', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8 }}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </section>

        {/* 7-Day Interest Evolution (Area) */}
        <section className="card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">7-Day Interest Evolution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={EVOLUTION_DATA}>
              <defs>
                <linearGradient id="gSE" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gAI" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#5b6478" fontSize={11} />
              <YAxis stroke="#5b6478" fontSize={11} />
              <Tooltip
                contentStyle={{ background: '#0f1422', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8 }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="se" name="Software Eng" stroke="#3b82f6" fill="url(#gSE)" strokeWidth={2} />
              <Area type="monotone" dataKey="ai" name="AI" stroke="#8b5cf6" fill="url(#gAI)" strokeWidth={2} />
              <Area type="monotone" dataKey="dsa" name="DSA" stroke="#22c55e" fillOpacity={0} strokeWidth={2} />
              <Area type="monotone" dataKey="hw" name="Hardware" stroke="#f59e0b" fillOpacity={0} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        {/* Recommendation Scores (Horizontal Bar) */}
        <section className="card p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold text-white mb-4">Recommendation Scores</h3>
          <ResponsiveContainer width="100%" height={Math.max(200, recScoreData.length * 48)}>
            <BarChart data={recScoreData} layout="vertical" margin={{ left: 20, right: 20 }}>
              <XAxis type="number" domain={[0, 100]} stroke="#5b6478" fontSize={11} />
              <YAxis
                type="category"
                dataKey="name"
                stroke="#8b93a7"
                fontSize={11}
                width={160}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{ background: '#0f1422', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8 }}
              />
              <Bar dataKey="score" name="Match %" radius={[0, 6, 6, 0]}>
                {recScoreData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>
      </div>

      {/* Scrolling Quality */}
      <section className="card p-6 mt-6">
        <h3 className="text-sm font-semibold text-white mb-5">Scrolling Quality</h3>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-rose-500/15 bg-rose-500/5 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Clapperboard size={16} className="text-rose-400" />
              <span className="text-sm font-semibold text-white">Before TechScroll AI</span>
            </div>
            <p className="text-sm text-slate-400">Entertainment-heavy scrolling with low educational signal.</p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 w-28">Entertainment</span>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-rose-500" style={{ width: '82%', animation: 'growBar 1s ease-out both' }} />
                </div>
                <span className="text-xs text-rose-300 w-8">82%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 w-28">Educational</span>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-slate-500" style={{ width: '18%', animation: 'growBar 1s ease-out both' }} />
                </div>
                <span className="text-xs text-slate-400 w-8">18%</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-5">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap size={16} className="text-emerald-400" />
              <span className="text-sm font-semibold text-white">After TechScroll AI</span>
            </div>
            <p className="text-sm text-slate-400">More educational + career-relevant technology content.</p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 w-28">Entertainment</span>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-slate-500" style={{ width: '32%', animation: 'growBar 1s ease-out both' }} />
                </div>
                <span className="text-xs text-slate-400 w-8">32%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 w-28">Educational</span>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: '68%', animation: 'growBar 1s ease-out both' }} />
                </div>
                <span className="text-xs text-emerald-300 w-8">68%</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
