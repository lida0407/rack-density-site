import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_DRIVES, parseSizes, raid, raidState, type RaidInput, type RaidLevel } from './raid.ts';

function near(actual: number, expected: number, relative = 1e-11) {
  assert.ok(Number.isFinite(actual), `Expected a finite value, got ${actual}`);
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * relative, `Expected ${expected}, got ${actual}`);
}

const example: RaidInput = { level: 'raid6', drives: 8, size: 8, unit: 'TB', spares: 0, rateMBps: 150 };

test('eight 8 TB drives in RAID 6 leave six drives for data and two for parity', () => {
  const r = raid(example);
  assert.equal(r.rawTB, 64);
  assert.equal(r.usableTB, 48);
  near(r.usableTiB, 43.6557456851);
  assert.equal(r.usableTiB.toFixed(2), '43.66');
  assert.equal(r.efficiencyPct, 75);
  assert.equal(r.guaranteed, 2);
  near(r.rebuildSeconds!, 53333.33333333); // 8,000,000 MB ÷ 150 MB/s
  for (const bay of r.bays) assert.deepEqual([bay.dataTB, bay.parityTB], [6, 2]);
  for (let a = 0; a < 8; a++) {
    for (let b = a + 1; b < 8; b++) assert.equal(raidState(r, [a, b]).status, 'Degraded');
  }
  assert.equal(raidState(r, [1, 4, 6]).availableTB, 0);
});

test('minimum active widths, usable TB and failure boundaries with 1 TB members', () => {
  const cases: [RaidLevel, number, number, number][] = [
    ['raid0', 2, 2, 0], ['raid1', 2, 1, 1], ['raid5', 3, 2, 1], ['raid6', 4, 2, 2],
    ['raid10', 4, 2, 1], ['raidz1', 3, 2, 1], ['raidz2', 4, 2, 2], ['raidz3', 5, 2, 3], ['mirror', 2, 1, 1],
  ];
  for (const [level, drives, usable, tolerance] of cases) {
    const input = { ...example, level, drives, size: 1 };
    const r = raid(input);
    assert.equal(r.usableTB, usable, level);
    assert.equal(r.guaranteed, tolerance, level);
    assert.equal(r.rebuildSeconds === null, level === 'raid0');
    const slots = Array.from({ length: tolerance }, (_, i) => i);
    assert.equal(raidState(r, slots).availableTB, usable);
    assert.equal(raidState(r, [...slots, tolerance]).status, 'Failed');
    assert.throws(() => raid({ ...input, drives: drives - 1 }), RangeError);
    assert.throws(() => raid({ ...input, spares: 1 }), RangeError);
  }
  assert.throws(() => raid({ ...example, level: 'raid0', spares: 1 }), /cannot rebuild/);
});

test('RAID 1 with four copies survives three losses and has one drive of usable space', () => {
  const r = raid({ ...example, level: 'raid1', drives: 4, unit: 'GB', size: 500, rateMBps: 125 });
  assert.deepEqual([r.rawTB, r.usableTB, r.efficiencyPct, r.rebuildSeconds], [2, 0.5, 25, 4000]);
  assert.deepEqual(r.bays.map((b) => b.mirrorTB), [0, 0.5, 0.5, 0.5]);
  assert.equal(raidState(r, [0, 1, 2]).status, 'Degraded');
  assert.equal(raidState(r, [0, 1, 2, 3]).status, 'Failed');
});

test('RAID 10 and striped mirror pools lose data only if a pair loses both copies', () => {
  for (const level of ['raid10', 'mirror'] as const) {
    const input = { ...example, level, spares: 2 };
    const r = raid(input);
    assert.deepEqual([r.guaranteed, r.maxFailures, r.usableTB], [1, 3, 24]);
    assert.deepEqual(r.bays.map((b) => b.pair), [1, 1, 2, 2, 3, 3, null, null]);
    assert.deepEqual(raidState(r, [1, 2, 5]).rebuilding, [6, 7]);
    assert.equal(raidState(r, [1, 2, 5, 6, 7]).status, 'Degraded');
    const failed = raidState(r, [5, 4]);
    assert.equal(failed.failedPair, 3);
    assert.equal(failed.status, 'Failed');
    assert.deepEqual(failed.rebuilding, []);
    assert.throws(() => raid({ ...input, spares: 1 }), /even/);
  }
});

