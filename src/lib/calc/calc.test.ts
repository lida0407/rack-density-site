import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { rackDensity, rackFeedLoad, singlePhaseAmps, supplyKw, type DensityInput, type Supply } from './rackDensity.ts';
import { avgWatts, BTU_PER_W, HOURS_PER_MONTH, labCost, peakWatts, PRESETS } from './powerCost.ts';
import { idleSavings, paybackMonths, yearlyCost } from './idleSavings.ts';
import { tokensPerWatt } from './tokensPerWatt.ts';
import { batteryEnergyWh, minRatedW, upsRuntime } from './upsRuntime.ts';
import { fitDevice, planRack, RACKS, U_MM, uNeeded, type FitInput } from './rackFit.ts';
import { rackSlots, SLOT_CAP } from './rackSlots.ts';
import { devBox, drawRack, G, level } from './rackDiagram.ts';
import { DENSITY_DEFAULT, DENSITY_PRESETS } from './presets.ts';
import { median } from './stats.ts';

function near(actual: number, expected: number, relative = 1e-11) {
  assert.ok(Number.isFinite(actual), `Expected a finite value, got ${actual}`);
  const error = Math.abs(actual - expected);
  assert.ok(error <= Math.abs(expected) * relative, `Expected ${expected}, got ${actual}`);
}

const single: Supply = { phase: 'single', volts: 230, amps: 16, pf: 0.95 };
const three: Supply = { phase: 'three', volts: 400, amps: 32, pf: 0.95 };
const density: DensityInput = { rackU: 42, serverU: 2, wattsPerServer: 500, coolingKw: 10, supply: three };

test('nominal AC real power uses RMS volts, amps and power factor', () => {
  near(supplyKw(single), 3.496); // 230 × 16 × 0.95 = 3,496 W
  near(supplyKw({ ...single, pf: 1 }), 3.68); // 3.68 kVA at unity PF
  near(supplyKw(three), 21.0617378200); // 1.73205080757 × 400 × 32 × 0.95 ÷ 1,000
  near(supplyKw({ ...three, volts: 380, amps: 16 }), 10.0043254645);
  near(supplyKw({ phase: 'single', volts: 120, amps: 15, pf: 0.8 }), 1.44);
  near(supplyKw({ ...single, volts: 1e300, amps: 10 }), 9.5e297);
  assert.equal(singlePhaseAmps(0, 230, 0.95), 0);
  assert.equal(singlePhaseAmps(1440, 120, 0.8), 15); // 1,440 W ÷ 96 W/A
  assert.equal(singlePhaseAmps(1440, 120, 1), 12);
  assert.throws(() => singlePhaseAmps(1440, 120, 0), RangeError);
  assert.throws(() => singlePhaseAmps(-600, 120, 0.8), RangeError);
});

test('supply rejects invalid phase, physical ranges and nonfinite power', () => {
  for (const patch of [
    { phase: 'dc' }, { volts: 0 }, { volts: -1 }, { volts: NaN }, { volts: Infinity },
    { amps: 0 }, { amps: -16 }, { amps: -Infinity }, { pf: 0 }, { pf: -0.5 }, { pf: 1.01 }, { pf: NaN },
    { amps: Number.MAX_VALUE },
  ]) assert.throws(() => supplyKw({ ...single, ...patch } as Supply), RangeError, JSON.stringify(patch));
});

test('rack density picks the minimum whole count and reports each axis', () => {
  const r = rackDensity(density);
  // 42 ÷ 2 = 21, floor(21,061.74 ÷ 500) = 42, 10,000 ÷ 500 = 20.
  assert.deepEqual([r.bySpace, r.byPower, r.byCooling, r.servers], [21, 42, 20, 20]);
  assert.equal(r.drawKw, 10);
  near(r.util.space, 40 / 42);
  near(r.util.power, 10 / 21.0617378200);
  assert.equal(r.util.cooling, 1);
  assert.equal(r.minHeadroom, 0);
  assert.equal(r.bottleneck, 'cooling');
  assert.equal(r.status, 'critical');

  // 3,496 ÷ 500 admits 6; 42U and 10 kW admit more.
  const power = rackDensity({ ...density, supply: single });
  assert.equal(power.servers, 6);
  assert.equal(power.drawKw, 3);
  assert.equal(power.bottleneck, 'power');
  assert.equal(power.status, 'warn');
  near(power.minHeadroom, 496 / 3496);

  // 13U admits only six 2U devices; one U remains free.
  const space = rackDensity({ ...density, rackU: 13 });
  assert.equal(space.servers, 6);
  near(space.util.space, 12 / 13);
  assert.equal(space.bottleneck, 'space');
  assert.equal(space.status, 'ok');

  const tied = rackDensity({ ...density, rackU: 4, coolingKw: 1, supply: { ...single, volts: 100, amps: 10, pf: 1 } });
  assert.deepEqual([tied.bySpace, tied.byPower, tied.byCooling, tied.bottleneck], [2, 2, 2, 'space']);
  assert.equal(rackDensity({ ...density, coolingKw: 1, supply: { ...single, volts: 100, amps: 10, pf: 1 } }).bottleneck, 'power');
});

