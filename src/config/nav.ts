// Shared site navigation (marketing/SITE-NAV.md): one header and one footer for the hub, Homelab Twin and DC Sim.
// Paths are site-root paths; components run them through u().
import { PRODUCT_NAME, DC_PRODUCT_NAME, COMPANY, CONTACT_EMAIL } from './brand';
import { TEMPLATE_FILE } from './dc/product';
import { byAudience } from '../data/calculators';

// DC marketing owns the DC menu (config/dc/nav.ts). Loaded through a glob so legacy imports (MENU, CTA, FOOTER) keep working.
const dcNav = Object.values(import.meta.glob<{ DC_NAV: NavLink[]; DC_CTA: NavLink; DC_FOOTER: NavLink[] }>('./dc/nav.ts', { eager: true }))[0];
const DC_NAV: NavLink[] = dcNav?.DC_NAV ?? [
  { href: '/dc/product/', label: 'Product' },
  { href: '/dc/integrations/', label: 'Integrations' },
  { href: '/dc/partners/', label: 'Partners' },
  { href: '/dc/pricing/', label: 'Pricing' },
  { href: '/dc/resources/', label: 'Resources' },
];
const DC_CTA: NavLink = dcNav?.DC_CTA ?? { href: `/dc/${TEMPLATE_FILE}`, label: 'Excel template', download: true };
const DC_FOOTER: NavLink[] = dcNav?.DC_FOOTER ?? [{ href: '/dc/', label: 'Overview' }, ...DC_NAV];

export type Section = 'hub' | 'homelab' | 'dc';
export type NavGroupId = 'dc' | 'homelab' | 'calculators' | 'resources';
export interface NavLink { href: string; label: string; download?: boolean; exact?: boolean }
export interface NavSubGroup { label: string; items: NavLink[] }
export interface NavGroup {
  id: NavGroupId;
  label: string;
  href: string;
  items?: NavLink[];
  overview?: NavLink;
  groups?: NavSubGroup[];
}

export const NAV: NavGroup[] = [
  {
    id: 'dc',
    label: DC_PRODUCT_NAME,
    href: '/dc/',
    items: [
      { href: '/dc/', label: 'Overview', exact: true },
      { href: '/dc/product/', label: 'Product' },
      { href: '/dc/integrations/', label: 'Integrations' },
      { href: '/dc/pricing/', label: 'Pricing' },
      { href: '/dc/partners/', label: 'Partners' },
      { href: '/dc/security/', label: 'Security & data' },
      { href: '/dc/resources/changelog/', label: 'Changelog' },
    ],
  },
  {
    id: 'homelab',
    label: PRODUCT_NAME,
    href: '/homelab/',
    items: [
      { href: '/homelab/', label: 'Overview', exact: true },
      { href: '/homelab/try/', label: 'See it' },
      { href: '/homelab/pricing/', label: 'Pricing' },
      { href: '/homelab/changelog/', label: 'Changelog' },
      { href: '/homelab/waitlist/', label: 'Waitlist' },
    ],
  },
  {
    id: 'calculators',
    label: 'Calculators',
    href: '/calculators/',
    overview: { href: '/calculators/', label: 'All calculators', exact: true },
    groups: [
      {
        label: 'Data center',
        items: byAudience('dc').map((c) => ({ href: c.href, label: c.name, exact: true })),
      },
      {
        label: 'Homelab',
        items: byAudience('homelab').map((c) => ({ href: c.href, label: c.name, exact: c.href === '/calculator/' })),
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '/dc/resources/guides/',
    items: [
      { href: '/dc/resources/guides/', label: 'DC guides' },
      { href: '/homelab/learn/', label: 'Homelab Learn' },
      { href: '/devices/', label: 'Device database' },
      { href: '/dc/world/', label: 'Famous data centers' },
      { href: '/dc/compare/', label: 'Comparisons' },
      { href: '/dc/resources/excel-template/', label: 'Excel template' },
      { href: '/dc/watch/', label: 'Videos' },
    ],
  },
];

export const TRY_CTA: NavLink = { href: '/try/', label: 'Try free' };

export const FOOTER_COMPANY: NavLink[] = [
  { href: '/about', label: 'About' },
  { href: '/dc/contact/', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: COMPANY.url, label: COMPANY.name },
  { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL },
];

export const PRODUCTS = [
  // DC Sim leads everywhere (Dali 2026-12-07: DC Sim is the main offering, Homelab Twin the side one).
  { edition: 'dc', label: DC_PRODUCT_NAME, href: '/dc' },
  { edition: 'homelab', label: PRODUCT_NAME, href: '/homelab' },
] as const;

/** Section menu (legacy export kept for downstream callers). */
export const MENU: Record<Section, NavLink[]> = {
  hub: [
    { href: '/calculator', label: 'Calculator' },
    { href: '/devices', label: 'Devices' },
    { href: '/homelab/learn', label: 'Learn' },
  ],
  homelab: [
    { href: '/homelab/learn', label: 'Learn' },
    { href: '/homelab/pricing', label: 'Pricing' },
    { href: '/homelab/changelog', label: 'Changelog' },
    { href: '/calculator', label: 'Calculator' },
  ],
  dc: DC_NAV,
};

export const CTA: Record<Section, NavLink | null> = {
  hub: null,
  homelab: { href: '/homelab/try', label: 'See it' },
  dc: DC_CTA,
};

export const FOOTER = {
  hub: [
    { href: '/', label: 'All products' },
    { href: '/calculator', label: 'Rack Density Calculator' },
    { href: '/calculator/ups-runtime', label: 'UPS Runtime Calculator' },
    { href: '/calculator/server-power', label: 'Server Power Calculator' },
    { href: '/devices', label: 'Device database' },
    { href: '/homelab/learn', label: 'Learn' },
  ],
  homelab: [
    { href: '/homelab', label: 'Overview' },
    { href: '/homelab/try', label: 'See it' },
    { href: '/homelab/pricing', label: 'Pricing' },
    { href: '/homelab/learn', label: 'Learn' },
    { href: '/homelab/changelog', label: 'Changelog' },
  ],
  dc: DC_FOOTER,
  company: FOOTER_COMPANY,
};

/** "Our other sites" footer row: the owner's sister sites, plain followed links on every page. Descriptions go through label(). */
export const SISTER_SITES = [
  { href: 'https://servertoohot.com/', name: 'servertoohot.com', desc: 'server, storage and network hardware reference' },
  { href: 'https://www.mrplanb.com/', name: 'mrplanb.com', desc: 'Proxmox, storage and backup guides' },
  { href: 'https://tapebackup.org/', name: 'tapebackup.org', desc: 'LTO tape prices' },
  { href: 'https://outagecost.org/', name: 'outagecost.org', desc: 'downtime cost calculator' },
] as const;
