// Which pages search engines may index, and which go into sitemap.xml (~/Sensaka/marketing/SEO-ROOT-CAUSE.md, step 1).
// 2026-11-16: Google crawls rack-density.com with 200s but indexes nothing. To an unknown site, three of four sitemap URLs
// looked like template pages (device specs, famous data centers, translated copies). Until the core pages are indexed, those
// sections are `noindex, follow`: they stay live, linked and crawlable, and come back in batches.
//
// Each flag: false = the whole section is held · true = the whole section is open · an array opens one batch:
//   INDEX_DEVICES / INDEX_WORLD: path prefixes, e.g. ['/devices/ups/', '/dc/world/de/']
//   INDEX_LOCALES: locale codes, e.g. ['de']
// An open page is indexable and listed in sitemap.xml (unless SITEMAP_SKIP); a held one is neither. Section index pages
// (/devices/, /dc/world/) are always open. Used by both layouts, src/i18n (hreflang), scripts/sitemap-single.mjs and
// scripts/check-dist.mjs.
// Reopened 2026-12-01 (Dali, SEO/GEO job tp9rokfabf334t8j3yvp): models with hand-written, vendor-checked notes (src/content/devices/).
export const INDEX_DEVICES = ['/devices/sbc/radxa/rock-5b/', '/devices/server/dell/poweredge-r730/', '/devices/server/dell/poweredge-r730xd/', '/devices/server/dell/poweredge-r740/',
  '/devices/mini-pc/dell/optiplex-7060-micro/',
  // Batch 2 (2026-12-01, Dali): the next 20 models by Google impressions, each with vendor-checked notes.
  '/devices/drive/samsung/pm9a3-384tb-u2/',
  '/devices/fire-detection/xtralis/vesda-vlf/',
  '/devices/fire-suppression/fike/ecaro-25/',
  '/devices/mini-pc/dell/optiplex-7010-micro/',
  '/devices/mini-pc/hp/elitedesk-800-g9-mini/',
  '/devices/mini-pc/lenovo/thinkcentre-m720q-tiny/',
  '/devices/mini-pc/lenovo/thinkcentre-m75q-tiny/',
  '/devices/mini-pc/lenovo/thinkcentre-m90q-tiny/',
  '/devices/mini-pc/lenovo/thinkcentre-m920q-tiny/',
  '/devices/server/cisco/ucs-c240-m7/',
  '/devices/server/dell/poweredge-r630/',
  '/devices/server/huawei/atlas-800t-a2/',
  '/devices/server/lenovo/thinksystem-sr650-v3/',
  '/devices/server/nvidia/dgx-h100/',
  '/devices/server/nvidia/dgx-h200/',
  '/devices/storage/dell/powerstore-500t/',
  '/devices/switch/cisco/nexus-9364d-gx2a/',
  '/devices/switch/dell/s5248f-on/',
  '/devices/ups/apc/back-ups-pro-1500/',
  '/devices/ups/cyberpower/cp1500pfclcd/',
  // SEO/GEO job sd791e973a6ba8ce95ec (2026-12-01, Dali): Uniflair note checked against Schneider brochures and catalogues.
  '/devices/crah/schneider/uniflair-mbc/',
]; // the rest of /devices/<category>/ (27) and /devices/<category>/<brand>/<device>/ (246) stays held
// Batch 1 (2026-12-06, Dali "build the fixes", rack-density SEO/GEO plan): the world pages with the most Google impressions
// (17 Oct – 23 Nov 2026 weekly exports, ≥ 25 each). The rest stays held.
export const INDEX_WORLD = ['/dc/world/be/google-st-ghislain/', '/dc/world/id/nongsa-digital-park-batam/', '/dc/world/us/meta-prineville/',
  '/dc/world/it/cineca-leonardo-bologna/', '/dc/world/us/westin-building-seattle/', '/dc/world/ch/cscs-alps-lugano/',
  '/dc/world/de/equinix-fr5-frankfurt/', '/dc/world/fr/interxion-mrs3-marseille/', '/dc/world/us/60-hudson-street-nyc/'];
// Single pages reopened without opening everything below them (exact paths). 2026-12-06: the category pages with Google
// impressions or a sizing note (switch 162, rack-pdu 62, cdu 34, ups, rack-system); their device pages stay as INDEX_DEVICES says.
export const INDEX_PAGES = ['/devices/switch/', '/devices/rack-pdu/', '/devices/cdu/', '/devices/ups/', '/devices/rack-system/'];
export const INDEX_LOCALES = false; // every /de/ and /zh/ page; while held there is no hreflang to them either

// The tag a held page gets: 'robots' holds it for every search engine, 'googlebot' for Google only. 'googlebot' (planner
// 2026-11-16): Bing keeps indexing these pages, and Bing feeds ChatGPT search; only Google gets the small site.
export const HOLD_META = 'googlebot';

// Indexable, but not in sitemap.xml: utility pages with nothing to rank for. English paths, exact; a trailing * = the prefix.
export const SITEMAP_SKIP = [
  '/privacy/', '/dc/legal/*', '/dc/contact/', '/homelab/waitlist/', '/homelab/changelog/', '/dc/resources/changelog/',
  '/dc/resources/calculators/',
];

const LOCALE_PREFIX = /^\/(de|zh)(?=\/|$)/;
const open = (flag, key) => flag === true || (Array.isArray(flag) && flag.some((p) => key.startsWith(p)));
const norm = (p) => { const s = `/${p}`.replace(/\/{2,}/g, '/').replace(/[?#].*$/, ''); return /\.[a-z0-9]+$/i.test(s) || s.endsWith('/') ? s : `${s}/`; };

/** Is search indexing open for this locale (hreflang, robots)? English always is. */
export const localeIndexed = (locale) => locale === 'en' || open(INDEX_LOCALES, locale);

/** Site path with its locale prefix ('/de/dc/world/' or '/devices/ups/apc/smt1500/') → true when the page is held. */
export function held(sitePath) {
  const p = norm(sitePath);
  const m = p.match(LOCALE_PREFIX);
  if (m && !localeIndexed(m[1])) return true;
  const en = m ? norm(p.slice(m[0].length)) : p;
  if (INDEX_PAGES.includes(en)) return false;
  if (/^\/devices\/.+/.test(en) && !open(INDEX_DEVICES, en)) return true;
  if (/^\/dc\/world\/.+/.test(en) && !open(INDEX_WORLD, en)) return true;
  return false;
}

/** For the layouts: the English path of the page plus its locale. */
export const heldPage = (enPath, locale) => held(locale === 'en' ? enPath : `/${locale}${norm(enPath)}`);

/** Listed in sitemap.xml: open and not a utility page. */
export function inSitemap(sitePath) {
  const p = norm(sitePath);
  const en = norm(p.replace(LOCALE_PREFIX, ''));
  return !held(p) && !SITEMAP_SKIP.some((s) => (s.endsWith('*') ? en.startsWith(s.slice(0, -1)) : en === s));
}