test('rack density handles exact decimal capacity and both status boundaries', () => {
  // 1.005 kW means 1,005 W; precisely three 335 W devices fit.
  const base = { ...density, wattsPerServer: 335, coolingKw: 1.005 };
  assert.equal(rackDensity(base).servers, 3);
  assert.equal(rackDensity({ ...base, coolingKw: 1.004999 }).servers, 2);
  assert.equal(rackDensity({ ...base, coolingKw: 1.005001 }).servers, 3);
  // An exactly represented half unit at this magnitude still rounds down.
  const huge = 2 ** 51 + 0.5;
  assert.equal(rackDensity({ ...density, wattsPerServer: 1, supply: { ...single, volts: huge, amps: 1, pf: 1 } }).byPower, 2 ** 51);
  // 120 V × 29 A × 0.9 = 3,132 W; precisely four 783 W devices fit.
  assert.equal(rackDensity({ ...density, wattsPerServer: 783, supply: { phase: 'single', volts: 120, amps: 29, pf: 0.9 } }).byPower, 4);
  const baseStatus = { ...density, rackU: 2, coolingKw: 1, supply: { ...single, volts: 100, amps: 10, pf: 1 } };
  assert.equal(rackDensity({ ...baseStatus, wattsPerServer: 140, coolingKw: 0.175 }).status, 'ok'); // 140 ÷ 175 = 80 %
  assert.equal(rackDensity({ ...baseStatus, wattsPerServer: 57, coolingKw: 0.06 }).status, 'warn'); // 57 ÷ 60 = 95 %
  for (const [watts, status, remaining] of [
    [799, 'ok', 0.201], [800, 'ok', 0.2], [801, 'warn', 0.199],
    [949, 'warn', 0.051], [950, 'warn', 0.05], [951, 'critical', 0.049], [1000, 'critical', 0],
  ] as const) {
    const r = rackDensity({ ...baseStatus, wattsPerServer: watts });
    assert.equal(r.servers, 1);
    assert.equal(r.status, status);
    near(r.minHeadroom, remaining);
  }
  for (const [patch, axis] of [[{ rackU: 1 }, 'space'], [{ coolingKw: 0 }, 'cooling'], [{ wattsPerServer: 22_000 }, 'power']] as const) {
    const r = rackDensity({ ...density, ...patch });
    assert.equal(r.servers, 0);
    assert.equal(r.status, 'critical');
    assert.equal(r.bottleneck, axis);
    assert.equal(r.drawKw, 0);
    assert.deepEqual(r.util, { space: 0, power: 0, cooling: 0 });
  }
});

test('rack density rejects invalid and unrepresentable counts', () => {
  for (const patch of [
    { rackU: 0 }, { rackU: -1 }, { rackU: 2.5 }, { rackU: Infinity }, { rackU: 1e30 },
    { serverU: 0 }, { serverU: NaN }, { serverU: 0.5 }, { wattsPerServer: 0 }, { wattsPerServer: Infinity },
    { wattsPerServer: Number.MIN_VALUE }, { coolingKw: -1 }, { coolingKw: NaN }, { coolingKw: Number.MAX_VALUE },
  ]) assert.throws(() => rackDensity({ ...density, ...patch }), RangeError, JSON.stringify(patch));
});

test('rack counts are feasible, maximal and monotonic as cooling rises', () => {
  let previous = 0;
  const supply: Supply = { phase: 'single', volts: 120, amps: 20, pf: 1 };
  for (const coolingKw of [0, 0.1, 0.37, 0.74, 1.25, 1.85, 2.2, 2.4, 5]) {
    const r = rackDensity({ rackU: 17, serverU: 3, wattsPerServer: 370, supply, coolingKw });
    const usedU = r.servers * 3;
    const usedW = r.servers * 370;
    const next = r.servers + 1;
    assert.ok(r.servers >= previous);
    assert.ok(usedU <= 17 && usedW <= 2400 && usedW <= coolingKw * 1000);
    assert.ok(next * 3 > 17 || next * 370 > 2400 || next * 370 > coolingKw * 1000);
    near(r.drawKw, usedW / 1000);
    previous = r.servers;
  }
  assert.equal(previous, 5); // floor(17 ÷ 3), with power for six
});

test('A/B feed model conserves rack watts and uses PF before the 80 % check', () => {
  const supply: Supply = { phase: 'single', volts: 230, amps: 32, pf: 0.95 };
  // 230 × 32 × .95 = 6,992 W nominal. At 25.6 A the limit is 5,593.6 W.
  const r = rackFeedLoad(7100, supply, 2);
  near(r.capacityW, 6992);
  near(r.limitW, 5593.6);
  assert.equal(r.normalW, 3550); // 12 × 450 + 2 × 600 + 2 × 250 = 7,100 W, split equally
  assert.equal(r.failoverW, 7100);
  near(r.normalUtil, 3550 / 6992);
  near(r.failoverUtil!, 7100 / 6992);
  assert.equal(r.withinLimit, false);
  assert.equal(rackFeedLoad(5593.6, supply, 2).withinLimit, true);
  assert.equal(rackFeedLoad(5593.61, supply, 2).withinLimit, false);
  const only = rackFeedLoad(4000, supply, 1);
  assert.equal(only.normalW, 4000);
  near(only.normalUtil, 4000 / 6992);
  assert.equal(only.failoverW, null);
  assert.equal(only.failoverUtil, null);
  assert.equal(only.withinLimit, true);
  for (const w of [-1, NaN, Infinity]) assert.throws(() => rackFeedLoad(w, supply, 1), RangeError);
});

test('density preset values match the four editable examples and fit at nominal supply', () => {
  // Mini: 8 × 35 W. Wall: 12 × 60 W. Half: 11 × 150 W. Full: floor(3,496 ÷ 250) = 13.
  const expected = [
    ['10', 8, 1, 35, 0.5, 8, 0.28, 'space'], ['12', 12, 1, 60, 1, 12, 0.72, 'space'],
    ['22', 22, 2, 150, 2, 11, 1.65, 'space'], ['42', 42, 2, 250, 5, 13, 3.25, 'power'],
  ] as const;
  assert.equal(DENSITY_PRESETS.length, expected.length);
  for (const [index, [id, rackU, serverU, w, cool, count, kw, axis]] of expected.entries()) {
    const p = DENSITY_PRESETS[index];
    assert.deepEqual([p.id, p.rackU, p.serverU, p.w, p.cool], [id, rackU, serverU, w, cool]);
    const r = rackDensity({ rackU: p.rackU, serverU: p.serverU, wattsPerServer: p.w, coolingKw: p.cool, supply: single });
    assert.equal(r.servers, count);
    near(r.drawKw, kw);
    assert.equal(r.bottleneck, axis);
  }
  assert.equal(DENSITY_DEFAULT.id, '42');
  const china = rackDensity({ rackU: 42, serverU: 2, wattsPerServer: 250, coolingKw: 5, supply: { ...single, volts: 220 } });
  assert.equal(china.servers, 13); // floor(220 × 16 × .95 ÷ 250)
  assert.equal(china.bottleneck, 'power');
});

