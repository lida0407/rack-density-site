import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pue, type PueInput } from './pue.ts';

function near(actual: number, expected: number) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= Math.abs(expected) * 1e-11,
    `Expected ${expected}, got ${actual}`);
}

const meters: PueInput = { mode: 'meters', facilityKwh: 1_500_000, itKwh: 1_000_000, days: 365, targetPue: 1.3, pricePerKwh: 0.12 };
const loads: PueInput = { mode: 'loads', itKw: 50, coolingKw: 12, losses: 10, lossUnit: 'percent', otherKw: 3, targetPue: 1.2, pricePerKwh: 0.1 };

test('annual meter example uses facility energy as the denominator for overhead share', () => {
  const r = pue(meters);
  near(r.pue, 1.5);
  near(r.dciePct, 200 / 3);
  near(r.overheadPct, 100 / 3);
  assert.equal(r.breakdown, null);
  near(r.annual.overheadKwh, 500_000);
  near(r.annual.overheadCost, 60_000);
  near(r.annual.savingsKwh, 200_000);
  near(r.annual.savingsCost, 24_000);
  assert.equal(r.annual.savingsKgCo2, null);
});

test('same-period readings scale annual energy, never PUE, and preserve a full leap year', () => {
  const r = pue({ ...meters, days: 10, facilityKwh: 150, itKwh: 100, kgCo2PerKwh: 0.4 });
  near(r.pue, 1.5);
  near(r.annual.itKwh, 3650);
  near(r.annual.overheadKwh, 1825);
  near(r.annual.savingsKwh, 730);
  near(r.annual.savingsKgCo2!, 292);
  assert.deepEqual(pue({ ...meters, days: 366 }), pue(meters));
});

test('50 kW IT plus 12 cooling, 5 losses and 3 other gives 70 kW total', () => {
  const r = pue(loads);
  assert.deepEqual(r, pue({ ...loads, losses: 5, lossUnit: 'kW' }));
  assert.ok(r.breakdown);
  near(r.breakdown.totalKw, 70);
  near(r.breakdown.coolingPct, 120 / 7);
  near(r.breakdown.lossesPct, 50 / 7);
  near(r.breakdown.otherPct, 30 / 7);
  near(r.dciePct + r.breakdown.coolingPct + r.breakdown.lossesPct + r.breakdown.otherPct, 100);
  near(r.pue, 1.4);
  near(r.annual.facilityKwh, 613_200);
  near(r.annual.overheadKwh, 175_200);
  near(r.annual.savingsKwh, 87_600);
  near(r.annual.savingsCost, 8760);
});

test('zero overhead, free electricity, explicit zero emissions and equal targets are valid', () => {
  const r = pue({ ...loads, coolingKw: 0, losses: 0, otherKw: 0, targetPue: 1 });
  assert.deepEqual([r.pue, r.dciePct, r.overheadPct, r.annual.savingsKwh], [1, 100, 0, 0]);
  const a = pue({ ...meters, targetPue: 1, pricePerKwh: 0, kgCo2PerKwh: 0 }).annual;
  assert.deepEqual([a.savingsKwh, a.savingsCost, a.savingsKgCo2, a.overheadCost], [500_000, 0, 0, 0]);
  near(pue({ ...loads, itKw: 0.1, coolingKw: 0.02, otherKw: 0, losses: 0 }).annual.savingsKwh, 0);
});

test('higher target gives a signed increase and values above the dial remain valid', () => {
  const r = pue({ ...meters, facilityKwh: 4_000_000, targetPue: 4.5, kgCo2PerKwh: 0.2 });
  near(r.pue, 4);
  near(r.annual.savingsKwh, -500_000);
  near(r.annual.savingsCost, -60_000);
  near(r.annual.savingsKgCo2!, -100_000);
});

test('rejects invalid readings, missing values, invalid periods and impossible targets', () => {
  for (const patch of [
    { facilityKwh: 999_999 }, { itKwh: 0 }, { itKwh: -5 }, { facilityKwh: NaN }, { itKwh: Infinity },
    { days: 0 }, { days: 367 }, { days: 3.5 }, { days: NaN }, { targetPue: 0.99 }, { targetPue: Infinity },
    { pricePerKwh: -1 }, { pricePerKwh: NaN }, { kgCo2PerKwh: -1 }, { kgCo2PerKwh: NaN },
    { mode: 'other' }, { pricePerKwh: Number.MAX_VALUE }, { itKwh: Number.MIN_VALUE },
  ]) assert.throws(() => pue({ ...meters, ...patch } as PueInput), RangeError);
});

test('rejects bad load values, units and overflow', () => {
  for (const patch of [
    { itKw: 0 }, { itKw: NaN }, { otherKw: -1 }, { coolingKw: -1 }, { coolingKw: Infinity },
    { losses: -1 }, { losses: NaN }, { lossUnit: 'watts' }, { itKw: Number.MAX_VALUE },
    { kgCo2PerKwh: Number.MAX_VALUE },
  ]) assert.throws(() => pue({ ...loads, ...patch } as PueInput), RangeError);
});
