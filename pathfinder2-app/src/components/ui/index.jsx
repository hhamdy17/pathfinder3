export function Btn({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 text-[13px] font-medium px-4 py-2.5 rounded-full transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-ink text-paper hover:bg-slate-900 shadow-card',
    secondary: 'bg-brand-500 text-white hover:bg-brand-600 shadow-card',
    ghost: 'bg-transparent text-slate-700 hover:bg-line/60 border border-line',
    outline: 'bg-transparent text-ink border border-ink/15 hover:border-ink/40',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function Tag({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-line/60 text-slate-700',
    ok: 'bg-teal-50 text-teal-700',
    warn: 'bg-amber-50 text-amber-500',
    brand: 'bg-brand-50 text-brand-700',
  };
  return (
    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${variants[variant]}`}>
      {children}
    </span>
  );
}

export function ScorePill({ score }) {
  const color = score >= 75 ? 'bg-teal-50 text-teal-700' : score >= 55 ? 'bg-amber-50 text-amber-500' : 'bg-line/60 text-slate-500';
  return (
    <span className={`text-[12px] font-semibold px-2.5 py-1 rounded-full font-mono ${color}`}>
      {score}%
    </span>
  );
}

export function SkillBar({ label, score }) {
  const pct = Math.max(0, Math.min(100, score));
  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="text-[12px] text-slate-700">{label}</span>
        <span className="text-[11px] font-mono text-slate-400">{Math.round(pct)}</span>
      </div>
      <div className="h-1.5 bg-line/60 rounded-full overflow-hidden">
        <div className="h-full bg-brand-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function GapBar({ name, critical, current, required, delta, bridge }) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[12px] font-medium text-slate-900 flex items-center gap-1.5">
          {name}
          {critical && <span className="w-1.5 h-1.5 rounded-full bg-coral-500" />}
        </span>
        <span className="text-[10px] font-mono text-slate-400">{delta}</span>
      </div>
      <div className="relative h-2 bg-line/60 rounded-full overflow-hidden">
        <div className="absolute h-full bg-teal-400 rounded-full" style={{ width: `${current}%` }} />
        <div className="absolute h-full w-0.5 bg-coral-500" style={{ left: `${required}%` }} />
      </div>
      <p className="text-[10px] text-slate-400 mt-1">{bridge}</p>
    </div>
  );
}

export function Card({ children, className = '' }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function SectionLabel({ children }) {
  return (
    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-3">
      {children}
    </p>
  );
}

export function LayerDot({ color, label }) {
  return (
    <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
