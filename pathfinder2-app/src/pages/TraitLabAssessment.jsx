import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';
import { TRAITLAB_ITEMS } from '../data/traitlabItems.js';
import { scoreTraitLabResponses } from '../engine/scoreNormaliser.js';

const SCALE = [
  { v: 1, l: 'Strongly disagree' },
  { v: 2, l: 'Disagree' },
  { v: 3, l: 'Slightly disagree' },
  { v: 4, l: 'Slightly agree' },
  { v: 5, l: 'Agree' },
  { v: 6, l: 'Strongly agree' },
];

const PAGE_SIZE = 6;

export default function TraitLabAssessment() {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [responses, setResponses] = useState({});
  const totalPages = Math.ceil(TRAITLAB_ITEMS.length / PAGE_SIZE);
  const pageItems = TRAITLAB_ITEMS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const answeredOnPage = pageItems.every((item) => responses[item.id] != null);
  const progress = Math.round((Object.keys(responses).length / TRAITLAB_ITEMS.length) * 100);

  const handleAnswer = (itemId, value) => {
    setResponses((prev) => ({ ...prev, [itemId]: value }));
  };

  const handleNext = () => {
    if (page < totalPages - 1) {
      setPage(page + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const traitlabScores = scoreTraitLabResponses(responses, TRAITLAB_ITEMS);
      const stored = JSON.parse(sessionStorage.getItem('pf_passport') || '{}');
      stored.traitlab = traitlabScores;
      sessionStorage.setItem('pf_passport', JSON.stringify(stored));
      navigate('/assessment/aim23');
    }
  };

  return (
    <div className="bg-paper min-h-screen">
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-mono text-brand-500 uppercase tracking-widest">Step 1 of 3 — TraitLab™</p>
            <p className="text-[11px] font-mono text-slate-400">{progress}%</p>
          </div>
          <div className="h-1 bg-line rounded-full overflow-hidden">
            <div className="h-full bg-brand-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <h1 className="font-display text-[26px] text-ink mb-2">Work personality</h1>
        <p className="text-[13px] text-slate-500 mb-8">
          Respond honestly based on how you typically behave, not how you'd like to be seen.
          There are no right or wrong answers.
        </p>

        <div className="space-y-6">
          {pageItems.map((item) => (
            <div key={item.id} className="card fade-up">
              <p className="text-[14px] text-ink mb-4 leading-relaxed">{item.text}</p>
              <div className="grid grid-cols-6 gap-1.5">
                {SCALE.map((opt) => (
                  <button
                    key={opt.v}
                    onClick={() => handleAnswer(item.id, opt.v)}
                    title={opt.l}
                    className={`h-9 rounded-lg text-[11px] font-medium transition-all border
                      ${responses[item.id] === opt.v
                        ? 'bg-brand-500 text-white border-brand-500'
                        : 'bg-paper text-slate-400 border-line hover:border-brand-400'}`}
                  >
                    {opt.v}
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-1.5 text-[9px] text-slate-400">
                <span>Strongly disagree</span>
                <span>Strongly agree</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-8">
          <button
            onClick={() => page > 0 && setPage(page - 1)}
            disabled={page === 0}
            className="text-[13px] font-medium px-5 py-2.5 rounded-full border border-line text-slate-500 disabled:opacity-30"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!answeredOnPage}
            className="text-[13px] font-medium px-6 py-2.5 rounded-full bg-ink text-paper disabled:opacity-30 transition-colors"
          >
            {page < totalPages - 1 ? 'Continue' : 'Next: AIM23 →'}
          </button>
        </div>
      </div>
    </div>
  );
}
