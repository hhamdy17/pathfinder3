import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';
import { Card } from '../components/ui/index.jsx';

export default function ForUniversitiesPage() {
  return (
    <div className="bg-paper min-h-screen">
      <NavBar />
      <section className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-[11px] font-mono text-brand-500 uppercase tracking-widest mb-2">For university partners</p>
        <h1 className="font-display text-[38px] text-ink mb-5 leading-tight">
          Match the right students to the right programmes — before enrolment, not after.
        </h1>
        <p className="text-[15px] text-slate-500 leading-relaxed mb-10 max-w-xl">
          PathFinder gives prospective students a validated, three-layer psychometric
          assessment and gives your admissions team a clearer signal on programme fit —
          reducing first-year attrition and mismatched intake.
        </p>

        <div className="grid md:grid-cols-3 gap-5 mb-14">
          <Stat value="55" label="Programmes mapped with O*NET-anchored demand vectors" />
          <Stat value="41" label="Passport dimensions per student across 3 instruments" />
          <Stat value="18 min" label="Average assessment completion time" />
        </div>

        <h2 className="font-display text-[24px] text-ink mb-5">What you get</h2>
        <div className="space-y-4 mb-14">
          <Benefit
            title="Pre-enrolment fit signal"
            desc="Applicants complete the Talent Passport before committing to a programme, surfacing mismatch risk early rather than after first semester."
          />
          <Benefit
            title="Cluster-level demand intelligence"
            desc="Aggregate, anonymised data on which psychometric profiles are applying to which clusters — useful for intake planning and marketing targeting."
          />
          <Benefit
            title="Counsellor-ready reports"
            desc="Each student's report can be shared directly with academic advisors, including skill gaps and a 5-year roadmap specific to their matched programme."
          />
        </div>

        <Card className="bg-ink text-paper text-center">
          <h3 className="font-display text-[22px] mb-2">Interested in a pilot?</h3>
          <p className="text-[13px] text-paper/60 mb-5 max-w-md mx-auto">
            We're looking for one Malaysian university partner to pilot PathFinder with
            an incoming cohort. Get in touch to discuss data integration and rollout.
          </p>
          <a
            href="mailto:hello@pathfinder.my"
            className="inline-block text-[13px] font-medium px-6 py-2.5 rounded-full bg-brand-500 text-white hover:bg-brand-600 transition-colors"
          >
            Get in touch
          </a>
        </Card>
      </section>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="card">
      <div className="font-display text-[30px] text-brand-700 mb-1">{value}</div>
      <p className="text-[12px] text-slate-500 leading-snug">{label}</p>
    </div>
  );
}

function Benefit({ title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 flex-shrink-0" />
      <div>
        <p className="text-[14px] font-medium text-ink mb-1">{title}</p>
        <p className="text-[13px] text-slate-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
