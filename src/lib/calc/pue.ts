import { aboveLimit, finite } from './numbers.ts';

export type PueInput = {
  targetPue: number;
  pricePerKwh: number;
  kgCo2PerKwh?: number;
} & (
  | { mode: 'meters'; facilityKwh: number; itKwh: number; days: number }
  | { mode: 'loads'; itKw: number; coolingKw: number; losses: number; lossUnit: 'percent' | 'kW'; otherKw: number }
);

function check(value: number, label: string, positive = false) {
  if (!Number.isFinite(value) || (positive ? value <= 0 : value < 0)) {
    throw new RangeError(`Enter ${label} ${positive ? 'above zero' : 'of zero or more'}.`);
  }
}

// Keep the original units for the ratio. Two meters reveal only combined overhead.
function balance(i: PueInput) {
  if (i.mode === 'meters') {
    check(i.itKwh, 'IT energy', true);
    check(i.facilityKwh, 'facility energy', true);
    if (i.facilityKwh < i.itKwh) throw new RangeError('Facility energy must include all IT energy.');
    if (!Number.isInteger(i.days) || i.days < 1 || i.days > 366) throw new RangeError('Enter 1 to 366 whole days.');
    return {
      it: i.itKwh, total: i.facilityKwh, overhead: i.facilityKwh - i.itKwh,
      annualFactor: i.days === 366 ? 1 : 365 / i.days, breakdown: null,
    };
  }
  if (i.mode !== 'loads') throw new RangeError('Choose meters or loads.');
  check(i.itKw, 'IT load', true);
  check(i.coolingKw, 'cooling load');
  check(i.losses, 'power losses');
  check(i.otherKw, 'other load');
  if (i.lossUnit !== 'percent' && i.lossUnit !== 'kW') throw new RangeError('Choose a power loss unit.');
  // A percentage of IT load, not a conversion efficiency.
  const lossesKw = i.lossUnit === 'percent' ? i.itKw * (i.losses / 100) : i.losses;
  const overhead = i.coolingKw + lossesKw + i.otherKw;
  const total = finite(i.itKw + overhead);
  return {
    it: i.itKw, total, overhead, annualFactor: 8760,
    breakdown: { totalKw: total, coolingPct: i.coolingKw / total * 100,
      lossesPct: lossesKw / total * 100, otherPct: i.otherKw / total * 100 },
  };
}

export function pue(i: PueInput) {
  const { it, total, overhead, annualFactor, breakdown } = balance(i);
  if (!Number.isFinite(i.targetPue) || i.targetPue < 1) throw new RangeError('Enter a target PUE of at least 1.');
  check(i.pricePerKwh, 'a price');
  if (i.kgCo2PerKwh !== undefined) check(i.kgCo2PerKwh, 'an emission factor');

  const ratio = finite(total / it);
  const itKwh = finite(it * annualFactor);
  const overheadKwh = finite(overhead * annualFactor);
  // Retain the sign for a higher target. Suppress floating-point noise at equality.
  const gap = aboveLimit(ratio, i.targetPue) || aboveLimit(i.targetPue, ratio) ? ratio - i.targetPue : 0;
  const savingsKwh = finite(itKwh * gap);
  return {
    pue: ratio, dciePct: 100 / ratio, overheadPct: (overhead / total) * 100,
    breakdown, // Shares of total load, or null for meter readings.
    annual: {
      itKwh, facilityKwh: finite(total * annualFactor), overheadKwh,
      overheadCost: finite(overheadKwh * i.pricePerKwh),
      savingsKwh, savingsCost: finite(savingsKwh * i.pricePerKwh),
      savingsKgCo2: i.kgCo2PerKwh === undefined ? null : finite(savingsKwh * i.kgCo2PerKwh),
    },
  };
}