const row = { name: 'Server', qty: 1, idleW: 100, loadW: 200, loadHoursPerDay: 6 };
test('average and peak use the right duty cycle, quantity and highest entered state', () => {
  assert.equal(avgWatts(row), 125); // 100 × 3/4 + 200 × 1/4
  assert.equal(avgWatts({ ...row, qty: 3 }), 375);
  assert.equal(avgWatts({ ...row, qty: 0 }), 0);
  assert.equal(avgWatts({ ...row, qty: -3 }), 0);
  assert.equal(avgWatts({ ...row, loadHoursPerDay: -2 }), 100);
  assert.equal(avgWatts({ ...row, loadHoursPerDay: 26 }), 200);
  assert.equal(avgWatts({ ...row, idleW: -100 }), 50);
  assert.equal(avgWatts({ ...row, loadW: -200 }), 75);
  near(avgWatts({ ...row, idleW: 1e305, loadW: 1e305 }), 1e305);
  assert.equal(peakWatts({ ...row, qty: 3, maxW: 250 }), 750);
  assert.equal(peakWatts({ ...row, qty: 3, maxW: 150 }), 600);
  assert.equal(peakWatts({ ...row, idleW: 240, qty: 3, maxW: 150 }), 720);
  assert.equal(peakWatts({ ...row, idleW: -80, loadW: -50, maxW: -100 }), 0);
  for (const key of ['qty', 'idleW', 'loadW', 'loadHoursPerDay']) {
    assert.throws(() => avgWatts({ ...row, [key]: NaN }), RangeError);
    assert.throws(() => avgWatts({ ...row, [key]: Infinity }), RangeError);
  }
  assert.throws(() => avgWatts({ ...row, qty: Number.MAX_VALUE }), RangeError);
  assert.throws(() => peakWatts({ ...row, maxW: Infinity }), RangeError);
});

test('steady 200 W converts to kWh and BTU/h over a standard year', () => {
  const r = labCost([{ ...row, idleW: 200, loadW: 200 }], 0.30);
  assert.equal(HOURS_PER_MONTH, 730); // 365 × 24 ÷ 12
  near(BTU_PER_W, 3.412141633, 0.00005); // 3,600 J/h ÷ 1,055.05585 J per BTU
  near((12000 / BTU_PER_W) / 1000, 3.516853, 0.00005); // NIST ton of refrigeration
  assert.equal(r.avgW, 200);
  near(r.kwhDay, 4.8); // .2 kW × 24 h
  near(r.kwhMonth, 146); // .2 × 730
  near(r.kwhYear, 1752); // .2 × 8,760
  near(r.costMonth, 43.8); // 146 × .30
  near(r.costYear, 525.6);
  near(r.btuPerHour, 682.4); // 200 × 3.412
  near(r.devices[0].share, 1);
});

test('row contributions conserve energy, cost and share under UPS overhead', () => {
  const rows = [row, { name: 'Pi', qty: 3, idleW: 4, loadW: 8, loadHoursPerDay: 0 }];
  // 125 W and 12 W, plus 10 % of each, give 137.5 W and 13.2 W.
  const r = labCost(rows.toReversed(), 0.2, 10);
  const [server, pi] = r.devices;
  assert.deepEqual(r.devices.map((d) => d.name), ['Server', 'Pi']);
  near(r.avgW, 150.7);
  near(server.avgW, 137.5);
  near(pi.avgW, 13.2);
  near(server.kwhMonth, 100.375); // .1375 × 730
  near(pi.kwhMonth, 9.636);
  near(server.costMonth, 20.075);
  near(pi.costMonth, 1.9272);
  near(server.share, 137.5 / 150.7);
  near(pi.share, 13.2 / 150.7);
  near(server.share + pi.share, 1);
  near(server.kwhMonth + pi.kwhMonth, r.kwhMonth);
  near(server.costMonth + pi.costMonth, r.costMonth);
  near(r.costMonth * 12, r.costYear);
  near(r.kwhDay * 365, r.kwhYear);
  near(labCost(rows, 0.4, 10).costMonth, 2 * r.costMonth);
  near(labCost(rows, 0.2, 20).avgW, 164.4); // 137 × 1.2
  near(labCost(rows, 0.2, -10).avgW, 137);
  assert.equal(labCost(rows, -1).costYear, 0);
  assert.equal(labCost(rows, 0).costMonth, 0);
});

test('zero or unusable energy inputs do not produce invalid displayed totals', () => {
  assert.deepEqual(labCost([], 0.3), { avgW: 0, kwhDay: 0, kwhMonth: 0, kwhYear: 0, costMonth: 0, costYear: 0, btuPerHour: 0, devices: [] });
  assert.equal(labCost([{ ...row, qty: 0 }], 0.3).devices[0].share, 0);
  near(labCost([{ ...row, idleW: 1e305, loadW: 1e305 }], 0.3).kwhYear, 8.76e305);
  assert.throws(() => labCost([row], NaN), RangeError);
  assert.throws(() => labCost([row], 0.3, Infinity), RangeError);
  assert.throws(() => labCost([{ ...row, idleW: Number.MAX_VALUE, loadW: Number.MAX_VALUE }], 0), RangeError);
  assert.throws(() => labCost([row], Number.MAX_VALUE), RangeError);
});

test('illustrative power presets agree with the guide and the default lab', () => {
  const expected = [[8,25], [12,50], [4,8], [30,45], [80,160], [110,220], [35,120], [60,400], [4,5], [20,25], [12,18], [6,12]];
  assert.deepEqual(PRESETS.map((p) => [p.idleW, p.loadW]), expected);
  assert.equal(new Set(PRESETS.map((p) => p.name)).size, 12);
  for (const [index, p] of PRESETS.entries()) {
    // At twelve busy hours, both readings contribute equally.
    assert.equal(avgWatts({ ...p, qty: 1, loadHoursPerDay: 12 }), (expected[index][0] + expected[index][1]) / 2);
  }
  // 110 + (220 − 110) ÷ 6 + 30 + 2 × 8 = 174⅓ W on first load.
  const r = labCost([
    { ...PRESETS[5], qty: 1, loadHoursPerDay: 4 },
    { ...PRESETS[3], qty: 1, loadHoursPerDay: 0 },
    { ...PRESETS[0], qty: 2, loadHoursPerDay: 0 },
  ], 0.3);
  near(r.avgW, 523 / 3);
  near(r.kwhMonth, 127.263333333333);
  near(r.costMonth, 38.179);
});

