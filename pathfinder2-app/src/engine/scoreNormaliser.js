// Converts raw assessment responses into the 0-10 scale used by the matching engine.

/**
 * TraitLab uses a 6-point Likert scale (Strongly Disagree=1 .. Strongly Agree=6).
 * Negative items are reverse-scored before averaging.
 * Raw average (1-6) is rescaled to 0-10 for the matching engine.
 */
export function scoreTraitLabResponses(responses, items) {
  // responses: { [itemId]: 1-6 }, items: [{ id, traitIndex, reverse }]
  const traitSums = Array(16).fill(0);
  const traitCounts = Array(16).fill(0);

  items.forEach((item) => {
    const raw = responses[item.id];
    if (raw == null) return;
    const scored = item.reverse ? 7 - raw : raw;
    traitSums[item.traitIndex] += scored;
    traitCounts[item.traitIndex] += 1;
  });

  return traitSums.map((sum, i) => {
    const avg = traitCounts[i] ? sum / traitCounts[i] : 3.5;
    return Math.round(((avg - 1) / 5) * 10 * 10) / 10; // 1-6 -> 0-10
  });
}

/**
 * AIM23 uses a 3-option format: Energises (8) / Neutral (5) / Drains (2).
 */
export function scoreAIM23Responses(responses, motivatorOrder) {
  const map = { energises: 8, neutral: 5, drains: 2 };
  return motivatorOrder.map((key) => {
    const val = responses[key];
    return map[val] ?? 5;
  });
}

/**
 * Cognitive tasks are scored as percent-correct, rescaled to 0-10.
 */
export function scoreCognitive(nuvereCorrect, nuvereTotal, aartCorrect, aartTotal) {
  const nuvere = nuvereTotal ? Math.round((nuvereCorrect / nuvereTotal) * 100) / 10 : 5;
  const aart = aartTotal ? Math.round((aartCorrect / aartTotal) * 100) / 10 : 5;
  return [Math.min(10, nuvere), Math.min(10, aart)];
}
