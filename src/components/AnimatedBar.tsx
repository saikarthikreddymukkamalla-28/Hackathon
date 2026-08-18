interface BarProps {
  value: number; // 0-100
  label: string;
  delay?: number;
  color?: string;
}

export function AnimatedBar({ value, label, delay = 0, color }: BarProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-slate-300">{label}</span>
        <span className="text-sm font-semibold text-white tabular-nums">{value}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${value}%`,
            background: color ?? 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
            animation: `growBar 1s cubic-bezier(0.22,1,0.36,1) ${delay}s both`,
          }}
        />
      </div>
    </div>
  );
}