test('server calculator catalog defaults use Dell’s published switch maximum', () => {
  const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
  const catalog = read('../../data/devices/public.json');
  const select = (id: string) => catalog.devices.find((record: { id: string }) => record.id === id);
  const server = select('server/dell/poweredge-r740');
  const sw = select('switch/dell/s5248f-on');
  assert.deepEqual(server.power_w, { idle: 85, typical: 280, max: 750 }); // Catalog estimates for an R740 configuration.
  assert.ok(server.estimated.includes('power.max_w'));
  assert.equal(sw.power_w.max, 647); // Dell S5200 series spec sheet, maximum power row.
  assert.ok(sw.estimated.includes('power.typical_w'));
  assert.deepEqual(read('../../../public/devices/rack-density-devices.json'), catalog);
  const csv = readFileSync(new URL('../../../public/devices/rack-density-devices.csv', import.meta.url), 'utf8');
  assert.match(csv.split('\n').find((line) => line.startsWith('switch/dell/s5248f-on,'))!, /,190\.0,340\.0,647\.0,/);
  const rows = [
    { name: server.name, qty: 4, idleW: 85, loadW: 280, loadHoursPerDay: 12, maxW: 750 },
    { name: sw.name, qty: 1, idleW: 190, loadW: 340, loadHoursPerDay: 24, maxW: 647 },
  ];
  assert.equal(labCost(rows, 0.3).avgW, 1070); // 4 × (85 + 280) ÷ 2 + 340
  assert.equal(rows.reduce((sum, d) => sum + peakWatts(d), 0), 3647); // 4 × 750 + 647
  near(singlePhaseAmps(3647, 230, 0.95), 3647 / 218.5);
  near(3647 * BTU_PER_W, 12443.564);
});

test('idle energy and payback use the same tariff and year as lab cost', () => {
  assert.equal(yearlyCost(0, 0.3), 0);
  near(yearlyCost(1000, 0.2), 1752); // 1 kW × 8,760 h × .2
  near(yearlyCost(110, 0.3), 289.08);
  const r = idleSavings(150, 30, 0.30);
  assert.equal(r.savedW, 120);
  near(r.savedPerMonth, 26.28); // .12 × 730 × .30
  near(r.savedPerYear, 315.36);
  near(r.savedPerYear, yearlyCost(150, 0.3) - yearlyCost(30, 0.3));
  assert.deepEqual(idleSavings(30, 150, 0.30), { savedW: 0, savedPerMonth: 0, savedPerYear: 0 });
  assert.equal(idleSavings(150, -30, 0.3).savedW, 150);
  const p = { oldAvgW: 150, newAvgW: 30, pricePerKwh: 0.3, newHardwareCost: 425.6 };
  near(paybackMonths({ ...p, oldResaleValue: 110.24 })!, 12); // 315.36 ÷ 26.28
  near(paybackMonths({ ...p, pricePerKwh: 0.6, oldResaleValue: 110.24 })!, 6);
  near(paybackMonths({ ...p, newHardwareCost: 52.56 })!, 2);
  assert.equal(paybackMonths({ ...p, pricePerKwh: 0 }), null);
  assert.equal(paybackMonths({ ...p, newAvgW: 150 }), null);
  assert.equal(paybackMonths({ ...p, newAvgW: 200 }), null);
  assert.equal(paybackMonths({ ...p, oldResaleValue: 500, pricePerKwh: 0 }), 0);
  assert.equal(paybackMonths({ ...p, newHardwareCost: 0 }), 0);
  assert.throws(() => yearlyCost(Number.MAX_VALUE, 0.3), RangeError);
  assert.throws(() => idleSavings(NaN, 0, 1), RangeError);
  assert.throws(() => paybackMonths({ ...p, oldResaleValue: Infinity }), RangeError);
});

const generation = { tokPerSec: 30, wattsWall: 350, pricePerKwh: 0.3 };
test('generation efficiency compares tokens, joules, kWh and tariff in the same boundary', () => {
  const r = tokensPerWatt(generation);
  near(r.tokensPerJoule, 30 / 350);
  near(r.tokensPerKwh, 308571.4285714286); // 3,600,000 J × 30 ÷ 350
  near(r.joulesPerToken, 350 / 30);
  near(r.costPer1M, 35 / 36); // 1M tokens take 9.259259 h at 0.35 kW and .30/kWh
  assert.equal(r.daily, undefined);
  const limited = tokensPerWatt({ ...generation, tokPerSec: 29, wattsWall: 250 });
  near(limited.tokensPerKwh, 417600);
  near(limited.costPer1M, 0.7183908045977011);
  near(r.tokensPerJoule * r.joulesPerToken, 1);
  assert.equal(tokensPerWatt({ ...generation, pricePerKwh: 0 }).costPer1M, 0);
  assert.equal(tokensPerWatt({ ...generation, idleWatts: 100 }).daily, undefined);
});

