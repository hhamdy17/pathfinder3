import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';
import { scoreCognitive } from '../engine/scoreNormaliser.js';

// Simplified item banks for the MVP. Production would swap in full NuVeRe/AART item pools.
const NUVERE_ITEMS = [
  { q: 'Which word is the odd one out?', options: ['Generous', 'Frugal', 'Charitable', 'Giving'], answer: 1 },
  { q: 'If 3 workers complete a task in 12 days, how many days for 6 workers?', options: ['6', '12', '24', '4'], answer: 0 },
  { q: '"Audacious" most nearly means:', options: ['Timid', 'Bold', 'Careful', 'Slow'], answer: 1 },
  { q: 'A shop offers 20% off, then an extra 10% off the discounted price. Total discount?', options: ['30%', '28%', '22%', '18%'], answer: 1 },
  { q: 'Complete the analogy: Author is to Book as Composer is to ___', options: ['Orchestra', 'Symphony', 'Piano', 'Concert'], answer: 1 },
  { q: 'A train travels 60km in 45 minutes. What is its speed in km/h?', options: ['60', '80', '75', '90'], answer: 1 },
  { q: '"Ephemeral" most nearly means:', options: ['Permanent', 'Brief', 'Heavy', 'Bright'], answer: 1 },
  { q: 'If x + 5 = 2x - 3, what is x?', options: ['8', '6', '4', '2'], answer: 0 },
];

const AART_ITEMS = [
  { q: 'Sequence: 2, 6, 12, 20, 30, ?', options: ['38', '40', '42', '36'], answer: 1 },
  { q: 'Which shape completes the pattern? (Squares rotate 90° clockwise each step)', options: ['◧', '◨', '◩', '◪'], answer: 2 },
  { q: 'Sequence: 1, 1, 2, 3, 5, 8, ?', options: ['11', '13', '12', '10'], answer: 1 },
  { q: 'If all Bloops are Razzies, and all Razzies are Lazzies, are all Bloops Lazzies?', options: ['Yes', 'No', 'Cannot determine'], answer: 0 },
  { q: 'Sequence: 3, 9, 27, 81, ?', options: ['162', '243', '180', '216'], answer: 1 },
  { q: 'Find the odd one out: Triangle, Square, Pentagon, Circle, Hexagon', options: ['Triangle', 'Circle', 'Pentagon', 'Hexagon'], answer: 1 },
];

const PHASES = {
  intro: 'intro',
  nuvere: 'nuvere',
  aart: 'aart',
  done: 'done',
};

export default function CognitiveAssessment() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState(PHASES.intro);
  const [qIndex, setQIndex] = useState(0);
  const [nuvereCorrect, setNuvereCorrect] = useState(0);
  const [aartCorrect, setAartCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const timerRef = useRef(null);

  const currentBank = phase === PHASES.nuvere ? NUVERE_ITEMS : phase === PHASES.aart ? AART_ITEMS : [];
  const currentItem = currentBank[qIndex];

  useEffect(() => {
    if (phase !== PHASES.nuvere && phase !== PHASES.aart) return;
    setTimeLeft(20);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          advance(null);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase, qIndex]);

  const advance = (selectedIndex) => {
    clearInterval(timerRef.current);
    const isCorrect = selectedIndex != null && selectedIndex === currentItem.answer;
    if (phase === PHASES.nuvere && isCorrect) setNuvereCorrect((c) => c + 1);
    if (phase === PHASES.aart && isCorrect) setAartCorrect((c) => c + 1);

    if (qIndex < currentBank.length - 1) {
      setQIndex(qIndex + 1);
    } else if (phase === PHASES.nuvere) {
      setPhase(PHASES.aart);
      setQIndex(0);
    } else {
      finish(isCorrect);
    }
  };

  const finish = (lastAartCorrect) => {
    const finalAart = lastAartCorrect ? aartCorrect + 1 : aartCorrect;
    const cogScores = scoreCognitive(nuvereCorrect, NUVERE_ITEMS.length, finalAart, AART_ITEMS.length);
    const stored = JSON.parse(sessionStorage.getItem('pf_passport') || '{}');
    stored.cognitive = cogScores;
    sessionStorage.setItem('pf_passport', JSON.stringify(stored));
    setPhase(PHASES.done);
  };

  if (phase === PHASES.intro) {
    return (
      <div className="bg-paper min-h-screen">
        <NavBar />
        <div className="max-w-xl mx-auto px-6 py-20 text-center">
          <p className="text-[11px] font-mono text-purple-500 uppercase tracking-widest mb-3" style={{ color: '#7B6EF6' }}>Step 3 of 3 — Cognitive</p>
          <h1 className="font-display text-[28px] text-ink mb-4">NuVeRe + AART reasoning</h1>
          <p className="text-[14px] text-slate-500 mb-8 leading-relaxed">
            Two short timed sections — verbal/numerical reasoning, then abstract pattern reasoning.
            You'll have 20 seconds per question. Answer as many as you can; partial completion is fine.
          </p>
          <button
            onClick={() => setPhase(PHASES.nuvere)}
            className="text-[14px] font-medium px-7 py-3 rounded-full bg-ink text-paper"
          >
            Begin timed section
          </button>
        </div>
      </div>
    );
  }

  if (phase === PHASES.done) {
    return (
      <div className="bg-paper min-h-screen">
        <NavBar />
        <div className="max-w-xl mx-auto px-6 py-20 text-center">
          <h1 className="font-display text-[28px] text-ink mb-4">Assessment complete</h1>
          <p className="text-[14px] text-slate-500 mb-8">
            Your Talent Passport is ready. Generating your matched programmes now.
          </p>
          <button
            onClick={() => navigate('/results')}
            className="text-[14px] font-medium px-7 py-3 rounded-full bg-brand-500 text-white"
          >
            View my results →
          </button>
        </div>
      </div>
    );
  }

  const label = phase === PHASES.nuvere ? 'NuVeRe — Verbal & Numerical' : 'AART — Abstract Reasoning';
  const sectionProgress = Math.round(((qIndex + 1) / currentBank.length) * 100);

  return (
    <div className="bg-paper min-h-screen">
      <NavBar />
      <div className="max-w-xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-mono uppercase tracking-widest" style={{ color: '#7B6EF6' }}>{label}</p>
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-400">Q{qIndex + 1}/{currentBank.length}</span>
            <span className={`text-[12px] font-mono font-semibold ${timeLeft <= 5 ? 'text-coral-500' : 'text-slate-500'}`}>{timeLeft}s</span>
          </div>
        </div>
        <div className="h-1 bg-line rounded-full overflow-hidden mb-10">
          <div className="h-full rounded-full transition-all" style={{ width: `${sectionProgress}%`, background: '#7B6EF6' }} />
        </div>

        <div className="card">
          <p className="text-[16px] text-ink mb-6 leading-relaxed">{currentItem.q}</p>
          <div className="space-y-2.5">
            {currentItem.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => advance(i)}
                className="w-full text-left p-3.5 rounded-lg border border-line hover:border-brand-400 hover:bg-brand-50/40 transition-all text-[13px] text-ink"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
