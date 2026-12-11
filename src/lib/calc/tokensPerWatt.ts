import { finite, nonnegative } from './numbers.ts';

export interface TpwInput {
  tokPerSec: number;        // output tokens per second while generating
  wattsWall: number;        // power at the wall while generating (W)
  pricePerKwh: number;      // electricity price per kWh (any currency)
  idleWatts?: number;       // power at the wall while idle (W) — optional, for the all-in daily view
  hoursGenPerDay?: number;  // hours per day spent generating (0–24) — optional
  facilityPue?: number;     // optional multiplier when both power readings cover IT only
}
export interface TpwResult {
  tokensPerJoule: number;
  tokensPerKwh: number;
  joulesPerToken: number;
  costPer1M: number;                 // electricity per 1M output tokens, generation only
  daily?: {
    kwh: number; tokens: number; cost: number;
    tokensPerKwhAllIn: number | null;   // null when no tokens are generated
    costPer1MAllIn: number | null;
  };
}
const J_PER_KWH = 3_600_000;

export function tokensPerWatt(i: TpwInput): TpwResult {
  if (finite(i.tokPerSec) <= 0 || finite(i.wattsWall) <= 0 || finite(i.pricePerKwh) < 0) {
    throw new RangeError('tok/s and watts must be > 0, price ≥ 0');
  }
  const pue = i.facilityPue ?? 1;
  if (finite(pue) < 1) throw new RangeError('PUE must be at least 1');
  const watts = finite(i.wattsWall * pue);
  const tokensPerJoule = i.tokPerSec / watts;          // W = J/s
  const tokensPerKwh = finite(tokensPerJoule * J_PER_KWH);
  const joulesPerToken = finite(1 / tokensPerJoule);
  const res: TpwResult = {
    tokensPerJoule, tokensPerKwh, joulesPerToken,
    costPer1M: finite(joulesPerToken * (i.pricePerKwh / (J_PER_KWH / 1_000_000))),
  };
  if (i.hoursGenPerDay !== undefined && i.idleWatts !== undefined) {
    const h = Math.min(24, nonnegative(i.hoursGenPerDay));
    const idleKwh = (nonnegative(i.idleWatts) * ((24 - h) / 1000)) * pue;
    const kwh = finite(watts * (h / 1000) + idleKwh);
    const tokens = finite(i.tokPerSec * (3600 * h));
    const cost = finite(kwh * i.pricePerKwh);
    res.daily = {
      kwh, tokens, cost,
      tokensPerKwhAllIn: tokens > 0 ? finite(tokens / kwh) : null,
      costPer1MAllIn: tokens > 0 ? (cost === 0 ? 0 : finite(cost / (tokens / 1_000_000))) : null,
    };
  }
  return res;
}