test('daily token accounting includes only idle time outside generation', () => {
  const input = { ...generation, idleWatts: 90, hoursGenPerDay: 2 };
  const r = tokensPerWatt(input).daily!;
  // .350 × 2 + .090 × 22 = 2.68 kWh. 30 × 3,600 × 2 = 216,000 tokens.
  near(r.kwh, 2.68);
  assert.equal(r.tokens, 216000);
  near(r.cost, 0.804);
  near(r.tokensPerKwhAllIn!, 216000 / 2.68);
  near(r.costPer1MAllIn!, 0.804 / 0.216);
  for (const hours of [0, -1]) {
    const idle = tokensPerWatt({ ...input, hoursGenPerDay: hours }).daily!;
    near(idle.kwh, 2.16); // .09 × 24
    assert.equal(idle.tokens, 0);
    assert.equal(idle.tokensPerKwhAllIn, null);
    assert.equal(idle.costPer1MAllIn, null);
  }
  for (const hours of [24, 25]) {
    const all = tokensPerWatt({ ...input, hoursGenPerDay: hours });
    near(all.daily!.kwh, 8.4); // .35 × 24
    assert.equal(all.daily!.tokens, 2592000);
    near(all.daily!.tokensPerKwhAllIn!, all.tokensPerKwh);
    near(all.daily!.costPer1MAllIn!, all.costPer1M);
  }
  near(tokensPerWatt({ ...input, idleWatts: -1 }).daily!.kwh, 0.7);
  assert.equal(tokensPerWatt({ ...input, pricePerKwh: 0 }).daily!.costPer1MAllIn, 0);
  const idleHigh = tokensPerWatt({ ...input, idleWatts: 180 }).daily!;
  assert.ok(idleHigh.kwh > r.kwh && idleHigh.costPer1MAllIn! > r.costPer1MAllIn!);
  assert.ok(idleHigh.tokensPerKwhAllIn! < r.tokensPerKwhAllIn!);
  assert.equal(idleHigh.tokens, r.tokens);
});

test('DC PUE allocates facility energy to the same token output', () => {
  const base = { tokPerSec: 20000, wattsWall: 6000, pricePerKwh: 0.25, idleWatts: 0, hoursGenPerDay: 24 };
  const it = tokensPerWatt(base);
  const facility = tokensPerWatt({ ...base, facilityPue: 1.4 }); // 6 kW × 1.4
  near(it.tokensPerKwh, 12000000); // 20,000 × 3,600 ÷ 6
  near(it.costPer1M, 0.25 / 12);
  near(it.daily!.kwh, 144);
  near(facility.daily!.kwh, 201.6); // 8.4 × 24
  assert.equal(facility.daily!.tokens, 1728000000);
  assert.equal(facility.daily!.tokens, it.daily!.tokens);
  near(facility.tokensPerKwh, 12000000 / 1.4);
  near(facility.costPer1M, 0.25 * 1.4 / 12);
  const scheduled = tokensPerWatt({ ...generation, hoursGenPerDay: 2, idleWatts: 90, facilityPue: 1.4 });
  near(scheduled.daily!.kwh, 3.752); // 1.4 × (.350 × 2 + .090 × 22)
  assert.equal(scheduled.daily!.tokens, 216000);
});

test('tokens reject invalid denominators and nonfinite outputs', () => {
  for (const patch of [
    { tokPerSec: 0 }, { tokPerSec: -1 }, { tokPerSec: NaN }, { tokPerSec: Infinity },
    { wattsWall: 0 }, { wattsWall: -1 }, { wattsWall: Infinity }, { pricePerKwh: -0.01 }, { pricePerKwh: NaN },
    { pricePerKwh: Infinity }, { tokPerSec: Number.MAX_VALUE, wattsWall: 1 }, { wattsWall: Number.MIN_VALUE },
    { idleWatts: NaN, hoursGenPerDay: 0 }, { idleWatts: 0, hoursGenPerDay: Infinity },
    { facilityPue: 0.99 }, { facilityPue: NaN }, { facilityPue: Infinity },
    { tokPerSec: 1e306, wattsWall: 1e306, idleWatts: 0, hoursGenPerDay: 24 },
  ]) assert.throws(() => tokensPerWatt({ ...generation, ...patch }), RangeError, JSON.stringify(patch));
  near(tokensPerWatt({ ...generation, tokPerSec: 1e300, wattsWall: 1e300 }).tokensPerKwh, 3600000);
});

const ups = { loadW: 150, upsRatedW: 900, batteryWh: 216 };
test('UPS battery energy preserves fractions and accepts pack Wh directly', () => {
  assert.equal(batteryEnergyWh(12, 9, 2), 216); // 12 V × 9 Ah × 2
  assert.equal(batteryEnergyWh(24, 9), 216); // two in series, enter the whole pack once
  assert.equal(batteryEnergyWh(12, 18), 216); // two in parallel, enter the whole pack once
  near(batteryEnergyWh(12.8, 7.5), 96);
  near(batteryEnergyWh(3.7, 2.5), 9.25);
  for (const parts of [[-12, -9, 1], [0, 9, 1], [12, 0, 1], [12, 9, 0], [12, 9, 1.5], [12, 9, Infinity], [NaN, 9, 1]]) {
    assert.throws(() => batteryEnergyWh(parts[0], parts[1], parts[2]), RangeError);
  }
  const r = upsRuntime({ ...ups, batteryWh: undefined, batteryV: 12, batteryAh: 9, batteryCount: 2 });
  assert.equal(r.batteryWh, 216);
  near(r.runtimeMin, 58.752); // 216 Wh × .85 × .8 = 146.88 Wh, ÷ 150 W × 60
  near(r.loadPct, 100 / 6);
  assert.equal(r.verdict, 'ok');
  assert.deepEqual(r.notes, []);
  assert.equal(upsRuntime({ ...ups, batteryV: -12, batteryAh: -9 }).batteryWh, 216);
  assert.equal(upsRuntime({ ...ups, batteryHealth: 0 }).runtimeMin, 0);
  near(upsRuntime({ ...ups, batteryHealth: 1, inverterEff: 1 }).runtimeMin, 86.4);
  near(upsRuntime({ ...ups, loadW: 300 }).runtimeMin, 29.376);
  near(upsRuntime({ ...ups, batteryWh: 432 }).runtimeMin, 117.504);
});

