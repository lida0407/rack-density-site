// Rack density by space, nominal real power and cooling.
import { aboveLimit, finite } from './numbers.ts';

export type Phase = 'single' | 'three';
export interface Supply { phase: Phase; volts: number; amps: number; pf: number }
export interface DensityInput { rackU: number; serverU: number; wattsPerServer: number; coolingKw: number; supply: Supply }
export type Axis = 'space' | 'power' | 'cooling';
export interface DensityResult {
  supplyKw: number;
  bySpace: number; byPower: number; byCooling: number;
  servers: number; drawKw: number;
  util: Record<Axis, number>;           // 0–1
  bottleneck: Axis;
  minHeadroom: number;                  // over power and cooling, 0–1
  status: 'ok' | 'warn' | 'critical';
}
export function headroomStatus(util: number): DensityResult['status'] {
  if (aboveLimit(util, 0.95)) return 'critical';
  return aboveLimit(util, 0.8) ? 'warn' : 'ok';
}

const supplyWatts = (s: Supply): number => {
  if ((s.phase !== 'single' && s.phase !== 'three') || finite(s.volts) <= 0 ||
      finite(s.amps) <= 0 || finite(s.pf) <= 0 || s.pf > 1) throw new RangeError('Invalid circuit');
  const watts = finite(s.volts * (s.amps * s.pf) * (s.phase === 'three' ? Math.sqrt(3) : 1));
  if (watts / 1000 === 0) throw new RangeError('Circuit power is too small to represent in kW');
  return watts;
};

export const supplyKw = (s: Supply): number => supplyWatts(s) / 1000;

export function singlePhaseAmps(watts: number, volts: number, pf: number): number {
  if (finite(watts) < 0) throw new RangeError('Invalid load');
  return finite(watts / supplyWatts({ phase: 'single', volts, amps: 1, pf }));
}

/** A planning model for one or two identical feeds, with equal sharing in normal operation. */
export function rackFeedLoad(loadW: number, supply: Supply, feeds: 1 | 2) {
  if (finite(loadW) < 0 || (feeds !== 1 && feeds !== 2)) throw new RangeError('Invalid load or feed count');
  const capacityW = supplyWatts(supply);
  const limitW = capacityW * 0.8;
  const normalW = loadW / feeds;
  return {
    capacityW, limitW, normalW, normalUtil: finite(normalW / capacityW),
    failoverW: feeds === 2 ? loadW : null,
    failoverUtil: feeds === 2 ? finite(loadW / capacityW) : null,
    withinLimit: !aboveLimit(loadW, limitW),
  };
}

function deviceCount(ratio: number): number {
  // Recover integer boundaries lost to floating point arithmetic, such as 1.005 kW in watts.
  const nearest = Math.round(ratio);
  if (!Number.isSafeInteger(nearest)) throw new RangeError('Device count is outside the safe integer range');
  const tolerance = Math.min(Number.EPSILON * ratio, 1e-9);
  return Math.abs(ratio - nearest) <= tolerance ? nearest : Math.floor(ratio);
}

export function rackDensity(i: DensityInput): DensityResult {
  if (!Number.isSafeInteger(i.rackU) || i.rackU <= 0 || !Number.isSafeInteger(i.serverU) || i.serverU <= 0 ||
      finite(i.wattsPerServer) <= 0 || finite(i.coolingKw) < 0) throw new RangeError('Invalid rack dimensions or load');
  const watts = supplyWatts(i.supply);
  const sKw = watts / 1000;
  const bySpace = Math.floor(i.rackU / i.serverU);
  const byPower = deviceCount(watts / i.wattsPerServer);
  const coolingW = finite(i.coolingKw * 1000);
  const byCooling = deviceCount(coolingW / i.wattsPerServer);
  const servers = Math.min(bySpace, byPower, byCooling);
  const drawW = finite(servers * i.wattsPerServer);
  const drawKw = drawW / 1000;
  const util = { space: (servers * i.serverU) / i.rackU, power: Math.min(1, drawW / watts),
    cooling: coolingW > 0 ? Math.min(1, drawW / coolingW) : 0 };
  const counts: [Axis, number][] = [['space', bySpace], ['power', byPower], ['cooling', byCooling]];
  const bottleneck = counts.reduce((a, b) => (b[1] < a[1] ? b : a))[0];
  const highestUtil = Math.max(util.power, util.cooling);
  const minHeadroom = 1 - highestUtil;
  const status = servers === 0 ? 'critical' : headroomStatus(highestUtil);
  return { supplyKw: sKw, bySpace, byPower, byCooling, servers, drawKw, util, bottleneck, minHeadroom, status };
}
