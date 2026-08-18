import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Film,
  Sparkles,
  User,
  BarChart3,
  Cpu,
  Home,
  Zap,
} from 'lucide-react';
import { useApp } from '@/lib/store';

const NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/feed', label: 'Feed', icon: Film },
  { to: '/recommendations', label: 'Recommendations', icon: Sparkles },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/architecture', label: 'Architecture', icon: Cpu },
];

export function Sidebar() {
  const location = useLocation();
  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 h-screen sticky top-0 border-r border-white/8 bg-ink-900/60 backdrop-blur-xl">
      <div className="px-5 py-5 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent-500 to-violet-500 flex items-center justify-center shadow-glow">
          <Zap size={18} className="text-white" fill="white" />
        </div>
        <div>
          <div className="text-sm font-bold text-white leading-tight">TechScroll AI</div>
          <div className="text-[10px] text-slate-500 leading-tight">Smarter discovery</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto no-scrollbar">
        {NAV.map((item) => {
          const active =
            item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                active
                  ? 'bg-accent-500/12 text-white border border-accent-500/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon size={17} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-white/8">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulseDot" />
          AI Engine Active
        </div>
      </div>
    </aside>
  );
}

export function BottomNav() {
  const location = useLocation();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass-strong border-t border-white/10">
      <div className="flex items-center justify-around px-1 py-1.5">
        {NAV.filter((n) => n.to !== '/').map((item) => {
          const active = location.pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-[10px] transition-colors ${
                active ? 'text-accent-400' : 'text-slate-500'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export function MobileTopBar() {
  return (
    <div className="md:hidden sticky top-0 z-30 glass-strong border-b border-white/8 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent-500 to-violet-500 flex items-center justify-center">
          <Zap size={15} className="text-white" fill="white" />
        </div>
        <span className="text-sm font-bold text-white">TechScroll AI</span>
      </div>
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulseDot" />
        Active
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-slate-400 mt-1 text-sm md:text-base">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

export function EngineBadge() {
  const { activity } = useApp();
  return (
    <div className="hidden md:flex items-center gap-2 chip border-emerald-400/25 bg-emerald-400/8 text-emerald-300">
      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulseDot" />
      AI Engine Active
      <span className="text-slate-500">·</span>
      <span className="text-slate-400">{activity.length} events</span>
    </div>
  );
}