test('UPS notes and verdict distinguish 50, 80 and 100 percent, and 5 and 10 minutes', () => {
  const limits = { upsRatedW: 100, batteryWh: 100, inverterEff: 1, batteryHealth: 1 };
  assert.deepEqual(upsRuntime({ ...limits, loadW: 50 }).notes, []);
  assert.match(upsRuntime({ ...limits, loadW: 50.1 }).notes[0], /half the watt rating/);
  assert.equal(upsRuntime({ ...limits, loadW: 80 }).verdict, 'ok');
  assert.equal(upsRuntime({ ...limits, loadW: 80.1 }).verdict, 'tight');
  assert.equal(upsRuntime({ ...limits, loadW: 100 }).verdict, 'tight');
  const overloaded = upsRuntime({ ...limits, loadW: 100.1, batteryWh: 1 });
  assert.equal(overloaded.verdict, 'overloaded');
  assert.equal(overloaded.notes.length, 1);
  assert.match(overloaded.notes[0], /exceeds the UPS watt rating/);
  // At 60 W, one Wh buys one minute at 100 % efficiency and health.
  for (const [wh, verdict, note] of [[4.9, 'tight', /Under 5 minutes/], [5, 'tight', /Under 10 minutes/],
    [9.9, 'tight', /Under 10 minutes/], [10, 'ok', null]] as const) {
    const r = upsRuntime({ ...limits, upsRatedW: 120, loadW: 60, batteryWh: wh });
    near(r.runtimeMin, wh);
    assert.equal(r.verdict, verdict);
    if (note) assert.match(r.notes[0], note);
    else assert.deepEqual(r.notes, []);
  }
});

test('UPS watt recommendation rounds up and rejects invalid ratings and runtime inputs', () => {
  for (const [load, target, rated] of [[150, 60, 250], [400, 50, 800], [100, 60, 167], [29, 29, 100], [50, 100, 50], [0, 60, 0]]) {
    const r = minRatedW(load, target);
    assert.equal(r, rated);
    assert.ok(load * 100 <= r * target);
    if (load > 0) assert.ok(load * 100 > (r - 1) * target);
  }
  assert.equal(minRatedW(300), 500);
  for (const [load, target] of [[-1, 60], [1, 0], [1, -60], [100, 101], [Infinity, 60], [100, NaN], [1e30, 60]]) {
    assert.throws(() => minRatedW(load, target), RangeError);
  }
  for (const patch of [
    { loadW: 0 }, { loadW: -1 }, { loadW: NaN }, { loadW: Number.MIN_VALUE }, { upsRatedW: Infinity },
    { upsRatedW: 0 }, { batteryWh: 0 }, { batteryWh: -1 }, { batteryWh: Infinity },
    { inverterEff: 1.01 }, { inverterEff: NaN }, { inverterEff: 0 },
    { batteryHealth: -0.01 }, { batteryHealth: 1.01 }, { batteryHealth: NaN },
  ]) assert.throws(() => upsRuntime({ ...ups, ...patch }), RangeError, JSON.stringify(patch));
});

const fit: FitInput = { rack: '10', rackDepthMm: 250, deviceWidthMm: 200, deviceDepthMm: 190, deviceHeightMm: 50 };
test('rack unit conversion reserves enough whole U and handles decimal boundaries', () => {
  assert.equal(U_MM, 44.45); // 1.75 inches × 25.4 mm
  for (const [height, expected] of [[0.001, 1], [37, 1], [44, 1], [44.45, 1], [44.450001, 2],
    [44.5, 2], [88.9, 2], [88.900001, 3], [133.35, 3], [311.15, 7], [444.5, 10]]) assert.equal(uNeeded(height), expected);
  for (const height of [0, -1, NaN, Infinity, Number.MAX_VALUE]) assert.throws(() => uNeeded(height), RangeError);
});

test('fit uses raw physical clearance and reports rounded millimetres', () => {
  assert.deepEqual(RACKS['10'], { panelMm: 254, holeSpacingMm: 235, openingMm: 222 });
  assert.deepEqual(RACKS['19'], { panelMm: 482.6, holeSpacingMm: 465.1, openingMm: 450 });
  // 222 − 200 = 22 mm, 250 − 190 − 50 = 10 mm, height 50 mm > 1U.
  assert.deepEqual(fitDevice(fit), { fitsWidth: true, fitsDepth: true, fits: true, u: 2, widthSpareMm: 22, depthSpareMm: 10, notes: [] });
  const wide = fitDevice({ ...fit, deviceWidthMm: 230 });
  assert.equal(wide.fitsWidth, false);
  assert.equal(wide.fits, false);
  assert.match(wide.notes[0], /8 mm/);
  const deep = fitDevice({ ...fit, rackDepthMm: 200, deviceDepthMm: 160 });
  assert.equal(deep.fitsDepth, false);
  assert.equal(deep.depthSpareMm, -10);
  const exact = fitDevice({ ...fit, rack: '19', deviceWidthMm: 450, cableClearanceMm: 60 });
  assert.equal(exact.fits, true);
  assert.equal(exact.widthSpareMm, 0);
  assert.equal(exact.depthSpareMm, 0);
  assert.equal(exact.notes.length, 1);
  const tiny = fitDevice({ ...fit, rack: '19', deviceWidthMm: 450.02, cableClearanceMm: 60.02 });
  assert.equal(tiny.fitsWidth, false);
  assert.equal(tiny.fitsDepth, false);
  assert.equal(tiny.fits, false);
  assert.equal(tiny.widthSpareMm, 0);
  assert.equal(tiny.depthSpareMm, 0);
  assert.match(tiny.notes[0], /<0\.1 mm/);
  assert.match(tiny.notes[1], /<0\.1 mm/);
  assert.equal(fitDevice({ ...fit, rackDepthMm: 0.3, deviceDepthMm: 0.1, cableClearanceMm: 0.2 }).fitsDepth, true);
  assert.equal(fitDevice({ ...fit, deviceWidthMm: 217 }).notes.length, 0); // Exactly 5 mm spare.
  assert.equal(fitDevice({ ...fit, deviceWidthMm: 217.001 }).notes.length, 1);
  assert.equal(fitDevice({ ...fit, deviceWidthMm: 222 }).fitsWidth, true);
  assert.equal(fitDevice({ ...fit, deviceWidthMm: 222.1 }).fitsWidth, false);
  assert.equal(fitDevice({ ...fit, rackDepthMm: 190, cableClearanceMm: 0 }).fitsDepth, true);
  for (const patch of [{ rack: '21' }, { rack: 'toString' }, { deviceWidthMm: 0 }, { deviceDepthMm: -1 },
    { cableClearanceMm: -1 }, { rackDepthMm: Infinity }, { deviceHeightMm: NaN }]) {
    assert.throws(() => fitDevice({ ...fit, ...patch } as FitInput), RangeError);
  }
});

