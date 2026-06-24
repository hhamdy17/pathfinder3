import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';
import { PassportStamp } from '../components/PassportStamp.jsx';
import { CLUSTERS, CLUSTER_COLORS, PROGRAMMES } from '../data/programmes.js';

export default function LandingPage() {
  return (
    <div className="bg-paper min-h-screen">
      <NavBar />

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono text-slate-500 bg-card border border-line rounded-full px-3 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            55 APU programmes · 41 passport dimensions
          </div>
          <h1 className="font-display text-[44px] md:text-[54px] leading-[1.05] text-ink mb-5">
            Every student carries
            <br />a <em className="text-brand-500">Talent Passport.</em>
          </h1>
          <p className="text-[16px] text-slate-500 leading-relaxed mb-8 max-w-md">
            PathFinder matches Malaysian students to the right degree path using validated
            personality, motivation, and cognitive assessments — not a 10-minute quiz.
          </p>
          <div className="flex items-center gap-3">
            <Link to="/assessment" className="text-[14px] font-medium px-6 py-3 rounded-full bg-ink text-paper hover:bg-slate-900 transition-colors">
              Take the assessment →
            </Link>
            <Link to="/model" className="text-[14px] font-medium px-6 py-3 rounded-full border border-ink/15 text-ink hover:border-ink/40 transition-colors">
              See the model
            </Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative bg-ink rounded-xl2 p-10 shadow-lift">
            <PassportStamp traitlabAvg={8.1} aim23Avg={7.4} cognitiveAvg={8.6} size={220} />
            <div className="mt-6 space-y-2">
              <LegendRow color="#3D5AFE" label="TraitLab™" sub="16 work personality traits" />
              <LegendRow color="#1FA67A" label="AIM23" sub="23 motivators, 4 categories" />
              <LegendRow color="#7B6EF6" label="Cognitive" sub="NuVeRe + AART reasoning" />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-line bg-card/50">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-3 text-[12px] text-slate-400 font-mono">
          <span>BACKED BY VALIDATED PSYCHOMETRIC SCIENCE</span>
          <span>·</span>
          <span>O*NET-ANCHORED DEMAND VECTORS</span>
          <span>·</span>
          <span>BIG FIVE / FFM GROUNDED</span>
          <span>·</span>
          <span>CHC COGNITIVE THEORY</span>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-[11px] font-mono text-brand-500 uppercase tracking-widest mb-2">How matching works</p>
        <h2 className="font-display text-[32px] text-ink mb-12 max-w-xl">Three validated instruments, one weighted match.</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <StepCard
            color="#3D5AFE"
            weight="45%"
            title="TraitLab™"
            desc="16 work-related personality traits grounded in the Big Five model. Measures who the student is at work — reliability, drive, sociability, intellect."
          />
          <StepCard
            color="#1FA67A"
            weight="35%"
            title="AIM23"
            desc="23 motivators across work content, drivers, social orientation, and environment preference. Measures what energises the student, not just what they're good at."
          />
          <StepCard
            color="#7B6EF6"
            weight="20%"
            title="Cognitive"
            desc="NuVeRe (verbal + numerical) and AART (abstract reasoning) — a threshold layer measuring raw reasoning capacity for technical programmes."
          />
        </div>
      </section>

      {/* PROGRAMME CLUSTERS */}
      <section className="bg-ink py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-[11px] font-mono text-brand-400 uppercase tracking-widest mb-2">Programme universe</p>
          <h2 className="font-display text-[32px] text-paper mb-10 max-w-xl">55 programmes across 7 clusters.</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLUSTERS.map((cluster) => {
              const count = PROGRAMMES.filter((p) => p.cluster === cluster).length;
              return (
                <div key={cluster} className="bg-white/5 border border-white/10 rounded-xl2 p-5">
                  <div className="w-2 h-2 rounded-full mb-3" style={{ background: CLUSTER_COLORS[cluster] }} />
                  <p className="text-[13px] text-paper font-medium leading-snug mb-1">{cluster}</p>
                  <p className="text-[11px] text-paper/40 font-mono">{count} programmes</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="font-display text-[32px] text-ink mb-4">Ready to find your fit?</h2>
        <p className="text-[15px] text-slate-500 mb-8 max-w-md mx-auto">
          The full assessment takes about 18 minutes. You'll get a ranked list of your top
          5 programme matches with a detailed Talent Passport report.
        </p>
        <Link to="/assessment" className="text-[14px] font-medium px-7 py-3.5 rounded-full bg-brand-500 text-white hover:bg-brand-600 transition-colors inline-block">
          Start your assessment
        </Link>
      </section>

      <footer className="border-t border-line py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-[11px] text-slate-400">
          <span>PathFinder — built for APU, Malaysia</span>
          <span className="font-mono">Prototype v2.0</span>
        </div>
      </footer>
    </div>
  );
}

function LegendRow({ color, label, sub }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
      <div>
        <span className="text-[12px] text-paper font-medium">{label}</span>
        <span className="text-[11px] text-paper/40 ml-1.5">{sub}</span>
      </div>
    </div>
  );
}

function StepCard({ color, weight, title, desc }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: `${color}1A` }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
        </span>
        <span className="text-[11px] font-mono text-slate-400">{weight} weight</span>
      </div>
      <h3 className="text-[16px] font-semibold text-ink mb-2">{title}</h3>
      <p className="text-[13px] text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}
