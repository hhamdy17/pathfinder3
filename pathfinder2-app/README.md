# PathFinder

A psychometric career-matching platform for Malaysian university students. PathFinder
matches each student to the right degree programme using a three-layer "Talent Passport"
— validated personality, motivation, and cognitive assessments — instead of a single
generic interest quiz.

This is a working prototype intended for demonstration to university partners and
investors. It is not production-hardened (no backend, no auth, no persistence beyond
the browser session).

## The model

Each student's Talent Passport is matched against 55 APU programme demand vectors using
weighted cosine similarity:

```
Fit(k) = CosSim(Student_TL,  Demand_TL[k])  x 0.45   // TraitLab - 16 personality traits
       + CosSim(Student_AIM, Demand_AIM[k]) x 0.35   // AIM23 - 23 motivators
       + CosSim(Student_COG, Demand_COG[k]) x 0.20   // Cognitive - NuVeRe + AART
```

| Layer | Instrument | Dimensions | Weight | Grounding |
|---|---|---|---|---|
| Personality | TraitLab(tm) | 16 | 45% | Big Five / FFM |
| Motivation | AIM23 | 23 | 35% | SDT-aligned motivator inventory |
| Cognition | NuVeRe + AART | 2 | 20% | CHC theory (Gc, Gq, Gf) |

See `/model` in the running app for the full methodology writeup, and
`src/engine/matchingEngine.js` for the implementation.

## Stack

- Vite + React 19
- React Router for client-side routing
- Tailwind CSS for styling
- No backend - all state lives in `sessionStorage` for the duration of a session
- Optional: Anthropic API call from `ReportPage.jsx` for AI-generated summary text
  (requires the person to supply their own API key; falls back gracefully if absent)

## Project structure

```
src/
  data/             Programme metadata + demand vectors (TraitLab, AIM23, Cognitive)
  engine/           Matching engine (cosine similarity) + score normalisers
  components/       Shared UI (Btn, Tag, ScorePill, PassportStamp, NavBar, etc.)
  pages/            Route-level pages (Landing, Model, Programmes, assessments, Results, Report)
```

## Running locally

```bash
npm install
npm run dev
```

## Deploying to Vercel

This repo is zero-config for Vercel - it auto-detects the Vite build. The included
`vercel.json` adds the SPA rewrite rule so client-side routes resolve correctly on
refresh/direct link:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

To deploy:

1. Push this repo to GitHub
2. Import it in the Vercel dashboard (or `vercel` CLI)
3. No environment variables are required for the prototype to run; the AI summary
   feature will gracefully degrade to a static fallback message without an API key

## What's simulated vs. real

- **Real**: the matching engine math, the 55-programme demand vectors (O*NET-anchored),
  the assessment flows and scoring logic
- **Simulated / MVP-simplified**: the cognitive test item bank (8 + 6 simplified items -
  production would use full NuVeRe/AART item pools), demand vector calibration (expert/
  literature-derived rather than fitted to real outcome data yet)

## Validation status

Face validity confirmed via a 500-synthetic-student simulation - profiles cluster
correctly (e.g. analytical/technical profiles match Computing & Engineering programmes,
empathetic/social profiles match Psychology and people-facing Business programmes).
Criterion validity (real graduate outcomes) is pending partnership data.
