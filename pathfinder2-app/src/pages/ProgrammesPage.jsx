import { useState } from 'react';
import NavBar from '../components/NavBar.jsx';
import { Card, Tag } from '../components/ui/index.jsx';
import { PROGRAMMES, CLUSTERS, CLUSTER_COLORS } from '../data/programmes.js';

export default function ProgrammesPage() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? PROGRAMMES : PROGRAMMES.filter((p) => p.cluster === filter);

  return (
    <div className="bg-paper min-h-screen">
      <NavBar />
      <div className="max-w-5xl mx-auto px-6 py-14">
        <p className="text-[11px] font-mono text-brand-500 uppercase tracking-widest mb-2">Programme universe</p>
        <h1 className="font-display text-[36px] text-ink mb-6">55 APU programmes</h1>

        <div className="flex flex-wrap gap-2 mb-8">
          <FilterChip active={filter === 'All'} onClick={() => setFilter('All')} label="All" count={PROGRAMMES.length} />
          {CLUSTERS.map((c) => (
            <FilterChip
              key={c}
              active={filter === c}
              onClick={() => setFilter(c)}
              label={c}
              color={CLUSTER_COLORS[c]}
              count={PROGRAMMES.filter((p) => p.cluster === c).length}
            />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((p) => (
            <Card key={p.id}>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: CLUSTER_COLORS[p.cluster] }} />
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">{p.cluster}</span>
              </div>
              <h3 className="text-[15px] font-semibold text-ink mb-2">{p.name}</h3>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {p.careers.slice(0, 3).map((c, i) => <Tag key={i}>{c}</Tag>)}
              </div>
              <div className="flex items-center justify-end text-[11px] text-slate-400 pt-2 border-t border-line/60">
                <Tag variant={p.demand === 'Very High' || p.demand === 'High' ? 'ok' : 'warn'}>{p.demand} demand</Tag>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, label, color, count }) {
  return (
    <button
      onClick={onClick}
      className={`text-[12px] font-medium px-3.5 py-2 rounded-full border transition-all flex items-center gap-1.5
        ${active ? 'bg-ink text-paper border-ink' : 'bg-card text-slate-600 border-line hover:border-ink/30'}`}
    >
      {color && <span className="w-1.5 h-1.5 rounded-full" style={{ background: active ? '#F7F5F0' : color }} />}
      {label}
      <span className={`font-mono text-[10px] ${active ? 'text-paper/50' : 'text-slate-400'}`}>{count}</span>
    </button>
  );
}
