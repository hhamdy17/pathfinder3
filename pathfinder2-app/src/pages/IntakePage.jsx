import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';
import { CLUSTERS, CLUSTER_COLORS } from '../data/programmes.js';
import { buildPreferenceVector } from '../engine/matchingEngine.js';

export default function IntakePage() {
  const navigate = useNavigate();
  const [cgpa, setCgpa] = useState('');
  const [primaryCluster, setPrimaryCluster] = useState('');
  const [secondaryCluster, setSecondaryCluster] = useState('');

  const cgpaValid = cgpa !== '' && Number(cgpa) >= 0 && Number(cgpa) <= 4.0;
  const canContinue = cgpaValid && primaryCluster !== '';

  const handleContinue = () => {
    const preferenceVector = buildPreferenceVector(primaryCluster, secondaryCluster);
    const stored = JSON.parse(sessionStorage.getItem('pf_passport') || '{}');
    stored.cgpa = Number(cgpa);
    stored.preferenceVector = preferenceVector;
    stored.primaryCluster = primaryCluster;
    stored.secondaryCluster = secondaryCluster || null;
    sessionStorage.setItem('pf_passport', JSON.stringify(stored));
    navigate('/assessment/traitlab');
  };

  return (
    <div className="bg-paper min-h-screen">
      <NavBar />
      <div className="max-w-xl mx-auto px-6 py-12">
        <div className="mb-8">
          <p className="text-[11px] font-mono text-brand-500 uppercase tracking-widest mb-2">Before you begin</p>
          <h1 className="font-display text-[26px] text-ink mb-2">A couple of quick details</h1>
          <p className="text-[13px] text-slate-500">
            Your academic record and your own interests are part of the match too — alongside
            your personality, motivation, and reasoning assessments.
          </p>
        </div>

        <div className="card mb-5">
          <label className="text-[12px] font-semibold text-slate-700 block mb-2">Your current CGPA</label>
          <p className="text-[11px] text-slate-400 mb-3">On a 4.0 scale. Use your most recent SPM/STPM/Foundation/Diploma CGPA.</p>
          <input
            type="number"
            step="0.01"
            min="0"
            max="4.0"
            placeholder="e.g. 3.45"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
            className="w-full border border-line rounded-lg px-3.5 py-2.5 text-[14px] text-ink focus:outline-none focus:border-brand-400"
          />
          {cgpa !== '' && !cgpaValid && (
            <p className="text-[11px] text-coral-500 mt-1.5">Enter a CGPA between 0.00 and 4.00.</p>
          )}
        </div>

        <div className="card mb-8">
          <label className="text-[12px] font-semibold text-slate-700 block mb-2">Which field interests you most?</label>
          <p className="text-[11px] text-slate-400 mb-3">Pick your top choice — and optionally a second, if you're torn.</p>

          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2 mt-1">Primary interest</p>
          <div className="grid grid-cols-1 gap-2 mb-4">
            {CLUSTERS.map((c) => (
              <ClusterOption
                key={c}
                cluster={c}
                selected={primaryCluster === c}
                disabled={secondaryCluster === c}
                onClick={() => setPrimaryCluster(c)}
              />
            ))}
          </div>

          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2">Secondary interest (optional)</p>
          <div className="grid grid-cols-1 gap-2">
            {CLUSTERS.map((c) => (
              <ClusterOption
                key={c}
                cluster={c}
                selected={secondaryCluster === c}
                disabled={primaryCluster === c}
                onClick={() => setSecondaryCluster(secondaryCluster === c ? '' : c)}
                small
              />
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleContinue}
            disabled={!canContinue}
            className="text-[14px] font-medium px-6 py-2.5 rounded-full bg-ink text-paper disabled:opacity-30 transition-colors"
          >
            Continue to assessment →
          </button>
        </div>
      </div>
    </div>
  );
}

function ClusterOption({ cluster, selected, disabled, onClick, small }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`text-left flex items-center gap-2.5 rounded-lg border px-3.5 transition-all disabled:opacity-30 disabled:cursor-not-allowed
        ${small ? 'py-2' : 'py-2.5'}
        ${selected ? 'bg-brand-50 border-brand-400' : 'bg-paper border-line hover:border-brand-400/50'}`}
    >
      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: CLUSTER_COLORS[cluster] }} />
      <span className={`text-[13px] ${selected ? 'text-brand-700 font-medium' : 'text-ink'}`}>{cluster}</span>
    </button>
  );
}