test('mixed RAID 5 counts spares in raw capacity and only excess size as waste', () => {
  const size = parseSizes('4000, 6000, 8000, 5000');
  const input = { ...example, level: 'raid5', drives: 4, size, unit: 'GB', spares: 1, rateMBps: 200 } as const;
  const r = raid(input);
  // 23 TB = 8 data + 4 parity + 4 standby + (2 + 4 + 1) excess.
  assert.deepEqual([r.rawTB, r.usableTB, r.wastedTB, r.rebuildSeconds], [23, 8, 7, 20000]);
  near(r.efficiencyPct, 800 / 23);
  assert.equal(r.bays[3].spareTB, 4);
  assert.throws(() => raid({ ...input, size: [4000, 6000, 8000, 3000] }), /spare/);
  assert.deepEqual(parseSizes('0.5, .75, 1.25'), [0.5, 0.75, 1.25]);
});

test('pulling spares changes rebuild targets but never increases fault tolerance', () => {
  const r = raid({ ...example, spares: 2 });
  assert.equal(raidState(r, [6, 7]).status, 'Healthy');
  assert.deepEqual(raidState(r, [0, 6]).rebuilding, [7]);
  assert.deepEqual(raidState(r, [0, 5]).rebuilding, [6, 7]);
  assert.equal(raidState(r, [0, 5, 6, 7]).availableTB, 32);
  assert.equal(raidState(r, [0, 5, 2]).status, 'Failed');
  assert.equal(raidState(r, []).status, 'Healthy');
  for (const bad of [[0, 0], [-1], [1.1], [8], [NaN]]) assert.throws(() => raidState(r, bad), RangeError);
});

test('bay shares add up across all layouts, including decimal sizes and larger spares', () => {
  for (const level of ['raid0', 'raid1', 'raid5', 'raid6', 'raid10', 'raidz1', 'raidz2', 'raidz3', 'mirror'] as const) {
    const size = [1.2, 1.5, 2, 3, 4, 5];
    if (level !== 'raid0') size.push(8);
    const r = raid({ ...example, level, drives: size.length, size, spares: size.length - 6 });
    for (const b of r.bays) near(b.dataTB + b.mirrorTB + b.parityTB + b.spareTB + b.wastedTB, b.tb);
    near(r.bays.reduce((sum, b) => sum + b.dataTB, 0), r.usableTB);
  }
});

test('rejects invalid counts, units, sizes, overflow, rates and malformed lists', () => {
  assert.equal(raid({ ...example, drives: MAX_DRIVES }).bays.length, MAX_DRIVES);
  for (const patch of [
    { level: 'unknown' }, { level: 'constructor' }, { unit: 'TiB' }, { drives: 0 }, { drives: 4.5 },
    { drives: NaN }, { drives: MAX_DRIVES + 1 }, { spares: -1 }, { spares: 8 }, { spares: NaN }, { spares: 0.5 },
    { size: 0 }, { size: NaN }, { size: Infinity }, { size: -2 }, { size: Number.MAX_VALUE }, { size: [1, 2] },
    { size: [1, 2, 3, 4, -1, 6, 7, 8] }, { size: [1, 2, 3, 4, 5, 6, 7, NaN] },
    { rateMBps: 0 }, { rateMBps: -5 }, { rateMBps: Infinity }, { rateMBps: NaN }, { rateMBps: Number.MIN_VALUE },
  ]) assert.throws(() => raid({ ...example, ...patch } as RaidInput), RangeError, JSON.stringify(patch));
  for (const list of ['', '1,', '1,,2', '3 TB', '0x10', '2 3', 'NaN']) assert.throws(() => parseSizes(list), RangeError);
});
