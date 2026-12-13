import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capacityRunway, calendarMonth, type CapacityInput } from './capacityRunway.ts';

function near(actual: number | null, expected: number) {
  assert.ok(actual !== null && Math.abs(actual - expected) < 1e-10, `Expected ${expected}, got ${actual}`);
}

const example: CapacityInput = {
  installedU: 400, usedU: 260, powerKw: 120, itKw: 70, coolingKw: 110, thresholdPct: 80,
  growth: { mode: 'linear', uPerMonth: 4, kwPerMonth: 1.5 },
};
const flat = { mode: 'linear', uPerMonth: 0, kwPerMonth: 0 } as const;
const doubling = { mode: 'compound', annualPct: 100 } as const;
const project = { month: 6, addU: 168, itKw: 160, heatKw: 160 };

test('worked room hits cooling at 12 months, leaving 92 U and 32 kW of usable power', () => {
  const { rows: [space, power, cooling], first } = capacityRunway(example);
  assert.equal(first, 12);
  near(space.toThreshold, 15);
  near(power.toThreshold, 26 / 1.5);
  near(cooling.toThreshold, 12);
  near(space.toFull, 35);
  near(power.toFull, 50 / 1.5);
  near(cooling.toFull, 40 / 1.5);
  near(space.now.pct, 65);
  near(power.now.pct, 70 / 120 * 100);
  near(cooling.now.pct, 70 / 110 * 100);
  assert.equal(cooling.binds, true);
  assert.equal(cooling.at(12).status, 'warn');
  assert.equal(cooling.at(27).status, 'crit');
  assert.deepEqual(space.stranded, { toFull: 92, toThreshold: 12 });
  assert.deepEqual(power.stranded, { toFull: 32, toThreshold: 8 });
  assert.equal(cooling.stranded, null);
});

test('zero growth has no limit until a project crosses it, with simultaneous crossings retained', () => {
  for (const growth of [flat, { ...doubling, annualPct: 0 }]) {
    const plan = capacityRunway({ ...example, growth });
    assert.equal(plan.first, null);
    for (const r of plan.rows) {
      assert.deepEqual([r.toThreshold, r.toFull, r.binds, r.stranded], [null, null, false, null]);
    }
    const jump = capacityRunway({ ...example, growth, project });
    for (const r of jump.rows) assert.deepEqual([r.toThreshold, r.toFull, r.binds], [6, 6, true]);
  }
});

test('a project steps vertically, then ordinary growth resumes once', () => {
  const { rows: [space, power, cooling] } = capacityRunway({ ...example, project: { ...project, itKw: 8, heatKw: 9, addU: 4 } });
  near(power.at(6, true).load, 79);
  near(power.at(6).load, 87);
  near(power.at(8).load, 90);
  near(power.toThreshold, 12);
  near(space.toThreshold, 14);
  near(cooling.toThreshold, 6);
  near(cooling.toFull, 31 / 1.5);
  assert.deepEqual(space.stranded, { toFull: 112, toThreshold: 32 });
  assert.deepEqual(power.stranded, { toFull: 33, toThreshold: 9 });
});

test('a late project preserves earlier crossings and can bring forward full capacity', () => {
  const plan = capacityRunway({ ...example, project: { ...project, month: 18 } });
  near(plan.first, 12);
  near(plan.rows[1].toThreshold, 26 / 1.5);
  for (const r of plan.rows) near(r.toFull, 18);
  const slow = capacityRunway({ ...example, growth: { ...flat, uPerMonth: 0.5 } });
  near(slow.first, 120);
});

test('a crossing exactly at the project month counts the other additions in stranded capacity', () => {
  // (0.8 - 0.2) / 0.2 = 3. Power needs no addition to reach its threshold.
  const { first, rows } = capacityRunway({ ...example, powerKw: 1, itKw: 0.2, heatKw: 10,
    growth: { ...flat, kwPerMonth: 0.2 }, project: { month: 3, addU: 5, itKw: 0, heatKw: 20 } });
  assert.equal(first, 3);
  assert.deepEqual(rows[0].stranded, { toFull: 135, toThreshold: 55 });
  near(rows[2].stranded!.toFull, 79.4);
});

