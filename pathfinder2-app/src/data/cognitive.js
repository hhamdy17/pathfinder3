// Cognitive layer — NuVeRe (Numerical + Verbal Reasoning) and AART (Abstract/Fluid Reasoning).
// Grounded in CHC theory: Gc (crystallised/verbal), Gq (quantitative), Gf (fluid/abstract).

export const COGNITIVE_TESTS = [
  { key: 'nuvere', label: 'NuVeRe', full: 'Numerical & Verbal Reasoning', chc: 'Gc / Gq' },
  { key: 'aart', label: 'AART', full: 'Abstract & Fluid Reasoning', chc: 'Gf' },
];

// 55 programmes × [NuVeRe, AART], scale 1–10
export const COGNITIVE_DEMAND = {
  1: [7,7], 2: [8,8], 3: [7,7], 4: [7,7], 5: [8,8], 6: [7,7], 7: [6,6], 8: [9,9], 9: [9,9],
  10: [8,8], 11: [8,7], 12: [8,8], 13: [9,9], 14: [6,7], 15: [6,7], 16: [6,8], 17: [8,7],
  18: [9,8], 19: [9,8], 20: [8,7], 21: [7,7], 22: [9,9], 23: [8,8], 24: [10,9], 25: [10,9],
  26: [9,8], 27: [8,8], 28: [6,6], 29: [6,6], 30: [6,6], 31: [7,7], 32: [8,7], 33: [5,5],
  34: [7,7], 35: [6,6], 36: [6,6], 37: [5,5], 38: [5,5], 39: [4,5], 40: [4,5], 41: [5,5],
  42: [6,6], 43: [5,5], 44: [7,6], 45: [6,6], 46: [8,8], 47: [8,8], 48: [8,8], 49: [8,8],
  50: [8,7], 51: [6,7], 52: [5,6], 53: [4,6], 54: [5,5], 55: [7,8],
};
