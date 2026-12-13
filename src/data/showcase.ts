import { DC_PRODUCT_NAME, PRODUCT_NAME } from '../config/brand';
import { DC_TRY_LIVE, TEMPLATE_FILE } from '../config/dc/product';
import { TRIAL_PAGES } from '../config/trial.mjs';
import { ui } from '../i18n';
import { dcCopy } from '../i18n/dc';
import { en as hub } from '../i18n/pages/hub';
import { tryHref } from '../lib/dc/try';
import { u as dcUrl } from '../lib/dc/url';
import { u } from '../lib/url';

interface Action {
  label: string;
  href: string;
  download?: boolean;
}

export interface Slide {
  id: string;
  product: 'dc' | 'homelab' | 'calculator';
  name: string;
  label?: string;
  headline: [string, string];
  copy: string;
  badge: [string, string];
  image: string;
  alt: string;
  primary: Action;
  secondary?: Action;
  /** Live three.js zoom (hall to exploded server) instead of the still. */
  zoom?: boolean;
}

const dc: Slide = {
  id: 'dc', product: 'dc', name: DC_PRODUCT_NAME, image: 'dc',
  headline: ['See what', 'goes dark.'],
  copy: 'Turn one Excel file into a 3D twin of your data center. Fail a UPS, a feed or a cooler.',
  badge: ['3D', 'Twin'],
  alt: 'Exploded server tray with a raised lid, copper heatsinks, memory modules and a row of cooling fans.',
  primary: { label: hub.dc.go, href: u('/dc') },
  secondary: TRIAL_PAGES ? { label: 'Try it', href: tryHref('en') } : undefined,
};

const homelab: Slide = {
  id: 'homelab', product: 'homelab', name: PRODUCT_NAME, image: 'homelab',
  headline: ['Your rack', 'in 3D.'],
  copy: 'Drop in a spreadsheet of your gear. See what each device draws and costs, and what’s plugged where.',
  badge: ['3D', 'Planner'],
  alt: 'Exploded mini rack with a patch panel, switch, two mini PCs and a UPS.',
  primary: { label: hub.homelab.go, href: u('/homelab') },
  secondary: TRIAL_PAGES ? { label: 'Try it', href: `${u('/try')}?edition=homelab` } : undefined,
};

export const products: Slide[] = [
  { ...dc, zoom: true, alt: 'Two rows of server racks in a data hall; the camera follows the aisle and one server separates into its parts.' },
  homelab,
  {
    id: 'calculator', product: 'calculator', name: 'Rack Density Calculator', label: 'Calculator', image: 'calculator',
    headline: ['How many', 'will fit?'],
    copy: 'Set the watts and the circuit. See how many devices fit before space, power or cooling runs out.',
    badge: ['Free', 'Tool'],
    alt: 'Servers sliding out of a 42U rack beside a glowing power distribution strip.',
    primary: { label: hub.teaser.open, href: u('/calculator') },
  },
];

// On the DC page the trial itself is the primary action when live.
const template = { label: dcCopy('home', 'en').t('hero.ctaTemplate'), href: dcUrl(TEMPLATE_FILE), download: true };
const dcActions = DC_TRY_LIVE && dc.secondary
  ? { primary: { ...dc.secondary, label: dcCopy('try', 'en').t('cta.try') }, secondary: template }
  : { primary: template, secondary: dc.secondary };

export const dcSlides: Slide[] = [
  { ...dc, ...dcActions },
  {
    ...dcActions, id: 'row', product: 'dc', name: 'Rack power', image: 'dc-row',
    headline: ['Power', 'and heat.'],
    copy: 'Compare power and heat across racks. Follow the cables, then open an exploded view of the installed hardware.',
    badge: ['3D', 'Racks'],
    alt: 'A row of server racks with an overhead cable tray and a pair of cooling pipes.',
  },
  {
    ...dcActions, id: 'services', product: 'dc', name: 'Services', image: 'dc-services',
    headline: ['Floor by', 'floor.'],
    copy: 'Open the building services view to see how power and cooling reach the data hall. The upper floors and routes are illustrative.',
    badge: ['3D', 'Cutaway'],
    alt: 'Building cutaway with color-coded service routes connecting the data hall, switchgear and rooftop chillers.',
  },
];

const homelabActions = {
  primary: { label: ui('en').seeIt, href: u('/homelab/try') },
  secondary: homelab.secondary,
};
export const homelabSlides: Slide[] = [
  { ...homelab, ...homelabActions },
  {
    ...homelabActions, id: 'patch', product: 'homelab', name: 'UPS runtime', image: 'homelab-patch',
    headline: ['How long', 'on UPS?'],
    copy: 'Follow the power from the wall through the UPS to each device. See how long the battery can carry the load.',
    badge: ['UPS', 'Runtime'],
    alt: 'Compact rack with orange and white patch cables above a UPS with a lit battery gauge.',
  },
  {
    ...homelabActions, id: 'tower', product: 'homelab', name: 'Heat view', image: 'homelab-tower',
    headline: ['What', 'runs hot?'],
    copy: 'Find hot spots in your rack with the heat view. Check each device’s power draw and monthly cost.',
    badge: ['3D', 'Heat'],
    alt: 'Open-sided tower with twin intake fans and arrows showing warm air rising through the top vent.',
  },
];
