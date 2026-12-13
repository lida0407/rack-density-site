export type CapacityInput = {
  installedU: number;
  usedU: number;
  powerKw: number;
  itKw: number;
  coolingKw: number;
  heatKw?: number;
  thresholdPct: number;
  growth: { mode: 'linear'; uPerMonth: number; kwPerMonth: number }
    | { mode: 'compound'; annualPct: number };
  project?: { month: number; addU: number; itKw: number; heatKw: number };
};

function check(value: number, label: string, positive = false, whole = false) {
  if (!Number.isFinite(value) || value < 0 || (positive && !value) || (whole && !Number.isSafeInteger(value))) {
    throw new RangeError(`${label} needs a ${positive ? 'positive' : 'non-negative'} ${whole ? 'whole ' : ''}number.`);
  }
}

// Treat small rounding differences at exact crossings as equality.
const same = (a: number, b: number) => Math.abs(a - b) <= 16 * Number.EPSILON * Math.max(a, b);

export function capacityRunway(input: CapacityInput) {
  const { installedU, usedU, powerKw, itKw, coolingKw, heatKw = itKw, thresholdPct, growth, project } = input;
  check(installedU, 'Installed U', true, true);
  check(usedU, 'Used U', false, true);
  if (usedU > installedU) throw new RangeError('Used U cannot exceed installed U.');
  // A measured load can exceed the capacity surviving a failure.
  check(powerKw, 'Usable power', true);
  check(coolingKw, 'Surviving cooling', true);
  check(itKw, 'IT load');
  check(heatKw, 'Heat load');
  if (!(Number.isFinite(thresholdPct) && thresholdPct > 0 && thresholdPct <= 100)) {
    throw new RangeError('Enter a threshold above 0 and up to 100 %.');
  }
  if (growth.mode === 'linear') {
    check(growth.uPerMonth, 'Monthly U growth');
    check(growth.kwPerMonth, 'Monthly kW growth');
  } else if (growth.mode === 'compound') {
    check(growth.annualPct, 'Annual growth');
  } else throw new RangeError('Choose linear or compound growth.');
  if (project) {
    check(project.month, 'Project month', true, true);
    check(project.addU, 'Project U', false, true);
    check(project.itKw, 'Project IT load');
    check(project.heatKw, 'Project heat load');
  }

  const logRate = growth.mode === 'compound' ? Math.log1p(growth.annualPct / 100) / 12 : 0;
  const step = project?.month;
  const fraction = thresholdPct / 100;

  function resource(name: 'Space' | 'Power' | 'Cooling', capacity: number, now: number, addition: number) {
    const monthly = growth.mode === 'linear' ? (name === 'Space' ? growth.uPerMonth : growth.kwPerMonth) : 0;
    const advance = (base: number, months: number) =>
      logRate && base ? base * Math.exp(logRate * months) : base + monthly * months;

    // Include the step at its scheduled instant. The chart also needs the left-hand limit.
    function at(month: number, beforeStep = false) {
      check(month, 'Forecast month');
      const load = step !== undefined && addition && (month > step || (month === step && !beforeStep))
        ? advance(advance(now, step) + addition, month - step)
        : advance(now, month);
      const pct = load / capacity * 100;
      if (!Number.isFinite(load) || !Number.isFinite(pct)) throw new RangeError('Forecast too large. Check loads and growth.');
      const full = same(pct, 100);
      const tight = same(pct, thresholdPct);
      return { load, pct: full ? 100 : tight ? thresholdPct : pct,
        status: full || pct > 100 ? 'crit' : tight || pct > thresholdPct ? 'warn' : 'ok' };
    }

    function crossing(target: number) {
      function duration(base: number) {
        if (base >= target || same(base, target)) return 0;
        if (!monthly && !(base && logRate)) return null;
        const t = monthly ? (target - base) / monthly : Math.log1p((target - base) / base) / logRate;
        if (!Number.isFinite(t)) throw new RangeError('Runway too large. Check growth and loads.');
        return t;
      }
      const initial = duration(now);
      // Snap even a resource with no addition so stranded capacity on other
      // resources includes the entire project at a simultaneous crossing.
      if (step === undefined) return initial;
      if (initial !== null && same(initial, step)) return step;
      if (!addition || (initial !== null && initial < step)) return initial;
      const after = duration(advance(now, step) + addition);
      return after === null ? null : step + after;
    }

    return { name, unit: name === 'Space' ? 'U' : 'kW', capacity, at, now: at(0),
      toThreshold: crossing(capacity * fraction), toFull: crossing(capacity) };
  }

  const resources = [
    resource('Space', installedU, usedU, project?.addU ?? 0),
    resource('Power', powerKw, itKw, project?.itKw ?? 0),
    resource('Cooling', coolingKw, heatKw, project?.heatKw ?? 0),
  ];
  const times = resources.flatMap(r => r.toThreshold === null ? [] : [r.toThreshold]);
  const first = times.length ? Math.min(...times) : null;
  const rows = resources.map(r => {
    const binds = first !== null && r.toThreshold !== null && same(first, r.toThreshold);
    const load = first === null || binds ? null : r.at(first).load;
    return { ...r, binds, stranded: load === null ? null : {
      toFull: Math.max(0, r.capacity - load),
      toThreshold: Math.max(0, r.capacity * fraction - load),
    } };
  });
  return { rows, first, thresholdPct, step };
}

// Interpolate between monthly anniversaries, clamping the day in shorter months.
export function calendarMonth(today: Date, months: number) {
  check(months, 'Runway');
  function anniversary(offset: number) {
    const year = today.getFullYear(), month = today.getMonth() + offset;
    const day = Math.min(today.getDate(), new Date(year, month + 1, 0).getDate());
    return new Date(year, month, day).getTime();
  }
  const whole = Math.floor(months);
  const a = anniversary(whole), b = anniversary(whole + 1);
  const date = new Date(a + (b - a) * (months - whole));
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Beyond calendar range';
}
