import { PROGRAMMES, CLUSTERS } from '../data/programmes.js';
import { TRAITLAB_DEMAND, TRAITLAB_TRAITS } from '../data/traitlab.js';
import { AIM23_DEMAND } from '../data/aim23.js';
import { COGNITIVE_DEMAND } from '../data/cognitive.js';

// Layer weights across all five passport components. Psychometric layers (TraitLab,
// AIM23, Cognitive) carry the bulk of the weight since they're the most diagnostic of
// genuine fit; Preference and CGPA act as adjusting factors on top of that signal.
export const LAYER_WEIGHTS = {
  traitlab: 0.35,
  aim23: 0.28,
  cognitive: 0.15,
  preference: 0.12,
  cgpa: 0.10,
};

export function cosineSimilarity(a, b) {
  let dot = 0, magA = 0, magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}

/**
 * Builds a one-hot-ish preference vector over the 7 programme clusters from the
 * student's selected preferred cluster(s). Supports a single primary preference with
 * partial credit for a secondary, so a student isn't penalised for ranking widely.
 */
export function buildPreferenceVector(primaryCluster, secondaryCluster) {
  return CLUSTERS.map((cluster) => {
    if (cluster === primaryCluster) return 10;
    if (cluster === secondaryCluster) return 6;
    return 2;
  });
}

function clusterOneHot(cluster) {
  return CLUSTERS.map((c) => (c === cluster ? 10 : 2));
}

/**
 * CGPA fit — rewards meeting/exceeding a programme's typical entry threshold, with a
 * smooth falloff below it rather than a hard cutoff (this is a fit signal, not an
 * eligibility gate; actual admission still depends on the university's own requirements).
 */
function cgpaFit(studentCgpa, minCgpa) {
  const diff = studentCgpa - minCgpa;
  if (diff >= 0) return Math.min(1, 0.85 + diff * 0.3); // meeting/exceeding threshold
  return Math.max(0, 0.85 + diff * 0.6); // gentle penalty below threshold
}

/**
 * Run the full matching engine for a student's Talent Passport.
 * @param {Object} passport - {
 *   traitlab: number[16], aim23: number[23], cognitive: number[2],
 *   preferenceVector: number[7], cgpa: number
 * }
 * @returns {Array} programmes ranked by composite fit score, richest first
 */
export function runMatchingEngine(passport) {
  return PROGRAMMES.map((programme) => {
    const tlSim = cosineSimilarity(passport.traitlab, TRAITLAB_DEMAND[programme.id]);
    const aimSim = cosineSimilarity(passport.aim23, AIM23_DEMAND[programme.id]);
    const cogSim = cosineSimilarity(passport.cognitive, COGNITIVE_DEMAND[programme.id]);
    const prefSim = cosineSimilarity(passport.preferenceVector, clusterOneHot(programme.cluster));
    const cgpaSim = cgpaFit(passport.cgpa, programme.minCgpa);

    const composite =
      tlSim * LAYER_WEIGHTS.traitlab +
      aimSim * LAYER_WEIGHTS.aim23 +
      cogSim * LAYER_WEIGHTS.cognitive +
      prefSim * LAYER_WEIGHTS.preference +
      cgpaSim * LAYER_WEIGHTS.cgpa;

    return {
      ...programme,
      fitScore: Math.round(composite * 1000) / 10, // one decimal, 0-100
      layers: {
        traitlab: Math.round(tlSim * 1000) / 10,
        aim23: Math.round(aimSim * 1000) / 10,
        cognitive: Math.round(cogSim * 1000) / 10,
        preference: Math.round(prefSim * 1000) / 10,
        cgpa: Math.round(cgpaSim * 1000) / 10,
      },
    };
  }).sort((a, b) => b.fitScore - a.fitScore);
}

/**
 * Identify skill gaps between the student's strongest demand-relevant traits
 * and what the top matched programme requires. Used by the report's "Skill Gaps" tab.
 */
export function computeSkillGaps(passport, topProgrammeId) {
  const demand = TRAITLAB_DEMAND[topProgrammeId];
  return TRAITLAB_TRAITS
    .map((trait, i) => {
      const current = passport.traitlab[i];
      const required = demand[i];
      const delta = Math.max(0, required - current);
      return {
        name: trait.label,
        current: Math.round(current * 10),
        required: Math.round(required * 10),
        delta: Math.round(delta * 10),
        critical: delta >= 2,
      };
    })
    .filter((g) => g.delta > 0.5)
    .sort((a, b) => b.delta - a.delta)
    .slice(0, 6);
}
