import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';
import { PassportStamp, MiniBadge } from '../components/PassportStamp.jsx';
import { runMatchingEngine } from '../engine/matchingEngine.js';
import { CLUSTER_COLORS } from '../data/programmes.js';

export default function ResultsPage() {
  const navigate = useNavigate();
  const [passport, setPassport] = useState(null);
  const [matches, setMatches] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('pf_passport');
    if (!stored) { navigate('/assessment'); return; }
    const parsed = JSON.parse(stored);
    const isComplete = parsed.traitlab && parsed.aim23 && parsed.cognitive && parsed.preferenceVector && parsed.cgpa != null;
    if (!isComplete) { navigate('/assessment'); return; }
    setPassport(parsed);
    setMatches(runMatchingEngine(parsed));
  }, []);

  if (!passport || !matches) return null;

  const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
  const top5 = matches.slice(0, 5);
  const topMatch = top5[0];

  const handleViewReport = () => {
    sessionStorage.setItem('pf_matches', JSON.stringify(matches));
    navigate(`/report/${topMatch.id}`);
  };

  return (
    <div className="bg-paper min-h-screen">
      <NavBar />
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-10 fade-up">
          <p className="text-[11px] font-mono text-brand-500 uppercase tracking-widest mb-3">Your talent passport</p>
          <div className="flex justify-center mb-4">
            <PassportStamp
              traitlabAvg={avg(passport.traitlab)}
              aim23Avg={avg(passport.aim23)}
              cognitiveAvg={avg(passport.cognitive)}
              size={160}
            />
          </div>
          <div className="flex justify-center gap-6 mt-2">
            <MiniBadge label="TraitLab" value={avg(passport.traitlab)} color="#3D5AFE" />
            <MiniBadge label="AIM23" value={avg(passport.aim23)} color="#1FA67A" />
            <MiniBadge label="Cognitive" value={avg(passport.cognitive)} color="#7B6EF6" />
          </div>
          <div className="flex justify-center gap-5 mt-4 text-[11px] text-slate-400">
            <span>CGPA <strong className="text-ink font-mono">{passport.cgpa.toFixed(2)}</strong></span>
            <span>Top interest <strong className="text-ink">{passport.primaryCluster}</strong></span>
          </div>
        </div>

        <div className="card mb-6 bg-gradient-to-br from-brand-50 to-white border-brand-100">
          <p className="text-[11px] text-brand-700 uppercase tracking-widest font-semibold mb-1">Your top match</p>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-display text-[24px] text-ink">{topMatch.name}</h1>
              <p className="text-[12px] text-slate-500 mt-1">{topMatch.cluster}</p>
            </div>
            <div className="text-right">
              <div className="text-[32px] font-display text-brand-700">{topMatch.fitScore}<span className="text-[16px]">%</span></div>
              <p className="text-[10px] text-slate-400">fit score</p>
            </div>
          </div>
        </div>

        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-3">Top 5 matched programmes</p>
        <div className="card mb-8">
          {top5.map((m, i) => (
            <div key={m.id} className="flex items-center gap-3 py-3 border-b border-line/60 last:border-0">
              <span className="text-[11px] font-mono text-slate-400 w-5">{i + 1}</span>
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: CLUSTER_COLORS[m.cluster] }} />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-ink truncate">{m.name}</p>
                <p className="text-[10px] text-slate-400">{m.cluster}</p>
              </div>
              <span className="text-[12px] font-mono font-semibold text-slate-700">{m.fitScore}%</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button onClick={handleViewReport} className="text-[14px] font-medium px-7 py-3 rounded-full bg-ink text-paper">
            View full report →
          </button>
        </div>
      </div>
    </div>
  );
}
