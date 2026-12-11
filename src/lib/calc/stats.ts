// Small DOM-free statistics helpers (unit-tested in calc.test.ts).
/** Median of the finite numbers; null when there are none. */
export const median = (xs: (number | null | undefined)[]): number | null => {
  const v = xs.filter((x): x is number => typeof x === 'number' && Number.isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  const m = Math.floor(v.length / 2);
  if (v.length % 2) return v[m];
  const sum = v[m - 1] + v[m];
  return Number.isFinite(sum) ? sum / 2 : v[m - 1] / 2 + v[m] / 2;
};
