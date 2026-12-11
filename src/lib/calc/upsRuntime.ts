import { aboveLimit, finite } from './numbers.ts';

export interface UpsInput {
  loadW: number;              // measured load at the UPS output (W)
  upsRatedW: number;          // the UPS's watt rating (not VA)
  batteryWh?: number;         // battery energy; or give volts × amp-hours × count
  batteryV?: number; batteryAh?: number; batteryCount?: number;
  inverterEff?: number;       // default 0.85
  batteryHealth?: number;     // 0–1, default 0.8 (a battery a few years old)
}
export interface UpsResult {
  loadPct: number;            // load as % of the watt rating
  batteryWh: number;
  runtimeMin: number;         // linear estimate
  verdict: 'overloaded' | 'tight' | 'ok';
  notes: string[];
}
export function batteryEnergyWh(volts: number, ampHours: number, count = 1): number {
  if (finite(volts) <= 0 || finite(ampHours) <= 0 || !Number.isSafeInteger(count) || count <= 0) {
    throw new RangeError('Invalid battery components');
  }
  return finite(volts * ampHours * count);
}

export function upsRuntime(i: UpsInput): UpsResult {
  if (finite(i.loadW) <= 0 || finite(i.upsRatedW) <= 0) throw new RangeError('Load and rating must be positive');
  const wh = i.batteryWh ?? batteryEnergyWh(i.batteryV ?? 0, i.batteryAh ?? 0, i.batteryCount);
  if (finite(wh) <= 0) throw new RangeError('Battery energy must be positive');
  const eff = i.inverterEff ?? 0.85;
  const health = i.batteryHealth ?? 0.8;
  if (finite(eff) <= 0 || eff > 1 || finite(health) < 0 || health > 1) throw new RangeError('Invalid efficiency or battery health');
  const runtimeMin = finite((wh * eff * health / i.loadW) * 60);
  const loadRatio = i.loadW / i.upsRatedW;
  const loadPct = finite(loadRatio * 100);
  const notes: string[] = [];
  let verdict: UpsResult['verdict'] = 'ok';
  if (i.loadW > i.upsRatedW) {
    verdict = 'overloaded';
    notes.push('The load exceeds the UPS watt rating. Check the manufacturer’s overload limits.');
  } else {
    const short = aboveLimit(10, runtimeMin);
    if (aboveLimit(loadRatio, 0.8) || short) verdict = 'tight';
    if (aboveLimit(loadRatio, 0.5)) notes.push('Above half the watt rating, check the manufacturer’s runtime chart for your load.');
    if (aboveLimit(5, runtimeMin)) notes.push('Under 5 minutes. Check whether your equipment can shut down in time.');
    else if (short) notes.push('Under 10 minutes. Allow enough time for an orderly shutdown.');
  }
  return { loadPct, batteryWh: wh, runtimeMin, verdict, notes };
}

/** Smallest UPS watt rating that keeps the load at or below targetLoadPct (default 60 %). */
export function minRatedW(loadW: number, targetLoadPct = 60): number {
  if (finite(loadW) < 0 || finite(targetLoadPct) <= 0 || targetLoadPct > 100) throw new RangeError('Invalid load or target');
  const rating = Math.ceil((loadW * 100) / targetLoadPct);
  if (!Number.isSafeInteger(rating)) throw new RangeError('UPS rating is outside the safe integer range');
  return rating;
}
