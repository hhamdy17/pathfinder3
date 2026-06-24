import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';
import { AIM23_CATEGORIES, AIM23_MOTIVATORS } from '../data/aim23.js';
import { scoreAIM23Responses } from '../engine/scoreNormaliser.js';

const OPTIONS = [
  { v: 'drains', label: 'Drains me', sub: 'I avoid this when I can' },
  { v: 'neutral', label: 'Neutral', sub: "I don't mind either way" },
  { v: 'energises', label: 'Energises me', sub: 'I actively seek this out' },
];

const categoryEntries = Object.entries(AIM23_CATEGORIES);

export default function AIM23Assessment() {
  const navigate = useNavigate();
  const [catIndex, setCatIndex] = useState(0);
  const [responses, setResponses] = useState({});

  const [catName, items] = categoryEntries[catIndex];
  const answeredOnPage = items.every((item) => responses[item.key] != null);
  const totalAnswered = Object.keys(responses).length;
  const progress = Math.round((totalAnswered / AIM23_MOTIVATORS.length) * 100);

  const handleAnswer = (key, value) => setResponses((prev) => ({ ...prev, [key]: value }));

  const handleNext = () => {
    if (catIndex < categoryEntries.length - 1) {
      setCatIndex(catIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const motivatorKeys = AIM23_MOTIVATORS.map((m) => m.key);
      const aim23Scores = scoreAIM23Responses(responses, motivatorKeys);
      const stored = JSON.parse(sessionStorage.getItem('pf_passport') || '{}');
      stored.aim23 = aim23Scores;
      sessionStorage.setItem('pf_passport', JSON.stringify(stored));
      navigate('/assessment/cognitive');
    }
  };

  return (
    <div className="bg-paper min-h-screen">
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-mono text-teal-500 uppercase tracking-widest">Step 2 of 3 — AIM23</p>
            <p className="text-[11px] font-mono text-slate-400">{progress}%</p>
          </div>
          <div className="h-1 bg-line rounded-full overflow-hidden">
            <div className="h-full bg-teal-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <h1 className="font-display text-[26px] text-ink mb-2">What energises you?</h1>
        <p className="text-[13px] text-slate-500 mb-1">
          For each item, choose how it feels to you — not how important you think it should be.
        </p>
        <p className="text-[11px] font-mono text-slate-400 mb-8 uppercase tracking-widest">{catName}</p>

        <div className="space-y-5">
          {items.map((item) => (
            <div key={item.key} className="card fade-up">
              <p className="text-[14px] text-ink mb-4">{item.label}</p>
              <div className="grid grid-cols-3 gap-2">
                {OPTIONS.map((opt) => (
                  <button
                    key={opt.v}
                    onClick={() => handleAnswer(item.key, opt.v)}
                    className={`text-left p-3 rounded-lg border transition-all
                      ${responses[item.key] === opt.v
                        ? 'bg-teal-50 border-teal-400'
                        : 'bg-paper border-line hover:border-teal-400/50'}`}
                  >
                    <div className={`text-[12px] font-medium ${responses[item.key] === opt.v ? 'text-teal-700' : 'text-ink'}`}>{opt.label}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-8">
          <button
            onClick={() => catIndex > 0 && setCatIndex(catIndex - 1)}
            disabled={catIndex === 0}
            className="text-[13px] font-medium px-5 py-2.5 rounded-full border border-line text-slate-500 disabled:opacity-30"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!answeredOnPage}
            className="text-[13px] font-medium px-6 py-2.5 rounded-full bg-ink text-paper disabled:opacity-30 transition-colors"
          >
            {catIndex < categoryEntries.length - 1 ? 'Continue' : 'Next: Cognitive →'}
          </button>
        </div>
      </div>
    </div>
  );
}