test('planner conserves used, free and overflow U and sums watts independently', () => {
  const items = [{ name: 'Switch', u: 1, watts: 10 }, { name: 'Shelf', u: 2, watts: 40 }, { name: 'NAS', u: 3, watts: 35 }];
  assert.deepEqual(planRack(8, items), { usedU: 6, freeU: 2, pctUsed: 75, totalW: 85, overflowU: 0 });
  assert.deepEqual(planRack(4, items), { usedU: 6, freeU: 0, pctUsed: 150, totalW: 85, overflowU: 2 });
  assert.deepEqual(planRack(0, items), { usedU: 6, freeU: 0, pctUsed: 0, totalW: 85, overflowU: 6 });
  assert.deepEqual(planRack(7, []), { usedU: 0, freeU: 7, pctUsed: 0, totalW: 0, overflowU: 0 });
  assert.deepEqual(planRack(8, [{ name: 'A', u: 2.1, watts: -4 }, { name: 'B', u: -3 }, { name: 'C', u: 0, watts: 12 }]),
    { usedU: 3, freeU: 5, pctUsed: 38, totalW: 12, overflowU: 0 }); // 3 ÷ 8 = 37.5 %
  assert.equal(planRack(1e12, [{ name: 'A', u: 1e11 }]).freeU, 9e11);
  for (const height of [4, 5, 6, 7, 8]) {
    const r = planRack(height, items);
    assert.equal(r.usedU + r.freeU - r.overflowU, height);
    assert.equal(r.totalW, 85);
  }
  for (const rackU of [-1, 0.5, Infinity, 1e30]) assert.throws(() => planRack(rackU, items), RangeError);
  assert.throws(() => planRack(8, [{ name: 'X', u: NaN }]), RangeError);
  assert.throws(() => planRack(8, [{ name: 'X', u: 1, watts: Infinity }]), RangeError);
});

test('slot model caps the sketch, conserves hidden devices and draws no oversized blocks', () => {
  assert.equal(SLOT_CAP, 60);
  // floor(42 ÷ 2) = 21; floor(60 ÷ 7) = 8; a 61U device cannot be drawn in 60 slots.
  for (const [rack, u, count, cap, expected] of [
    [42, 2, 14, undefined, [42,2,14,0]], [42, 2, 30, undefined, [42,2,21,9]],
    [80, 1, 80, undefined, [60,1,60,20]], [80, 7, 11, undefined, [60,7,8,3]],
    [80, 61, 1, undefined, [60,61,0,1]], [6, 8, 1, undefined, [6,8,0,1]],
    [6, 2.1, 3, undefined, [6,3,2,1]], [42, 2, 20, 20.9, [20,2,10,10]],
    [42, 2, 20, 0, [1,2,0,20]], [80, 1, 80, 100, [60,1,60,20]],
    [4, 1, -1, undefined, [4,1,0,0]], [0, 1, 1, undefined, [1,1,0,1]],
    [NaN, 1, 0, undefined, [1,1,0,0]], [8, Infinity, Infinity, NaN, [8,1,0,0]],
  ] as const) {
    const r = rackSlots(rack, u, count, cap);
    assert.deepEqual([r.slots, r.perDevice, r.drawn, r.more], expected);
    assert.ok(r.drawn * r.perDevice <= r.slots);
    assert.equal(r.drawn + r.more, Number.isFinite(count) ? Math.max(0, count) : 0);
  }
});

test('diagram gauge bands and geometry agree with capacity and slot math', () => {
  for (const axis of ['power', 'cooling'] as const) {
    assert.equal(level(0, axis), 'ok');
    assert.equal(level(0.8, axis), 'ok');
    assert.equal(level(0.14 / 0.175, axis), 'ok'); // Binary division rounds above 0.8.
    assert.equal(level(0.8001, axis), 'warn');
    assert.equal(level(0.95, axis), 'warn');
    assert.equal(level(0.057 / 0.06, axis), 'warn');
    assert.equal(level(0.9501, axis), 'crit');
    assert.equal(level(1, axis), 'crit');
  }
  assert.equal(level(1, 'space'), 'data');
  // 288 px / 8 = 36 px per slot. Each device leaves a 0.75 px margin on each side.
  assert.deepEqual(devBox(0, 8, 2), { y: 294.75, h: 70.5 });
  assert.deepEqual(devBox(3, 8, 2), { y: 78.75, h: 70.5 });
  assert.deepEqual(devBox(0, 1, 1), { y: 78.75, h: 286.5 });
  near(devBox(59, 60, 1).y, 78.75);
  near(devBox(0, 60, 1).h, 3.3);
  const boxes = Array.from({ length: 10 }, (_, n) => devBox(n, 42, 4));
  for (const [index, box] of boxes.entries()) {
    assert.ok(box.y > G.top && box.y + box.h < G.top + G.h);
    if (index > 0) near(boxes[index - 1].y - box.y - box.h, 1.5);
  }
});

class DiagramNode {
  attrs = new Map<string, string>();
  classes = new Set<string>();
  children = new Map<string, DiagramNode[]>();
  parentElement = this;
  textContent = '';
  style = { transform: '', animationDuration: '' };
  classList = {
    contains: (name: string) => this.classes.has(name),
    toggle: (name: string, value: boolean) => value ? this.classes.add(name) : this.classes.delete(name),
  };
  setAttribute(name: string, value: string) { this.attrs.set(name, value); }
  getAttribute(name: string) { return this.attrs.get(name) ?? null; }
  querySelector(selector: string) { return this.querySelectorAll(selector)[0]; }
  querySelectorAll(selector: string) { return this.children.get(selector) ?? []; }
  add(selector: string, count = 1) {
    const nodes = Array.from({ length: count }, () => new DiagramNode());
    this.children.set(selector, nodes);
    return nodes[0];
  }
}

