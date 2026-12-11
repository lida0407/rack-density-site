import { finite, nonnegative } from './numbers.ts';

export const U_MM = 44.45;
export const RACKS = {
  '10': { panelMm: 254, holeSpacingMm: 235, openingMm: 222 },
  '19': { panelMm: 482.6, holeSpacingMm: 465.1, openingMm: 450 },
} as const;
export type RackWidth = keyof typeof RACKS;

/** Round the device height up to whole rack units. */
export function uNeeded(heightMm: number): number {
  if (finite(heightMm) <= 0) throw new RangeError('Device height must be positive');
  const lower = Math.floor(heightMm / U_MM);
  const boundary = (lower * (U_MM * 100)) / 100;
  const u = heightMm <= boundary ? lower : lower + 1;
  if (!Number.isSafeInteger(u)) throw new RangeError('Device height is outside the safe rack unit range');
  return u;
}

export interface FitInput {
  rack: RackWidth;
  rackDepthMm: number;          // usable depth, front rail to the back (or the shelf depth)
  deviceWidthMm: number;        // body width, without ears
  deviceDepthMm: number;
  deviceHeightMm: number;
  cableClearanceMm?: number;    // room for plugs and bends behind the device (default 50)
}
export interface FitResult {
  fitsWidth: boolean; fitsDepth: boolean; fits: boolean;
  u: number; widthSpareMm: number; depthSpareMm: number;
  notes: string[];
}
export function fitDevice(i: FitInput): FitResult {
  const r = RACKS[i.rack];
  const clearance = i.cableClearanceMm ?? 50;
  if (!Object.hasOwn(RACKS, i.rack) || finite(i.rackDepthMm) <= 0 || finite(i.deviceWidthMm) <= 0 || finite(i.deviceDepthMm) <= 0 ||
      finite(clearance) < 0) throw new RangeError('Invalid dimensions or clearance');
  const widthSpare = r.openingMm - i.deviceWidthMm;
  const depthSpare = finite(i.rackDepthMm - (i.deviceDepthMm + clearance));
  const widthSpareMm = Number(widthSpare.toFixed(1)) || 0;
  const depthSpareMm = Number(depthSpare.toFixed(1)) || 0;
  const fitsWidth = widthSpare >= 0;
  // Allow for binary rounding when a decimal device depth and clearance sum to the exact rack depth.
  const fitsDepth = depthSpare >= -Number.EPSILON * i.rackDepthMm;
  const notes: string[] = [];
  if (!fitsWidth) notes.push(`Too wide by ${Math.abs(widthSpareMm) || '<0.1'} mm for the ${r.openingMm} mm opening.`);
  else if (widthSpare < 5) notes.push('The nominal opening leaves under 5 mm. Measure your rack to confirm the fit.');
  if (!fitsDepth) notes.push(`Too deep by ${Math.abs(depthSpareMm) || '<0.1'} mm once ${clearance} mm is left for cables.`);
  return { fitsWidth, fitsDepth, fits: fitsWidth && fitsDepth, u: uNeeded(i.deviceHeightMm), widthSpareMm, depthSpareMm, notes };
}

export interface PlanItem { name: string; u: number; watts?: number }
export interface PlanResult { usedU: number; freeU: number; pctUsed: number; totalW: number; overflowU: number }
export function planRack(rackU: number, items: PlanItem[]): PlanResult {
  if (!Number.isSafeInteger(rackU) || rackU < 0) throw new RangeError('Rack height must be whole rack units');
  const usedU = items.reduce((s, d) => s + Math.ceil(nonnegative(d.u)), 0);
  if (!Number.isSafeInteger(usedU)) throw new RangeError('Rack layout is outside the safe rack unit range');
  const totalW = finite(items.reduce((s, d) => s + nonnegative(d.watts ?? 0), 0));
  return { usedU, freeU: Math.max(0, rackU - usedU), pctUsed: rackU > 0 ? Math.round((usedU / rackU) * 100) : 0, totalW, overflowU: Math.max(0, usedU - rackU) };
}
