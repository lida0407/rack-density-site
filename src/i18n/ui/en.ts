// UI strings, English (the base). de.ts and zh.ts override any subset; anything missing falls back to these.
// Placeholders in {braces} are replaced by the caller. Product and brand names never go through this file.
export const en = {
  skip: 'Skip to content',
  menu: 'Menu', products: 'Products', theme: 'Theme', language: 'Language', main: 'Main', sectionMenu: '{name} menu',
  allProducts: '{brand}: all products', breadcrumb: 'Breadcrumb', by: 'by', byAfter: '',
  themeAuto: 'Auto', themeDark: 'Dark', themeBright: 'Bright', themeAutoTitle: 'Auto (follows your system)',
  themeAutoAria: 'Auto theme', themeDarkAria: 'Dark theme', themeBrightAria: 'Bright theme',
  company: 'Company', otherSites: 'Our other sites', legal: '© 2026 {company} · {b} is a brand of {company} · figures marked estimated are estimates',
  props: '3D props: NVIDIA SimReady Assets, ', // CC BY 4.0 credit (footer); the licence link text stays "CC BY 4.0"
  faq: 'Questions', fallbackNote: 'Parts of this page are not translated yet and are shown in English.', englishOnly: 'English',
  seeIt: 'See it', walkthrough: 'Request a walkthrough', seeIn3D: 'See it in 3D', seeOnRack: 'See it on your rack',
  simulated: 'simulated data', demoLab: 'Demo lab', transcript: 'What the clip shows', impressum: 'Legal notice',
  /** Nav and footer labels, keyed by the English label (also used for DC labels until DC adds its own). */
  labels: {
    Calculator: 'Calculator', Devices: 'Devices', Learn: 'Learn', Pricing: 'Pricing', Changelog: 'Changelog', 'See it': 'See it',
    'All products': 'All products', 'Rack Density Calculator': 'Rack Density Calculator', 'UPS Runtime Calculator': 'UPS Runtime Calculator', 'Server Power Calculator': 'Server Power Calculator',
    About: 'About', 'Device database': 'Device database', Overview: 'Overview', Privacy: 'Privacy', 'Legal notice': 'Legal notice',
    Product: 'Product', Integrations: 'Integrations', Partners: 'Partners', Resources: 'Resources', 'Excel template': 'Excel template',
    Guides: 'Guides', 'Security & data': 'Security & data', Contact: 'Contact', Waitlist: 'Waitlist', Comparisons: 'Comparisons', 'Famous data centers': 'Famous data centers',
    'server, storage and network hardware reference': 'server, storage and network hardware reference', 'Proxmox, storage and backup guides': 'Proxmox, storage and backup guides',
    'LTO tape prices': 'LTO tape prices', 'downtime cost calculator': 'downtime cost calculator',
  } as Record<string, string>,
  usd: '${n}',
  mail: { walkSubject: '{p} walkthrough', walkBody: 'I would like a walkthrough of {p}. My lab: (rack size, devices, what you want to see).', notifySubject: 'Tell me when {p} Try opens', notifyBody: 'One e-mail when the self-serve Try opens, please.' },
  stage: {
    view: 'View', lights: 'Lights', on: 'On', off: 'Off', fail: 'Fail UPS-A', restore: 'Restore', chooseView: 'Choose a view',
    note: 'Recorded from the app. Every control here swaps a clip.', say: '{view} view, lights {lights}', failed: ', UPS-A failed',
    lightsSay: { on: 'on', off: 'off' } as Record<string, string>,
    readout: { homelab: '1.02 kW · €165/mo · UPS 18 min', dc: 'IT 79.1 kW · PUE 1.16 · ▲ 2 alarms' } as Record<string, string>,
    views: { overview: 'Overview', power: 'Power', cables: 'Cables', tokens: 'Tokens', network: 'Network', cabling: 'Cabling', estate: 'Estate' } as Record<string, string>,
  },
  video: { play: 'Play', pause: 'Pause', playAria: 'Play the video', pauseAria: 'Pause the video' },
  price: { label: 'Electricity price', currency: 'Currency', perKwh: 'Price per kWh', hint: 'per kWh: use the price on your bill' },
  density: {
    startFrom: 'Start from', presetsNote: 'These presets use illustrative device watts and cooling budgets. Replace them with values for your rack.',
    presets: { '10': '10" mini rack (8U)', '12': '12U wall rack', '22': '22U half rack', '42': '42U full rack' } as Record<string, string>,
    rackU: 'Rack height (U)', rackUHint: '42U full · 22–24U half · 12U wall · 6–12U 10-inch',
    devU: 'Device size (U each)', devU8: '8U (GPU / blade)',
    watts: 'Power draw per device (W)', wattsHint: 'Mini PC 10–40 W · NAS 30–80 W · 1U/2U server 100–400 W · GPU box 300–1,200 W',
    cooling: 'Cooling capacity (kW)', coolingHint: 'Usable heat removal allocated to this rack. One ton of refrigeration is about 3.517 kW.',
    circuit: 'Circuit', single: 'Single-phase', three: 'Three-phase', pf: 'Power factor', unitU: 'U', uN: '{n}U',
    perRack: 'Devices per rack', draw: 'Draw', cost247: 'If it runs 24/7', status: 'Status', util: 'Space · Power · Cooling', perMonth: '/ month',
    ok: 'OK', tight: 'Tight', critical: 'Critical', space: 'Space', power: 'Power', coolingW: 'Cooling',
    msgCritical: '{word} limits the device count. Power or cooling has under 5 % headroom.',
    msgNoFit: 'No device fits. The limiting resource is {word}.',
    msgWarn: '{word} is the bottleneck, with under 20 % headroom.', msgOk: '{word} is the limit; power and cooling keep ≥ 20 % headroom.',
    foot: 'Cost uses the displayed IT load for all 730 hours. Circuit capacity uses rated current at the chosen power factor. For continuous service, check the permitted current and each phase or feed. Power and cooling each need at least 20 % headroom for OK. Below 5 % on either is critical.',
  },
  diagram: { unitU: 'U', one: '{n} device', devices: '{n} devices', perMonth: '/month', limit: 'limit', of: 'of {x}', caption: 'Schematic. Devices fill from the bottom; the glowing gauge is what runs out first.' },
};
export type UI = typeof en;
