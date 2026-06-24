import NavBar from '../components/NavBar.jsx';
import { Card } from '../components/ui/index.jsx';

export default function ModelPage() {
  return (
    <div className="bg-paper min-h-screen">
      <NavBar />
      <div className="max-w-3xl mx-auto px-6 py-14">
        <p className="text-[11px] font-mono text-brand-500 uppercase tracking-widest mb-2">Methodology</p>
        <h1 className="font-display text-[36px] text-ink mb-4">The science behind your match</h1>
        <p className="text-[15px] text-slate-500 leading-relaxed mb-10 max-w-xl">
          PathFinder doesn't rely on a single 10-minute quiz. Your Talent Passport draws on
          multiple validated assessment traditions, your academic record, and your own
          preferences — combined into one picture of where you're likely to thrive.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-10">
          <LayerCard
            color="#3D5AFE"
            name="TraitLab™"
            dims="16 work personality traits"
            desc="Grounded in the Big Five / Five-Factor Model — the most widely replicated personality framework in psychological science. Measures how you naturally work: reliability, drive, sociability, and more."
          />
          <LayerCard
            color="#1FA67A"
            name="AIM23"
            dims="23 motivators"
            desc="A structured motivation inventory spanning work content, personal drivers, social orientation, and environment preference. Measures what energises you, not just what you're capable of."
          />
          <LayerCard
            color="#7B6EF6"
            name="Cognitive Reasoning"
            dims="Verbal, numerical & abstract reasoning"
            desc="Short, timed reasoning tasks grounded in established cognitive ability theory — the same family of science behind most academic aptitude testing."
          />
          <LayerCard
            color="#C8901F"
            name="Academic & Preference"
            dims="CGPA + course interest"
            desc="Your academic track record and your own stated interests are weighted alongside your psychometric profile, so the match reflects both who you are and what you actually want."
          />
        </div>

        <h2 className="font-display text-[24px] text-ink mb-4 mt-12">Why this approach is different</h2>
        <Card>
          <ul className="space-y-3 text-[13px] text-slate-700">
            <li className="flex gap-2"><span className="text-teal-500">•</span> Most career quizzes measure one thing — usually interests. PathFinder combines personality, motivation, cognitive reasoning, academic performance, and personal preference into a single, holistic match.</li>
            <li className="flex gap-2"><span className="text-teal-500">•</span> Every programme in our database has its own profile, built from real occupational competency frameworks — not generic stereotypes about what a "tech person" or "creative person" looks like.</li>
            <li className="flex gap-2"><span className="text-teal-500">•</span> The result is a ranked shortlist, not a single forced answer — because more than one path can genuinely fit you well.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function LayerCard({ color, name, dims, desc }) {
  return (
    <Card>
      <div className="flex items-center gap-2.5 mb-3">
        <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${color}1A` }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
        </span>
        <h3 className="text-[15px] font-semibold text-ink">{name}</h3>
      </div>
      <p className="text-[11px] font-mono text-slate-400 mb-2">{dims}</p>
      <p className="text-[12px] text-slate-500 leading-relaxed">{desc}</p>
    </Card>
  );
}