test('a step can hit the planning trigger without ever exhausting capacity', () => {
  const plan = capacityRunway({ ...example, growth: flat, project: { month: 5, addU: 0, itKw: 26, heatKw: 0 } });
  assert.equal(plan.first, 5);
  assert.equal(plan.rows[1].toFull, null);
  assert.equal(plan.rows[2].toThreshold, null);
});

test('annual growth doubles all starting loads in 12 months and compounds additions from arrival', () => {
  const plan = capacityRunway({ ...example, usedU: 80, itKw: 20, heatKw: 11, growth: doubling,
    project: { month: 12, addU: 0, itKw: 8, heatKw: 22 } });
  const [space, power, cooling] = plan.rows;
  near(space.at(12).load, 160);
  near(power.at(12).load, 48); // 20 × 2 + 8
  near(cooling.at(12).load, 44); // 11 × 2 + 22
  near(plan.first, 24);
  for (const r of plan.rows) {
    near(r.toThreshold, 24);
    assert.ok(r.binds);
    near(r.at(24).pct, 80);
    near(r.at(r.toFull!).pct, 100);
  }
});

test('compound growth from zero needs a step to start', () => {
  const { rows: [space, power, cooling] } = capacityRunway({ ...example, usedU: 0, itKw: 0, growth: doubling,
    project: { month: 60, itKw: 48, heatKw: 120, addU: 0 } });
  assert.equal(space.toThreshold, null);
  near(power.toThreshold, 72);
  near(cooling.toThreshold, 60);
  near(cooling.toFull, 60);
  assert.deepEqual(power.stranded, { toFull: 72, toThreshold: 48 });
});

test('loads at or above the limit bind immediately, including a failed-side overload', () => {
  const plan = capacityRunway({ ...example, usedU: 320, itKw: 125, heatKw: 90, growth: flat });
  assert.equal(plan.first, 0);
  assert.deepEqual(plan.rows.map(r => r.toThreshold), [0, 0, 0]);
  assert.deepEqual(plan.rows.map(r => r.toFull), [null, 0, null]);
  const full = capacityRunway({ ...example, thresholdPct: 100, usedU: 400 });
  assert.equal(full.first, 0);
  for (const r of full.rows) assert.equal(r.toFull, r.toThreshold);
  const decimal = capacityRunway({ ...example, powerKw: 0.1, itKw: 0.08 });
  assert.equal(decimal.rows[1].toThreshold, 0);
});

test('invalid inputs and overflowing forecasts fail explicitly', () => {
  for (const patch of [
    { installedU: 0 }, { usedU: 401 }, { usedU: 1.1 }, { usedU: -1 }, { thresholdPct: 0 },
    { thresholdPct: NaN }, { thresholdPct: 101 }, { powerKw: Infinity }, { coolingKw: 0 },
    { itKw: -1 }, { heatKw: NaN }, { growth: { ...flat, kwPerMonth: -1 } },
    { growth: { ...flat, uPerMonth: NaN } }, { growth: { ...doubling, annualPct: -1 } },
    { project: { ...project, month: 0 } }, { project: { ...project, month: 1.5 } },
    { project: { ...project, addU: 0.5 } }, { project: { ...project, itKw: NaN } },
    { project: { ...project, heatKw: -1 } },
  ]) assert.throws(() => capacityRunway({ ...example, ...patch }), RangeError, JSON.stringify(patch));
  const row = capacityRunway({ ...example, growth: doubling }).rows[0];
  for (const m of [-1, NaN, 1e6]) assert.throws(() => row.at(m), RangeError);
});

test('calendar uses local month anniversaries, including short months and fractional runway', () => {
  const today = new Date(2028, 0, 31);
  assert.equal(calendarMonth(today, 0), 'January 2028');
  assert.equal(calendarMonth(today, 1), 'February 2028');
  assert.equal(calendarMonth(today, 1.5), 'March 2028');
  assert.equal(calendarMonth(today, 12), 'January 2029');
});
