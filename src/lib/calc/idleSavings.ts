import { finite, nonnegative } from './numbers.ts';
import { HOURS_PER_MONTH } from './powerCost.ts';

export const yearlyCost = (watts: number, pricePerKwh: number): number =>
  finite(nonnegative(watts) * (8760 / 1000) * nonnegative(pricePerKwh));

export interface SavingsResult { savedW: number; savedPerMonth: number; savedPerYear: number }
export function idleSavings(beforeW: number, afterW: number, pricePerKwh: number): SavingsResult {
  const savedW = Math.max(0, nonnegative(beforeW) - nonnegative(afterW));
  const price = nonnegative(pricePerKwh);
  return { savedW, savedPerMonth: finite(savedW * (HOURS_PER_MONTH / 1000) * price), savedPerYear: yearlyCost(savedW, price) };
}

export interface PaybackInput { oldAvgW: number; newAvgW: number; pricePerKwh: number; newHardwareCost: number; oldResaleValue?: number }
/** Months until a lower-power replacement pays for itself in electricity. null = never (no saving). */
export function paybackMonths(i: PaybackInput): number | null {
  const net = Math.max(0, nonnegative(i.newHardwareCost) - nonnegative(i.oldResaleValue ?? 0));
  const perMonth = idleSavings(i.oldAvgW, i.newAvgW, i.pricePerKwh).savedPerMonth;
  if (net === 0) return 0;
  if (perMonth <= 0) return null;
  return finite(net / perMonth);
}
