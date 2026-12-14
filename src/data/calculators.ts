export type CalculatorAudience = 'dc' | 'homelab';

export type CalculatorIcon =
  | 'power'
  | 'capacity'
  | 'pue'
  | 'tokens'
  | 'cost'
  | 'density'
  | 'server'
  | 'ups'
  | 'raid';

export interface Calculator {
  id: string;
  name: string;
  href: string;
  audience: CalculatorAudience;
  summary: string;
  icon: CalculatorIcon;
}

export const CALCULATORS: readonly Calculator[] = [
  {
    id: 'rack-power',
    name: 'Data center power',
    href: '/dc/resources/calculators/rack-power/',
    audience: 'dc',
    summary: 'Check each PDU against the 80 % rule, before and after a feed fails.',
    icon: 'power',
  },
  {
    id: 'capacity-planning',
    name: 'Capacity planning',
    href: '/dc/resources/calculators/capacity-planning/',
    audience: 'dc',
    summary: 'Months until rack space, power or cooling reaches your threshold.',
    icon: 'capacity',
  },
  {
    id: 'pue',
    name: 'PUE',
    href: '/dc/resources/calculators/pue/',
    audience: 'dc',
    summary: 'PUE, DCiE and the energy a lower PUE would save each year.',
    icon: 'pue',
  },
  {
    id: 'tokens-per-kwh',
    name: 'Tokens per kWh',
    href: '/dc/resources/calculators/tokens-per-kwh/',
    audience: 'dc',
    summary: 'Tokens per kWh and energy cost per million tokens, PUE included.',
    icon: 'tokens',
  },
  {
    id: 'dcim-cost',
    name: 'DCIM cost',
    href: '/dc/resources/guides/dcim-pricing/',
    audience: 'dc',
    summary: 'Yearly DCIM cost by room size, from published per-rack prices.',
    icon: 'cost',
  },
  {
    id: 'rack-density',
    name: 'Rack density',
    href: '/calculator/',
    audience: 'homelab',
    summary: 'How many devices fit a rack before space, power or cooling runs out.',
    icon: 'density',
  },
  {
    id: 'server-power',
    name: 'Server power',
    href: '/calculator/server-power/',
    audience: 'homelab',
    summary: 'Idle, typical and peak watts by model, amps and monthly cost.',
    icon: 'server',
  },
  {
    id: 'ups-runtime',
    name: 'UPS runtime',
    href: '/calculator/ups-runtime/',
    audience: 'homelab',
    summary: 'How long a UPS battery carries your load, and the UPS size you need.',
    icon: 'ups',
  },
  {
    id: 'raid',
    name: 'RAID',
    href: '/calculator/raid/',
    audience: 'homelab',
    summary: 'Usable TB and TiB, rebuild time, and which drive failures you survive.',
    icon: 'raid',
  },
];

export function byAudience(): Record<CalculatorAudience, Calculator[]>;
export function byAudience(audience: CalculatorAudience): Calculator[];
export function byAudience(audience?: CalculatorAudience) {
  if (audience) return CALCULATORS.filter((c) => c.audience === audience);
  return {
    dc: CALCULATORS.filter((c) => c.audience === 'dc'),
    homelab: CALCULATORS.filter((c) => c.audience === 'homelab'),
  };
}
