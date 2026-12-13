// One array or RAIDZ group. Mirror pairs occupy consecutive slots. Spares come last.
export const RAID_LEVELS = {
  raid0: { label: 'RAID 0', min: 2, parity: 0 },
  raid1: { label: 'RAID 1 (n-way mirror)', min: 2, parity: 0 },
  raid5: { label: 'RAID 5', min: 3, parity: 1 },
  raid6: { label: 'RAID 6', min: 4, parity: 2 },
  raid10: { label: 'RAID 10', min: 4, parity: 0 },
  raidz1: { label: 'ZFS RAIDZ1', min: 3, parity: 1 },
  raidz2: { label: 'ZFS RAIDZ2', min: 4, parity: 2 },
  raidz3: { label: 'ZFS RAIDZ3', min: 5, parity: 3 },
  mirror: { label: 'ZFS 2-way mirror pool', min: 2, parity: 0 },
} as const;
export type RaidLevel = keyof typeof RAID_LEVELS;
export const MAX_DRIVES = 128; // Limit the number of interactive sleds on the page.

export interface RaidInput {
  level: RaidLevel;
  drives: number; // includes hot spares
  spares: number;
  unit: 'GB' | 'TB';
  size: number | readonly number[];
  rateMBps: number; // decimal MB/s
}

export function parseSizes(list: string): number[] {
  return list.split(',').map((part) => {
    const s = part.trim();
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(s)) throw new RangeError('Separate drive sizes with commas. Use a point for decimals.');
    return Number(s);
  });
}

export function raid({ level, drives, spares, unit, size, rateMBps }: RaidInput) {
  if (!Object.hasOwn(RAID_LEVELS, level)) throw new RangeError('Choose a RAID level.');
  if (unit !== 'GB' && unit !== 'TB') throw new RangeError('Choose GB or TB.');
  if (!Number.isInteger(drives) || drives < 2 || drives > MAX_DRIVES) {
    throw new RangeError(`Enter a whole number of drives from 2 to ${MAX_DRIVES}.`);
  }
  if (!Number.isInteger(spares) || spares < 0 || spares >= drives) {
    throw new RangeError('Enter a whole number of hot spares below the drive count.');
  }
  if (level === 'raid0' && spares) throw new RangeError('Set hot spares to 0. RAID 0 cannot rebuild.');
  const active = drives - spares;
  const { min, parity, label } = RAID_LEVELS[level];
  const paired = level === 'raid10' || level === 'mirror';
  if (active < min || (paired && active % 2 !== 0)) {
    throw new RangeError(`${label} needs ${paired ? 'an even count of ' : ''}at least ${min} drives after spares.`);
  }
  if (!Number.isFinite(rateMBps) || rateMBps <= 0) throw new RangeError('Enter a rebuild rate above 0 MB/s.');
  if (typeof size !== 'number' && (!Array.isArray(size) || size.length !== drives)) {
    throw new RangeError(`Enter ${drives} sizes, including any spares at the end.`);
  }
  const sizes = Array.from({ length: drives }, (_, i) => {
    const value = typeof size === 'number' ? size : size[i];
    const tb = unit === 'GB' ? value / 1000 : value;
    if (!Number.isFinite(value) || tb <= 0) throw new RangeError('Each drive size must be above 0.');
    return tb;
  });
  const memberTB = Math.min(...sizes.slice(0, active));
  if (sizes.slice(active).some((tb) => tb < memberTB)) {
    throw new RangeError('Each spare must fit the smallest active drive. List spares last.');
  }

  const dataDrives = paired ? active / 2 : level === 'raid1' ? 1 : active - parity;
  const guaranteed = paired ? 1 : active - dataDrives;
  const usableTB = memberTB * dataDrives;
  const usableTiB = usableTB * (1e12 / 2 ** 40);
  const rawTB = sizes.reduce((sum, tb) => sum + tb, 0);
  const efficiencyPct = Math.min(100, usableTB / rawTB * 100);
  const seconds = memberTB * 1e6 / rateMBps;
  if (![rawTB, usableTiB, efficiencyPct, seconds].every((v) => Number.isFinite(v) && v > 0)) {
    throw new RangeError('Drive size or rate is outside the supported numeric range.');
  }

  // Shares represent capacity, not literal stripe locations. One copy accounts for the data.
  const bays = sizes.map((tb, index) => {
    const spare = index >= active;
    const pair = paired && !spare ? Math.floor(index / 2) + 1 : null;
    const copy = !spare && (paired ? index % 2 === 1 : level === 'raid1' && index > 0);
    const parityTB = spare ? 0 : memberTB * (parity / active);
    return {
      tb, pair, wastedTB: tb - memberTB, spareTB: spare ? memberTB : 0,
      parityTB, mirrorTB: copy ? memberTB : 0, dataTB: spare || copy ? 0 : memberTB - parityTB,
    };
  });
  const wastedTB = bays.reduce((sum, bay) => sum + bay.wastedTB, 0);
  return {
    active, bays, paired, guaranteed, maxFailures: paired ? active / 2 : guaranteed,
    rawTB, usableTB, usableTiB, efficiencyPct, wastedTB, memberTB,
    rebuildSeconds: level === 'raid0' ? null : seconds,
  };
}

export type RaidLayout = ReturnType<typeof raid>;

// Zero-based slots, before any rebuild completes. Losing an idle spare cannot take down the array.
export function raidState(layout: RaidLayout, pulled: readonly number[]) {
  const { bays, active, paired, guaranteed } = layout;
  const missing = new Set(pulled);
  if (missing.size !== pulled.length || pulled.some((i) => !Number.isInteger(i) || i < 0 || i >= bays.length)) {
    throw new RangeError('Pull each drive only once and use a valid slot.');
  }
  const lost = pulled.filter((i) => i < active);
  const brokenPair = paired ? lost.find((i) => missing.has(i ^ 1)) : undefined;
  const failed = paired ? brokenPair !== undefined : lost.length > guaranteed;
  const status = failed ? 'Failed' : lost.length ? 'Degraded' : 'Healthy';
  const rebuilding: number[] = [];
  if (!failed) {
    for (let i = active; i < bays.length && rebuilding.length < lost.length; i++) {
      if (!missing.has(i)) rebuilding.push(i);
    }
  }
  return {
    status, rebuilding, lost: lost.length, failedPair: brokenPair === undefined ? null : bays[brokenPair].pair,
    availableTB: failed ? 0 : layout.usableTB,
  };
}