test('drawing updates counts, labels, gauges and visibility through successive inputs', (t) => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, 'matchMedia');
  const priorWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  let reduceMotion = true;
  Object.defineProperty(globalThis, 'matchMedia', { value: () => ({ matches: reduceMotion }), configurable: true });
  t.after(() => {
    if (prior) Object.defineProperty(globalThis, 'matchMedia', prior);
    else Reflect.deleteProperty(globalThis, 'matchMedia');
    if (priorWindow) Object.defineProperty(globalThis, 'window', priorWindow);
    else Reflect.deleteProperty(globalThis, 'window');
  });
  const root = new DiagramNode();
  root.setAttribute('data-t', '{invalid JSON'); // English fallback
  const svg = root.add('svg');
  for (const key of ['head', 'more', 'circ']) svg.add(`[data-d="${key}"]`);
  for (const axis of ['space', 'power', 'cooling']) {
    const gauge = svg.add(`[data-g="${axis}"]`);
    for (const sel of ['.fill', '.pct', '.v1', '.v2']) gauge.add(sel);
  }
  svg.add('.flow');
  svg.add('.heat');
  svg.add('.chev', 6);
  svg.add('.slot', 60);
  svg.add('.dev', 60);
  const devices = svg.querySelectorAll('.dev');
  devices.forEach((d) => { d.add('rect'); d.add('circle', 2); });
  const input = { rackU: 80, serverU: 1, wattsPerServer: 25, coolingKw: 5, supply: single };
  drawRack(root as unknown as Element, rackDensity(input), input, '€438');
  // 80 × 25 W = 2 kW; diagram draws 60, reports 20 more. Cooling 2 ÷ 5 = 40 %.
  assert.equal(svg.querySelector('[data-d="head"]').textContent, '80 devices · 2.00 kW · €438/month');
  assert.equal(svg.querySelector('[data-d="more"]').textContent, '+ 20');
  assert.equal(svg.querySelector('[data-d="circ"]').textContent, '230 V · 16 A');
  assert.equal(devices.filter(d => d.classList.contains('on')).length, 60);
  const cooling = svg.querySelector('[data-g="cooling"]');
  assert.equal(cooling.querySelector('.fill').style.transform, 'scaleY(0.4)');
  assert.equal(cooling.querySelector('.pct').textContent, '40 %');
  assert.equal(cooling.querySelector('.v2').textContent, 'of 5.00 kW');
  assert.equal(svg.querySelector('[data-g="space"]').attrs.get('class'), 'gauge g-data limit');
  assert.equal(svg.querySelectorAll('.chev').filter(c => !c.classList.contains('off')).length, 4);

  root.setAttribute('data-t', JSON.stringify({ one: '{n} Gerät', perMonth: '/Monat', unitU: 'HE' }));
  const next = { ...input, rackU: 2, serverU: 2, coolingKw: 0.025, supply: three };
  drawRack(root as unknown as Element, rackDensity(next), next, '€5');
  assert.equal(svg.querySelector('[data-d="head"]').textContent, '1 Gerät · 0.03 kW · €5/Monat');
  assert.equal(svg.querySelector('[data-d="more"]').textContent, '');
  assert.equal(svg.querySelector('[data-d="circ"]').textContent, '400 V · 32 A · 3φ');
  assert.equal(devices.filter(d => d.classList.contains('on')).length, 1);
  assert.equal(devices[0].attrs.get('transform'), 'translate(46 78.75)');
  assert.equal(svg.querySelectorAll('.slot').filter(s => !s.classList.contains('off')).length, 2);
  assert.equal(svg.querySelector('[data-g="space"]').querySelector('.v1').textContent, '2 HE');
  assert.equal(cooling.attrs.get('class'), 'gauge g-crit');
  assert.equal(svg.querySelector('.heat').attrs.get('class'), 'heat g-crit');
  assert.ok(svg.classList.contains('is-crit'));

  const noCooling = { ...input, coolingKw: 0 };
  drawRack(root as unknown as Element, rackDensity(noCooling), noCooling, '€0');
  assert.equal(devices.filter(d => d.classList.contains('on')).length, 0);
  assert.equal(svg.querySelector('.flow').attrs.get('class'), 'flow g-ok off');
  assert.equal(svg.querySelectorAll('.chev').filter(c => !c.classList.contains('off')).length, 0);

  // Run the animated path with controlled timers. A newer result must cancel the previous sequence.
  const pending = new Map<number, { run: () => void; delay: number }>();
  let id = 0;
  Object.defineProperty(globalThis, 'window', {
    value: { setTimeout: (run: () => void, delay: number) => { pending.set(++id, { run, delay }); return id; } },
    configurable: true,
  });
  t.mock.method(globalThis, 'clearTimeout', (timer: Parameters<typeof clearTimeout>[0]) => {
    if (typeof timer === 'number') pending.delete(timer);
  });
  reduceMotion = false;
  drawRack(root as unknown as Element, rackDensity(input), input, '€438');
  assert.equal(pending.size, 60);
  assert.equal(pending.get(1)!.delay, 0);
  assert.ok(pending.get(60)!.delay < 800);
  pending.get(1)!.run();
  pending.delete(1);
  const two = { ...input, rackU: 2 };
  drawRack(root as unknown as Element, rackDensity(two), two, '€11');
  assert.equal(pending.size, 1);
  assert.equal([...pending.values()][0].delay, 0);
  [...pending.values()][0].run();
  pending.clear();
  assert.equal(devices.filter(d => d.classList.contains('on')).length, 2);
});

test('median ignores missing and nonfinite samples and handles large signed readings', () => {
  assert.equal(median([]), null);
  assert.equal(median([null, undefined, NaN, Infinity, -Infinity]), null);
  assert.equal(median([0]), 0);
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  assert.equal(median([4, 4, 4, 1000]), 4);
  assert.equal(median([null, 10, undefined, 30, NaN]), 20);
  assert.equal(median([-10, -5, 5, 10]), 0);
  assert.equal(median([Number.MAX_VALUE, Number.MAX_VALUE]), Number.MAX_VALUE);
  assert.equal(median([-Number.MAX_VALUE, -Number.MAX_VALUE]), -Number.MAX_VALUE);
  near(median([1e308, 1.5e308])!, 1.25e308);
  assert.equal(median([Number.MIN_VALUE, Number.MIN_VALUE]), Number.MIN_VALUE);
  const original = [9, 1, 3];
  assert.equal(median(original), 3);
  assert.deepEqual(original, [9, 1, 3]);
});
