/** Reject nonfinite inputs and results that exceed the numeric range. */
export function finite(value: number): number {
  if (!Number.isFinite(value)) throw new RangeError('Calculator values must be finite');
  return value;
}

export const nonnegative = (value: number): number => Math.max(0, finite(value));

/** Ignore roundoff from unit conversion when comparing a result with an exact limit. */
export const aboveLimit = (value: number, limit: number): boolean =>
  value - limit > 2 * Number.EPSILON * Math.abs(limit);
