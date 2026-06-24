import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SkillBar, GapBar, ScorePill, Btn, Tag, Card, SectionLabel } from '../components/ui/index.jsx';
import NavBar from '../components/NavBar.jsx';
import { PassportStamp } from '../components/PassportStamp.jsx';
import { TRAITLAB_TRAITS } from '../data/traitlab.js';
import { getProgramme, CLUSTER_COLORS } from '../data/programmes.js';
import { computeSkillGaps } from '../engine/matchingEngine.js';

export default function ReportPage() {
  const navigate = useNavigate();
  const { programmeId } = useParams();
  const [passport, setPassport] = useState(null);
  const [matches, setMatches] = useState(null);
  const [aiSummary, setAiSummary] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const [tab, setTab] = useState('Overview');

  useEffect(() => {
    const rawPassport = sessionStorage.getItem('pf_passport');
    const rawMatches = sessionStorage.getItem('pf_matches');
    if (!rawPassport || !rawMatches) { navigate('/assessment'); return; }
    const parsedPassport = JSON.parse(rawPassport);
    const parsedMatches = JSON.parse(rawMatches);
    setPassport(parsedPassport);
    setMatches(parsedMatches);
    generateAISummary(parsedPassport, parsedMatches);
  }, [programmeId]);

  const generateAISummary = async (passportData, matchList) => {
    setLoadingAI(true);
    try {
      const topProgrammeId = Number(programmeId) || matchList[0].id;
      const topProgramme = getProgramme(topProgrammeId) || matchList[0];
      const topMatchInList = matchList.find((m) => m.id === topProgrammeId) || matchList[0];
      const gapList = computeSkillGaps(passportData, topProgrammeId).slice(0, 3).map((g) => g.name).join(', ');
      const topCareers = matchList.slice(0, 3).map((c) => `${c.name} (${c.fitScore}% fit)`).join(', ');

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `You are a career counsellor writing a personalised summary for a Malaysian university student.

Top programme match: ${topProgramme.name} (${topMatchInList.fitScore}% fit)
Other top matches: ${topCareers}
Key skill gaps to bridge: ${gapList || 'none significant'}

Write a warm, honest, 3-paragraph career profile summary:
1. What this student's strengths say about them (be specific, not generic)
2. Why their top programme match suits them and what to expect studying it
3. A realistic, encouraging roadmap note about bridging any gaps

Keep it under 200 words. Write for the student directly (use "you/your"). No bullet points.`,
          }],
        }),
      });
      const json = await res.json();
      setAiSummary(json.content?.[0]?.text || 'Summary generation failed — check API key configuration.');
    } catch {
      setAiSummary('AI summary unavailable in this environment. Add your Anthropic API key to enable live generation.');
    }
    setLoadingAI(false);
  };

  if (!passport || !matches) return null;

  const topProgrammeId = Number(programmeId) || matches[0].id;
  const topProgramme = getProgramme(topProgrammeId) || matches[0];
  const topMatch = matches.find((m) => m.id === topProgrammeId) || matches[0];
  const gaps = computeSkillGaps(passport, topProgrammeId);
  const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;

  const skillScores = TRAITLAB_TRAITS.map((trait, i) => ({
    label: trait.label,
    score: Math.round(passport.traitlab[i] * 10),
  })).sort((a, b) => b.score - a.score).slice(0, 8);

  const TABS = ['Overview', 'Career Map', 'Skill Gaps', 'Roadmap'];

  return (
    <div className="min-h-screen bg-paper">
      <NavBar />

      {/* Header */}
      <div className="bg-card border-b border-line px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
            <span className="text-white text-[11px] font-bold">PF</span>
          </div>
          <span className="text-[13px] font-medium text-slate-700">Your Career Profile</span>
        </div>
        <div className="flex gap-2">
          <Btn variant="ghost" onClick={() => navigate('/assessment')}>Retake assessment</Btn>
          <Btn variant="primary" onClick={() => window.print()}>Download PDF</Btn>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Hero */}
        <Card className="mb-4 bg-gradient-to-br from-brand-50 to-white border-brand-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] text-brand-700 uppercase tracking-widest font-semibold mb-1">Your top programme match</p>
              <h1 className="font-display text-[22px] text-ink">{topProgramme.name}</h1>
              <p className="text-[12px] text-slate-500 mt-1">{topProgramme.cluster}</p>
            </div>
            <div className="text-right">
              <div className="text-[32px] font-display text-brand-700">{topMatch.fitScore}<span className="text-[16px]">%</span></div>
              <p className="text-[10px] text-slate-400">fit score</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {topProgramme.careers.slice(0, 4).map((c, i) => <Tag key={i}>{c}</Tag>)}
            <Tag variant="ok">{topProgramme.demand} demand</Tag>
          </div>
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-brand-100">
            <PassportStamp
              traitlabAvg={avg(passport.traitlab)}
              aim23Avg={avg(passport.aim23)}
              cognitiveAvg={avg(passport.cognitive)}
              size={64}
              animate={false}
            />
            <div className="flex gap-4 text-[11px] text-slate-500">
              <span>CGPA <strong className="text-ink font-mono">{passport.cgpa.toFixed(2)}</strong></span>
              <span>Top interest <strong className="text-ink">{passport.primaryCluster}</strong></span>
            </div>
          </div>
        </Card>

        {/* AI Summary */}
        <Card className="mb-4">
          <SectionLabel>Career Profile Summary</SectionLabel>
          {loadingAI ? (
            <div className="flex items-center gap-2.5 text-[12px] text-slate-400 py-2">
              <div className="w-4 h-4 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
              Generating your personalised summary…
            </div>
          ) : (
            <p className="text-[13px] text-slate-700 leading-relaxed">{aiSummary}</p>
          )}
        </Card>

        {/* Tabs */}
        <div className="flex gap-1 bg-line/50 rounded-xl p-1 w-fit mb-4">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`text-[11px] font-medium px-4 py-1.5 rounded-lg transition-all cursor-pointer
                ${tab === t ? 'bg-card text-ink shadow-card' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Overview tab */}
        {tab === 'Overview' && (
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <SectionLabel>Your Skill Profile</SectionLabel>
              {skillScores.map((s, i) => <SkillBar key={i} {...s} />)}
            </Card>
            <Card>
              <SectionLabel>Programme Matches</SectionLabel>
              {matches.slice(0, 5).map((m, i) => (
                <div key={m.id} className="flex items-center gap-2.5 py-2 border-b border-line/60 last:border-0">
                  <span className="text-[10px] text-slate-400 font-mono w-4">{i + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: CLUSTER_COLORS[m.cluster] }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-slate-800 truncate">{m.name}</p>
                    <p className="text-[10px] text-slate-400">{m.cluster}</p>
                  </div>
                  <ScorePill score={m.fitScore} />
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* Career Map tab */}
        {tab === 'Career Map' && (
          <div className="flex flex-col gap-3">
            {matches.slice(0, 6).map((m, i) => {
              const prog = getProgramme(m.id);
              return (
                <Card key={m.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-slate-400">#{i + 1}</span>
                        <h3 className="text-[14px] font-medium text-slate-800">{m.name}</h3>
                      </div>
                      <p className="text-[11px] text-slate-400">{m.cluster}</p>
                      <p className="text-[11px] text-slate-500 mt-1.5">Careers: {prog.careers.join(', ')}</p>
                    </div>
                    <ScorePill score={m.fitScore} />
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {prog.careers.slice(0, 3).map((c, j) => <Tag key={j}>{c}</Tag>)}
                    <Tag variant={prog.demand === 'Very High' || prog.demand === 'High' ? 'ok' : 'warn'}>
                      {prog.demand} demand
                    </Tag>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Skill Gaps tab */}
        {tab === 'Skill Gaps' && (
          <Card>
            <div className="flex items-center justify-between mb-4">
              <SectionLabel>Gaps to bridge · {topProgramme.name}</SectionLabel>
              <div className="flex items-center gap-4 text-[10px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <div className="w-5 h-1.5 bg-teal-400 rounded-full" /> Your level
                </span>
                <span className="flex items-center gap-1.5">
                  <div className="w-0.5 h-3.5 bg-coral-500 rounded-sm" /> Required
                </span>
              </div>
            </div>
            {gaps.length === 0
              ? <p className="text-[13px] text-slate-400 text-center py-6">No significant skill gaps for this programme. 🎉</p>
              : gaps.map((g, i) => (
                  <GapBar
                    key={i}
                    name={g.name}
                    critical={g.critical}
                    current={g.current}
                    required={g.required}
                    delta={`+${g.delta} pts needed`}
                    bridge="See roadmap for specific development steps"
                  />
                ))
            }
          </Card>
        )}

        {/* Roadmap tab */}
        {tab === 'Roadmap' && (
          <div className="flex flex-col gap-3">
            <Card className="border-l-4 border-l-brand-500">
              <p className="text-[11px] font-semibold text-brand-700 uppercase tracking-widest mb-1">Immediate · 0–3 months</p>
              <p className="text-[13px] text-slate-700">Confirm pathway type (Foundation / Diploma / STPM) based on your SPM results and target university requirements.</p>
            </Card>
            <Card className="border-l-4 border-l-teal-500">
              <p className="text-[11px] font-semibold text-teal-700 uppercase tracking-widest mb-1">Short term · 3–12 months</p>
              <p className="text-[13px] text-slate-700">
                Bridge critical skill gaps: {gaps.filter((g) => g.critical).map((g) => g.name).join(', ') || 'None identified'}.
                Enrol in your top recommended programme.
              </p>
            </Card>
            <Card className="border-l-4 border-l-amber-500">
              <p className="text-[11px] font-semibold text-amber-500 uppercase tracking-widest mb-1">Medium term · 1–3 years</p>
              <p className="text-[13px] text-slate-700">
                Complete your diploma or foundation, build a portfolio or project record relevant to {topProgramme.name}.
                Target internships in {topProgramme.cluster}.
              </p>
            </Card>
            <Card className="border-l-4 border-l-coral-500">
              <p className="text-[11px] font-semibold text-coral-500 uppercase tracking-widest mb-1">Long term · 3–5 years</p>
              <p className="text-[13px] text-slate-700">
                Degree completion and entry-level placement.
                Demand outlook: {topProgramme.demand}.
              </p>
            </Card>
          </div>
        )}

        {/* Footer CTA */}
        <Card className="mt-6 bg-brand-50 border-brand-100 text-center">
          <p className="text-[13px] font-medium text-brand-900 mb-1">Share with your counsellor</p>
          <p className="text-[11px] text-brand-700 mb-4">Your counsellor can view this report, add notes, and help you plan your next steps.</p>
          <Btn variant="primary">Email report to counsellor</Btn>
        </Card>
      </div>
    </div>
  );
}
