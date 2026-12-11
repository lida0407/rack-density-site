# RackDensity live SEO audit

Audit date 2026-12-11. The tables record the live site before the source edits. The verification section records the local build after the edits.

## Scope and summary

Used curl GET requests to fetch live sitemap XML, raw HTML and link destinations, following up to ten HTTP redirects. Parsed HTML attributes and text, counted title and description characters after HTML entity decoding, and parsed JSON-LD script blocks as JSON objects or arrays. Link checks covered HTTP and HTTPS anchors in the delivered HTML, with separate static checks for internal fragments. Forms, JavaScript-generated links, external fragments and rich result eligibility were outside this check.

| Sitemap endpoint | HTTP chain | Unique page URLs | Observation |
| --- | --- | --- | --- |
| `/sitemap-0.xml` | 301 → 200 | 141 | Legacy alias to /sitemap.xml |
| `/sitemap-index.xml` | 301 → 200 | 141 | Legacy alias to /sitemap.xml |
| `/sitemap.xml` | 200 | 141 | Listed by robots.txt |

| Check | Live evidence | Disposition |
| --- | --- | --- |
| Sitemap pages | 141 HTTP 200 responses. Zero HTTP redirects and zero HTML refreshes. | No route change needed. |
| Title and description tags | Each sitemap URL has one of each. No missing or duplicate values across the 148 canonical Google indexable pages checked. | Adjusted length exceptions in source. See the table below. |
| Canonical and H1 | All 141 sitemap URLs have one self-referencing canonical and one H1. | No repair needed. |
| Hreflang | Zero alternate declarations in sitemap XML or on sitemap pages. The source holds German and Chinese pages for Google and suppresses their hreflang relationships. | No broken pairs. Locale indexing is an editorial decision. |
| Robots | No robots meta directives or X-Robots-Tag on any sitemap URL. robots.txt permits crawling and advertises the flat sitemap. | No repair needed. |
| JSON-LD | 312 script blocks in 141 sitemap pages. All parsed successfully. | No syntax repairs needed. |
| Canonical query variants | 19 alternate Google indexable source URLs canonicalize to clean pages. Examples include calculator presets and trial or campaign parameters. | Shared metadata on these variants is expected. |

## Link coverage

Started with the live sitemap and the locally built public HTML route inventory, then followed internal anchors and checked the linked destinations. Included pages held only by a googlebot directive in the wider link pass because they can still be indexable by other engines. Source URL counts include query variants. Link URL counts deduplicate identical resolved links across pages. HTTP target counts additionally combine links that differ only by fragment.

| Source scope | HTML source URLs | Internal link URLs | Internal HTTP targets | Outbound link URLs | Outbound HTTP targets |
| --- | --- | --- | --- | --- | --- |
| Live sitemap | 141 | 625 | 467 | 250 | 250 |
| Google indexable, including URL variants | 167 | 667 | 483 | 250 | 250 |
| Additional pages and variants with Google-only holds | 481 | 1222 | 620 | 817 | 817 |
| All source URLs checked | 648 | 1482 | 696 | 1058 | 1058 |

There were 148 canonical Google indexable pages and 459 additional canonical pages held for Google only among the crawled sources.

## Internal link findings

All 696 linked internal HTTP targets returned successful status codes. Static fragment inspection found 7 video card links without matching HTML IDs. The page already loads its player on a fragment URL. Each card now also has a native anchor target.

| Link | Source page | Source fix |
| --- | --- | --- |
| `/dc/watch/#cloud-estates` | `/dc/watch/` | Added the card ID |
| `/dc/watch/#craziest-dcs` | `/dc/watch/` | Added the card ID |
| `/dc/watch/#floor-1` | `/dc/watch/` | Added the card ID |
| `/dc/watch/#floor-2` | `/dc/watch/` | Added the card ID |
| `/dc/watch/#floor-3` | `/dc/watch/` | Added the card ID |
| `/dc/watch/#floor-4` | `/dc/watch/` | Added the card ID |
| `/dc/watch/#floor-5` | `/dc/watch/` | Added the card ID |

World map fragments represent application state. Verified that all 128 site and estate fragment values resolve to records in the live and rebuilt globe data.

| World map parameter | Distinct link URLs |
| --- | --- |
| `estate` | 28 |
| `site` | 100 |

## Metadata changes

Lengths are in characters. An arrow shows the live and rebuilt values. Dedicated metadata fields preserve comparison and guide cards, feeds and article copy.

| Page | Title length | Description length | Scope |
| --- | --- | --- | --- |
| `/calculator/` | 50 | 168 → 159 | Sitemap |
| `/calculator/server-power/` | 49 | 163 → 151 | Sitemap |
| `/dc/` | 36 | 163 → 156 | Sitemap |
| `/dc/compare/` | 52 | 163 → 145 | Sitemap |
| `/dc/compare/dc-sim-vs-enterprise-dcim-pricing/` | 49 | 166 → 156 | Sitemap |
| `/dc/compare/device42-alternative/` | 52 | 162 → 142 | Sitemap |
| `/dc/compare/ecostruxure-it-alternative/` | 54 | 163 → 137 | Sitemap |
| `/dc/compare/hyperview-alternative/` | 53 | 162 → 140 | Sitemap |
| `/dc/compare/nlyte-alternative/` | 49 | 162 → 130 | Sitemap |
| `/dc/compare/sunbird-dctrack-alternative/` | 52 | 170 → 146 | Sitemap |
| `/dc/compare/zabbix-vs-datadog/` | 62 → 48 | 154 | Sitemap |
| `/dc/compare/zabbix-vs-solarwinds/` | 61 → 39 | 149 | Sitemap |
| `/dc/integrations/manageengine-opmanager/` | 44 | 101 → 145 | Sitemap |
| `/dc/integrations/prtg/` | 46 | 90 → 136 | Sitemap |
| `/dc/resources/guides/data-center-waste-heat-recovery/` | 66 → 54 | 164 → 148 | Sitemap |
| `/dc/resources/guides/grafana-prometheus-to-dc-twin/` | 49 | 168 → 139 | Sitemap |
| `/dc/resources/guides/hot-aisle-cold-aisle-layout/` | 46 | 165 → 152 | Sitemap |
| `/dc/resources/guides/liquid-cooling-leak-what-if/` | 53 | 165 → 148 | Sitemap |
| `/dc/resources/guides/rack-power-capacity-planning/` | 47 | 164 → 141 | Sitemap |
| `/dc/resources/guides/ups-sizing-for-a-server-rack/` | 58 | 169 → 147 | Sitemap |
| `/dc/resources/guides/what-runs-out-first-ai-data-center/` | 66 → 47 | 152 | Sitemap |
| `/dc/watch/` | 56 | 191 → 152 | Sitemap |
| `/dc/world/be/google-st-ghislain/` | 50 | 91 → 150 | Sitemap |
| `/dc/world/ch/cscs-alps-lugano/` | 49 | 119 → 151 | Sitemap |
| `/dc/world/de/equinix-fr5-frankfurt/` | 50 | 82 → 146 | Sitemap |
| `/dc/world/fr/interxion-mrs3-marseille/` | 60 | 105 → 148 | Sitemap |
| `/dc/world/id/nongsa-digital-park-batam/` | 55 | 87 → 148 | Sitemap |
| `/dc/world/it/cineca-leonardo-bologna/` | 56 | 103 → 139 | Sitemap |
| `/dc/world/us/60-hudson-street-nyc/` | 58 | 95 → 137 | Sitemap |
| `/dc/world/us/meta-prineville/` | 44 | 102 → 144 | Sitemap |
| `/dc/world/us/westin-building-seattle/` | 58 | 103 → 143 | Sitemap |
| `/devices/fire-suppression/fike/ecaro-25/` | 45 | 79 → 134 | Sitemap |
| `/devices/mini-pc/dell/optiplex-7010-micro/` | 55 | 117 → 122 | Sitemap |
| `/devices/mini-pc/lenovo/thinkcentre-m75q-tiny/` | 50 | 103 → 143 | Sitemap |
| `/devices/server/nvidia/dgx-h100/` | 51 | 98 → 139 | Sitemap |
| `/devices/storage/dell/powerstore-500t/` | 51 | 111 → 136 | Sitemap |
| `/devices/switch/cisco/nexus-9364d-gx2a/` | 45 | 103 → 143 | Sitemap |
| `/devices/ups/apc/back-ups-pro-1500/` | 51 | 111 → 130 | Sitemap |
| `/homelab/changelog/` | 34 | 108 → 147 | Outside sitemap |
| `/homelab/pricing/` | 45 | 167 → 154 | Sitemap |
| `/homelab/waitlist/` | 44 | 107 → 147 | Outside sitemap |
| `/privacy/` | 21 | 118 → 133 | Outside sitemap |

## Outbound links for human follow-up

Checked 1058 distinct external HTTP targets. 532 completed with HTTP 2xx, 198 returned HTTP 404 or 410, 296 had other failures or no final success status, and 32 returned HTTP 2xx headers with an incomplete transfer. 166 followed at least one redirect. Retried failed or incomplete checks once. Representative referring pages are shown for destinations shared across the site. Of the 250 destinations linked from sitemap pages, 15 returned HTTP 404, 55 had other failures and 17 returned successful headers with an incomplete transfer.

### HTTP 404 or 410

Verify replacement URLs with the publishers before updating source citations.

| Outbound target | HTTP chain | Final URL if redirected | Referring pages |
| --- | --- | --- | --- |
| `http://english.scio.gov.cn/pressroom/2022-02/18/content_78057270.htm` | 404 | Same URL | `/dc/world/estates/china-east-west-computing/` |
| `http://www.guizhou.gov.cn/zwgk/zwyw/202105/t20210526_68285512.html` | 302 → 404 | `https://www.guizhou.gov.cn/zwgk/zwyw/202105/t20210526_68285512.html` | `/dc/world/cn/apple-icloud-guian/` |
| `http://www.ndrc.gov.cn/fggz/fgzy/202202/t20220217_1315787.html` | 302 → 404 | `https://www.ndrc.gov.cn/fggz/fgzy/202202/t20220217_1315787.html` | `/dc/world/estates/china-east-west-computing/` |
| `http://www.nx.gov.cn/zwgk/zwyw/202107/t20210729_2951234.html` | 301 → 404 | `https://www.nx.gov.cn/zwgk/zwyw/202107/t20210729_2951234.html` | `/dc/world/cn/china-unicom-zhongwei/` |
| `http://www.tj.gov.cn/xw/bdyw/201809/t20180911_332145.html` | 301 → 404 | `https://www.tj.gov.cn/xw/bdyw/201809/t20180911_332145.html` | `/dc/world/cn/tencent-tianjin/` |
| `https://52pi.com/products/geeekpi-10-inch-8u-open-frame-rack` | 404 | Same URL | `/devices/rack/geeekpi/10-inch-8u/` |
| `https://about.fb.com/news/2020/05/2africa-subsea-cable/` | 404 | Same URL | `/dc/world/estates/2africa/` |
| `https://about.fb.com/news/2021/03/bifrost-echo-subsea-cables/` | 404 | Same URL | `/dc/world/estates/bifrost-cable/` |
| `https://blog.cloudflare.com/network-performance-update/` | 404 | Same URL | `/dc/world/estates/cloudflare-global-network/` |
| `https://blogs.microsoft.com/blog/2024/05/08/microsoft-invests-3-3-billion-in-wisconsin-to-drive-ai-innovation-and-economic-growth/` | 404 | Same URL | `/dc/world/us/microsoft-fairwater-racine/` |
| `https://center3.com/data-centers/` | 301 → 404 | `https://center3.com/data-centers` | `/dc/world/sa/center3-riyadh/` |
| `https://cerebras.ai/condor-galaxy-1` | 308 → 404 | `https://www.cerebras.ai/condor-galaxy-1` | `/dc/world/us/cerebras-condor-galaxy-santa-clara/` |
| `https://datacenterfrontier.com/compass-enters-northern-virginia-with-modular-build/` | 301 → 301 → 404 | `https://www.datacenterfrontier.com:443/compass-enters-northern-virginia-with-modular-build` | `/dc/world/us/compass-loudoun-ashburn/` |
| `https://datacenterfrontier.com/inside-ovh-unique-liquid-cooling-design/` | 301 → 301 → 404 | `https://www.datacenterfrontier.com:443/inside-ovh-unique-liquid-cooling-design` | `/dc/world/fr/ovh-gravelines/` |
| `https://datacenterfrontier.com/qts-richmond-from-chip-fab-to-cloud-nexus/` | 301 → 301 → 404 | `https://www.datacenterfrontier.com:443/qts-richmond-from-chip-fab-to-cloud-nexus` | `/dc/world/us/qts-richmond-mega/` |
| `https://datacenterfrontier.com/switch-opens-the-pyramid-tier-iv-cloud-hub-in-michigan/` | 301 → 301 → 404 | `https://www.datacenterfrontier.com:443/switch-opens-the-pyramid-tier-iv-cloud-hub-in-michigan` | `/dc/world/us/switch-pyramid-grand-rapids/` |
| `https://datacenterfrontier.com/the-cloud-runs-through-loudoun-county-aws-in-virginia/` | 301 → 301 → 404 | `https://www.datacenterfrontier.com:443/the-cloud-runs-through-loudoun-county-aws-in-virginia` | `/dc/world/us/aws-ashburn-va/` |
| `https://datacenters.atmeta.com/clonee/` | 404 | Same URL | `/dc/world/ie/meta-clonee/` |
| `https://datacenters.atmeta.com/prineville/` | 404 | Same URL | `/dc/world/us/meta-prineville/` |
| `https://datacenters.google/locations/council-bluffs/` | 404 | Same URL | `/dc/world/us/google-council-bluffs/` |
| `https://datacenters.microsoft.com/globe/americas/united-states/` | 404 | Same URL | `/dc/world/us/microsoft-boydton/` |
| `https://datasheets.raspberrypi.com/cm5/cm5-io-board-product-brief.pdf` | 404 | Same URL | `/devices/sbc/raspberrypi/compute-module-5-io/` |
| `https://deskpi.com/products/deskpi-rackmate-1u-pi-mount` | 404 | Same URL | `/devices/enclosure/deskpi/rackmate-1u-pi-mount/` |
| `https://deskpi.com/products/deskpi-rackmate-t0` | 404 | Same URL | `/devices/rack/deskpi/rackmate-t0/` |
| `https://deskpi.com/products/deskpi-rackmate-t1` | 404 | Same URL | `/devices/rack/deskpi/rackmate-t1/` |
| `https://deskpi.com/products/deskpi-rackmate-t2` | 404 | Same URL | `/devices/rack/deskpi/rackmate-t2/` |
| `https://dl.dell.com/topicspdf/powerstore-500_isg_en-us.pdf` | 404 | Same URL | `/devices/storage/dell/powerstore-500t/` |
| `https://dl.dell.com/topicspdf/powerswitch-s5248f-on_install-guide_en-us.pdf` | 404 | Same URL | `/devices/switch/dell/s5248f-on/` |
| `https://dl.dell.com/topicspdf/powerswitch-z9432f-on_install-guide_en-us.pdf` | 404 | Same URL | `/devices/switch/dell/z9432f-on/` |
| `https://docs.nvidia.com/networking/display/sn3700` | 302 → 404 | `https://networking-docs.nvidia.com/sn3700` | `/devices/switch/nvidia/spectrum-sn3700/` |
| `https://documents.westerndigital.com/memory-storage/datasheet-ultrastar-data102.pdf` | 404 | Same URL | `/devices/storage/wd/data102/` |
| `https://documents.westerndigital.com/memory/data-sheets/data-sheet-ultrastar-dc-hc560.pdf` | 404 | Same URL | `/devices/drive/wd/ultrastar-dc-hc560-20tb/` |
| `https://download.lenovo.com/ibmdl/pub/pc/pccbbs/thinkcentre_pdf/m720q_hmm.pdf` | 404 | Same URL | `/devices/mini-pc/lenovo/thinkcentre-m720q-tiny/` |
| `https://download.lenovo.com/ibmdl/pub/pc/pccbbs/thinkcentre_pdf/m920q_hmm.pdf` | 404 | Same URL | `/devices/mini-pc/lenovo/thinkcentre-m920q-tiny/` |
| `https://download.schneider-electric.com/files?p_Doc_Ref=SPD_AHUG-87NK6S_EN` | 301 → 404 | `https://download.se.com/files?p_Doc_Ref=SPD_AHUG-87NK6S_EN` | `/devices/ups/apc/smt1500rm2u/` |
| `https://download.schneider-electric.com/files?p_Doc_Ref=SPD_AHUG-99NNX6_EN` | 301 → 404 | `https://download.se.com/files?p_Doc_Ref=SPD_AHUG-99NNX6_EN` | `/devices/ups/apc/smc1500-2u/` |
| `https://download.schneider-electric.com/files?p_Doc_Ref=SPD_AHUG-9N8L44_EN` | 301 → 404 | `https://download.se.com/files?p_Doc_Ref=SPD_AHUG-9N8L44_EN` | `/devices/ups/apc/back-ups-pro-1500/` |
| `https://download.se.com/files?p_Doc_Ref=SPD_KKRZ-8LAPNS_EN` | 404 | Same URL | `/devices/crah/schneider/uniflair-mbc/` |
| `https://ecodatacenter.se/our-sites/falun/` | 301 → 404 | `https://ecodatacenter.tech/our-sites/falun/` | `/dc/world/se/ecodatacenter-falun/` |
| `https://ethz.ch/en/news-and-events/eth-news/news/2024/09/alps-one-of-the-worlds-fastest-supercomputers-inaugurated.html` | 404 | Same URL | `/dc/world/ch/cscs-alps-lugano/` |
| `https://eurohpc-ju.europa.eu/inauguration-leonardo-supercomputer-2022-11-28_en` | 301 → 404 | `https://www.eurohpc-ju.europa.eu:443/inauguration-leonardo-supercomputer-2022-11-28_en` | `/dc/world/it/cineca-leonardo-bologna/` |
| `https://eurohpc-ju.europa.eu/inauguration-marenostrum-5-new-eurohpc-supercomputer-ranked-among-top-10-most-powerful-world-2023-12-21_en` | 301 → 404 | `https://www.eurohpc-ju.europa.eu:443/inauguration-marenostrum-5-new-eurohpc-supercomputer-ranked-among-top-10-most-powerful-world-2023-12-21_en` | `/dc/world/es/bsc-marenostrum5-barcelona/` |
| `https://eurohpc-ju.europa.eu/jupiter-first-exascale-supercomputer-europe-2023-10-04_en` | 301 → 404 | `https://www.eurohpc-ju.europa.eu:443/jupiter-first-exascale-supercomputer-europe-2023-10-04_en` | `/dc/world/de/fz-juelich-jupiter/` |
| `https://exame.com/negocios/ascenty-investe-r-15-bilhao-em-novo-mega-campus-em-paulinia/` | 404 | Same URL | `/dc/world/br/ascenty-paulinea-campinas/` |
| `https://github.com/DeskPi-Team/DeskPi-RackMate-T1` | 404 | Same URL | `/devices/rack/deskpi/rackmate-t1/` |
| `https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/24-year/DS224+/enu/Synology_DS224+_Data_Sheet_enu.pdf` | 404 | Same URL | `/devices/nas/synology/diskstation-ds224plus/` |
| `https://global.download.synology.com/download/Document/Hardware/DataSheet/RackStation/21-year/RS1221+/enu/Synology_RS1221+_Plus_Data_Sheet_enu.pdf` | 404 | Same URL | `/devices/nas/synology/rackstation-rs1221plus/` |
| `https://global.download.synology.com/download/Document/Hardware/HIG/DiskStation/22-year/DS1522+/enu/Syno_HIG_DS1522+_enu.pdf` | 404 | Same URL | `/devices/nas/synology/diskstation-ds1522plus/` |
| `https://global.download.synology.com/download/Document/Hardware/HIG/DiskStation/23-year/DS923+/enu/Syno_HIG_DS923+_enu.pdf` | 404 | Same URL | `/devices/nas/synology/diskstation-ds923plus/` |
| `https://gulfnews.com/business/energy/dubai-opens-worlds-largest-solar-powered-data-centre-1.93883348` | 404 | Same URL | `/dc/world/ae/moro-hub-solar-dubai/` |
| `https://i.dell.com/sites/csdocuments/Shared-Content_data-Sheets_Documents/en/OptiPlex_7070_Spec_Sheet.pdf` | 404 | Same URL | `/devices/mini-pc/dell/optiplex-7070-micro/` |
| `https://i.dell.com/sites/csdocuments/Shared-Content_data-Sheets_Documents/en/powerstore-family-spec-sheet.pdf` | 404 | Same URL | `/devices/storage/dell/powerstore-1200t/` |
| `https://i.dell.com/sites/csdocuments/Shared-Content_data-Sheets_Documents/en/powervault-me5-series-spec-sheet.pdf` | 404 | Same URL | `/devices/storage/dell/powervault-me5024/` |
| `https://images.nvidia.com/aem-dam/Solutions/geforce/ada-lovelace-architecture/nvidia-ada-gpu-architecture-whitepaper.pdf` | 404 | Same URL | `/devices/gpu/nvidia/geforce-rtx-4090/` |
| `https://images.nvidia.com/aem-dam/Solutions/geforce/blackwell-architecture/nvidia-blackwell-gpu-architecture-overview.pdf` | 404 | Same URL | `/devices/gpu/nvidia/geforce-rtx-5090/` |
| `https://images.nvidia.com/aem-dam/en-zz/Solutions/data-center/hopper-architecture-whitepaper.pdf` | 404 | Same URL | `/devices/gpu/nvidia/h100-nvl-94gb/`, `/devices/gpu/nvidia/h100-pcie-80gb/` |
| `https://images.nvidia.com/content/pdf/tesla/184422-Tesla-P40-Datasheet-NV-Final-Letter-Web.pdf` | 404 | Same URL | `/devices/gpu/nvidia/tesla-p40/` |
| `https://inforchannel.com.br/odata-expande-campus-de-santana-de-parnaiba-sp01/` | 404 | Same URL | `/dc/world/br/odata-sp01-santana/` |
| `https://itweb.co.za/content/Wnx3M45NJ5PvVo5A` | 301 → 404 | `https://www.itweb.co.za/content/Wnx3M45NJ5PvVo5A` | `/dc/world/za/teraco-jb4-bredell/` |
| `https://learn.microsoft.com/en-us/azure/networking/azure-global-network` | 404 | Same URL | `/dc/world/estates/microsoft-azure-backbone/` |
| `https://media.startech.com/cms/pdfs/4postrack25u_manual.pdf` | 404 | Same URL | `/devices/rack/startech/4postrack25u/` |
| `https://media.startech.com/cms/pdfs/4postrack42_manual.pdf` | 404 | Same URL | `/devices/rack/startech/4postrack42/` |
| `https://nas.ugreen.com/products/ugreen-nasync-dxp4800-plus-nas` | 301 → 404 | `https://ai.ugreen.com/products/ugreen-nasync-dxp4800-plus-nas` | `/devices/nas/ugreen/dxp4800-plus/` |
| `https://networking-docs.nvidia.com/xdrswitcheshw/introduction` | 404 | Same URL | `/devices/switch/nvidia/quantum-x800-q3400-ra/` |
| `https://networking-docs.nvidia.com/xdrswitcheshw/specifications` | 404 | Same URL | `/devices/switch/nvidia/quantum-x800-q3400-ra/` |
| `https://news.microsoft.com/2017/09/21/microsoft-facebook-and-telxius-complete-highest-capacity-subsea-cable-across-the-atlantic/` | 301 → 404 | `https://news.microsoft.com/source/2017/09/21/microsoft-facebook-and-telxius-complete-highest-capacity-subsea-cable-across-the-atlantic/` | `/dc/world/estates/marea/` |
| `https://news.microsoft.com/en-ie/2022/07/20/microsofts-dublin-datacenter-to-help-support-the-stability-of-the-national-grid/` | 404 | Same URL | `/dc/world/ie/microsoft-grange-castle-dublin/` |
| `https://news.microsoft.com/es-xl/microsoft-anuncia-la-apertura-de-su-primera-region-de-centros-de-datos-en-mexico/` | 404 | Same URL | `/dc/world/mx/microsoft-queretaro/` |
| `https://nongsadigital.com/data-center/` | 404 | Same URL | `/dc/world/id/nongsa-digital-park-batam/` |
| `https://novonordiskfonden.dk/en/news/denmark-to-build-one-of-the-worlds-most-powerful-ai-supercomputers/` | 301 → 404 | `https://novonordiskfonden.dk/en/news/denmark-to-build-one-of-the-worlds-most-powerful-ai-supercomputers` | `/dc/world/dk/gefion-dcai-copenhagen/` |
| `https://raxiogroup.com/facilities/uganda-data-centre/` | 301 → 404 | `https://www.raxiogroup.com/facilities/uganda-data-centre/` | `/dc/world/ug/raxio-kampala/` |
| `https://research.google/pubs/pub41452/` | 404 | Same URL | `/dc/world/estates/google-cloud-backbone/` |
| `https://schroff.nvent.com/en-us/solutions/liquid-cooling` | 301 → 404 | `https://www.nvent.com/en-us/schroff/solutions/liquid-cooling` | `/devices/cdu/nvent/schroff-cdu/` |
| `https://startcampus.pt/` | 404 | Same URL | `/dc/world/pt/start-campus-sines/` |
| `https://support.terra-master.com/quickguide/index.php?model=F4-424` | 404 | Same URL | `/devices/nas/terramaster/f4-424/` |
| `https://sysracks.com/product/12u-24-depth-portable-free-standing-server-rack-cabinet-pr-12-600/` | 404 | Same URL | `/devices/rack/sysracks/pr-12-600/` |
| `https://sysracks.com/product/12u-24-depth-wall-mount-server-rack-cabinet-pr-12-600/` | 404 | Same URL | `/devices/rack/sysracks/pr-12-600/` |
| `https://sysracks.com/product/27u-32-depth-portable-free-standing-server-rack-cabinet-pr-27-800/` | 404 | Same URL | `/devices/rack/sysracks/pr-27-800/` |
| `https://sysracks.com/product/27u-32-depth-server-rack-cabinet-pr-27-800/` | 404 | Same URL | `/devices/rack/sysracks/pr-27-800/` |
| `https://sysracks.com/wp-content/uploads/2021/08/PR-Series-Manual-Web.pdf` | 301 → 404 | `https://sysracks.com/wp-content/uploads/2021/08/pr-series-manual-web.pdf` | `/devices/rack/sysracks/pr-12-600/`, `/devices/rack/sysracks/pr-27-800/` |
| `https://techcentral.co.za/inside-teracos-giant-new-data-centre/103991/` | 404 | Same URL | `/dc/world/za/teraco-jb1-isando/` |
| `https://valor.globo.com/empresas/noticia/2022/08/24/scala-inaugura-o-maior-data-center-de-predio-unico-da-america-latina.ghtml` | 404 | Same URL | `/dc/world/br/scala-sp4-tambore/` |
| `https://verneglobal.com/locations/iceland/` | 301 → 404 | `https://www.verneglobal.com/locations/iceland/` | `/dc/world/is/verne-global-keflavik/` |
| `https://www.airtrunk.com/locations/sydney-syd1/` | 301 → 404 | `https://airtrunk.com/locations/sydney-syd1/` | `/dc/world/au/airtrunk-syd1-huntingwood/` |
| `https://www.airtrunk.com/locations/tokyo-toj1/` | 301 → 404 | `https://airtrunk.com/locations/tokyo-toj1/` | `/dc/world/jp/airtrunk-toj1-inzai/` |
| `https://www.amazon.com/QNAP-TS-464-8G-USA-High-Speed-Connectivity/dp/B0C3CDX5PT` | 404 | Same URL | `/devices/nas/qnap/ts-464/` |
| `https://www.amazon.com/TP-Link-TL-SG3428MP-JetStream-Integrated-Protection/dp/B08J9N7V5K` | 404 | Same URL | `/devices/switch/tplink/tl-sg3428mp/` |
| `https://www.amazon.com/dp/B0BWNDN436` | 404 | Same URL | `/devices/mini-pc/topton/n100-4port/` |
| `https://www.amd.com/content/dam/amd/en/documents/epyc-technical-docs/white-papers/amd-epyc-9004-series-architecture-white-paper.pdf` | 404 | Same URL | `/devices/cpu/amd/epyc-9654/` |
| `https://www.amd.com/content/dam/amd/en/documents/epyc-technical-docs/white-papers/amd-epyc-9005-series-architecture-white-paper.pdf` | 404 | Same URL | `/devices/cpu/amd/epyc-9655/` |
| `https://www.amd.com/content/dam/amd/en/documents/epyc-technical-docs/white-papers/amd-epyc-9754-bergamo-architecture-white-paper.pdf` | 404 | Same URL | `/devices/cpu/amd/epyc-9754/` |
| `https://www.amd.com/en/products/processors/server/epyc/5th-generation-9005-series/amd-epyc-9655.html` | 404 | Same URL | `/devices/cpu/amd/epyc-9655/` |
| `https://www.ansul.com/en/us/products/clean-agent-systems/inergen-systems/` | 301 → 302 → 404 | `https://www.ansul.com/404` | `/devices/fire-suppression/ansul/inergen-system/` |
| `https://www.apple.com/newsroom/2017/07/apple-to-open-new-data-center-in-china/` | 404 | Same URL | `/dc/world/cn/apple-icloud-guian/` |
| `https://www.bbc.com/news/technology-44319400` | 404 | Same URL | `/dc/world/cn/tencent-qixing-guizhou/` |
| `https://www.bbc.com/news/technology-54146525` | 404 | Same URL | `/dc/world/gb/microsoft-natick/` |
| `https://www.bbc.com/news/uk-england-bristol-68482485` | 404 | Same URL | `/dc/world/gb/isambard-ai-bristol/` |
| `https://www.bee-link.com/products/beelink-eq12-n100` | 404 | Same URL | `/devices/mini-pc/beelink/eq12/` |
| `https://www.bee-link.com/products/beelink-ser6-pro-7735hs` | 404 | Same URL | `/devices/mini-pc/beelink/ser6-pro/` |
| `https://www.bee-link.com/products/beelink-ser8-8845hs` | 404 | Same URL | `/devices/mini-pc/beelink/ser8/` |
| `https://www.bloomberg.com/news/articles/2010-09-20/the-sub-millisecond-race-for-the-straightest-route-between-chicago-and-ny` | 404 | Same URL | `/dc/world/estates/spread-networks-chicago-nj/` |
| `https://www.bridgedatacentres.com/locations/malaysia-data-centres/` | 404 | Same URL | `/dc/world/my/bridge-data-centres-johor/` |
| `https://www.cat.com/en_US/products/new/power-systems/electric-power/diesel-generator-sets/1000000853.html` | 404 | Same URL | `/devices/genset/cat/c32-acert/` |
| `https://www.cat.com/en_US/products/new/power-systems/electric-power/diesel-generator-sets/1000000858.html` | 404 | Same URL | `/devices/genset/cat/3516c/` |
| `https://www.cdw.com/product/intel-xeon-platinum-8480plus-2-ghz-processor-tray/7321098` | 302 → 404 | `https://www.cdw.com/product/notfound` | `/devices/cpu/intel/xeon-platinum-8480plus/` |
| `https://www.cdw.com/product/nvidia-h100-80gb-pcie-gpu/7451210` | 302 → 404 | `https://www.cdw.com/product/notfound` | `/devices/gpu/nvidia/h100-pcie-80gb/` |
| `https://www.cdw.com/product/nvidia-h100-nvl-94gb-dual-gpu/7551211` | 302 → 404 | `https://www.cdw.com/product/notfound` | `/devices/gpu/nvidia/h100-nvl-94gb/` |
| `https://www.clearesult.com/80plus/manufacturers/lite-technology-corp` | 404 | Same URL | `/devices/psu/liteon/2000w-titanium/` |
| `https://www.cnet.com/news/privacy/google-uncloaks-once-secret-server-and-data-center-designs/` | 404 | Same URL | `/dc/world/us/google-the-dalles/` |
| `https://www.compassdatacenters.com/campuses/northern-virginia/` | 404 | Same URL | `/dc/world/us/compass-loudoun-ashburn/` |
| `https://www.coolitsystems.com/products/cdu/chx750/` | 404 | Same URL | `/devices/cdu/coolit/chx750/` |
| `https://www.coreweave.com/infrastructure` | 404 | Same URL | `/dc/world/us/coreweave-denton/` |
| `https://www.data4group.com/data-centers/paris-marcoussis/` | 404 | Same URL | `/dc/world/fr/data4-marcoussis/` |
| `https://www.datacenterfrontier.com/energy-efficiency/article/11427773/nautilus-launches-its-floating-data-center-in-stockton` | 404 | Same URL | `/dc/world/us/nautilus-stockton-barge/` |
| `https://www.deltaww.com/en-US/products/Server-Power-Supplies/DPS-3000AB` | 404 | Same URL | `/devices/psu/delta/3000w-titanium/` |
| `https://www.df.cl/empresas/tecnologia/ascenty-inaugura-su-primer-data-center-en-chile-con-inversion-de-us-70` | 404 | Same URL | `/dc/world/cl/ascenty-santiago/` |
| `https://www.digitalrealty.com/data-centers/chicago/350-east-cermak-road` | 404 | Same URL | `/dc/world/us/digital-realty-350-cermak-chicago/` |
| `https://www.digitalrealty.com/data-centers/marseille/mrs3` | 404 | Same URL | `/dc/world/fr/interxion-mrs3-marseille/` |
| `https://www.digitalrealty.com/data-centers/seattle/2001-sixth-avenue` | 404 | Same URL | `/dc/world/us/westin-building-seattle/` |
| `https://www.eleconomista.com.mx/empresas/Microsoft-abre-su-primera-region-de-centros-de-datos-en-Queretaro-20240523-0056.html` | 404 | Same URL | `/dc/world/mx/microsoft-queretaro/` |
| `https://www.elfinanciero.com.mx/empresas/2022/11/08/kio-networks-invertira-400-mdd-en-la-expansion-de-sus-centros-de-datos/` | 404 | Same URL | `/dc/world/mx/kio-qro1-queretaro/` |
| `https://www.energy.gov/science/articles/esnet6-officially-unveiled-boost-scientific-discovery` | 404 | Same URL | `/dc/world/estates/us-doe-esnet/` |
| `https://www.equinix.com/data-centers/latin-america-colocation/colombia-colocation/bogota-data-centers/bg1` | 404 | Same URL | `/dc/world/co/equinix-bg1-bogota/` |
| `https://www.equinix.com/data-centers/middle-east-colocation/united-arab-emirates-colocation/dubai-data-centers/dx1` | 404 | Same URL | `/dc/world/ae/equinix-dx1-dubai/` |
| `https://www.equinix.com/interconnection-services/fabric` | 404 | Same URL | `/dc/world/estates/equinix-fabric/` |
| `https://www.equinix.sg/data-centers/asia-pacific-colocation/singapore-colocation/sg1` | 301 → 404 | `https://www.equinix.com/data-centers/asia-pacific-colocation/singapore-colocation/sg1` | `/dc/world/sg/equinix-sg1-singapore/` |
| `https://www.es.net/esnet6/` | 404 | Same URL | `/dc/world/estates/us-doe-esnet/` |
| `https://www.fike.com/products/ecaro-25-fire-protection-system/` | 404 | Same URL | `/devices/fire-suppression/fike/ecaro-25/` |
| `https://www.forbes.com.mx/los-centros-de-datos-el-nuevo-oro-negro-que-impulsa-a-queretaro/` | 301 → 404 | `https://forbes.com.mx/los-centros-de-datos-el-nuevo-oro-negro-que-impulsa-a-queretaro/` | `/dc/world/mx/kio-qro1-queretaro/` |
| `https://www.forbes.com/forbes/2010/0927/technology-spread-networks-shaving-microsecond-telecom-speed.html` | 404 | Same URL | `/dc/world/estates/spread-networks-chicago-nj/` |
| `https://www.gmktec.com/products/amd-ryzen-7-8845hs-mini-pc-nucbox-k8` | 404 | Same URL | `/devices/mini-pc/gmktec/nucbox-k8/` |
| `https://www.heise.de/news/Inside-Hetzner-Ein-Blick-in-den-Rechenzentrumspark-Falkenstein-6178491.html` | 404 | Same URL | `/dc/world/de/hetzner-falkenstein/` |
| `https://www.huaweicloud.com/intl/en-us/about/guian-data-center.html` | 404 | Same URL | `/dc/world/cn/huawei-guian-cloud/` |
| `https://www.ifixit.com/News/104195/m4-mac-mini-teardown` | 404 | Same URL | `/devices/mini-pc/apple/mac-mini-m4/` |
| `https://www.irishtimes.com/business/technology/inside-microsoft-s-dublin-data-centre-1.4057891` | 404 | Same URL | `/dc/world/ie/microsoft-grange-castle-dublin/` |
| `https://www.kionetworks.com/es/data-centers` | 301 → 404 | `https://kio-3469122.hs-sites.com/es/data-centers` | `/dc/world/mx/kio-qro1-queretaro/` |
| `https://www.kri.or.jp/en/overview/` | 404 | Same URL | `/dc/world/jp/keihanna-open-lab/` |
| `https://www.larepublica.co/empresas/equinix-anuncia-la-expansion-de-su-infraestructura-digital-en-bogota-3389012` | 404 | Same URL | `/dc/world/co/equinix-bg1-bogota/` |
| `https://www.lefdalmine.com/the-mine/` | 404 | Same URL | `/dc/world/no/lefdal-mine/` |
| `https://www.lgcns.com/business/cloud/data-center` | 404 | Same URL | `/dc/world/kr/lg-cns-busan/` |
| `https://www.liteon.com/en-us/solution/power/cloud-computing` | 404 | Same URL | `/devices/psu/liteon/2000w-titanium/` |
| `https://www.llnl.gov/computing/el-capitan` | 404 | Same URL | `/dc/world/us/llnl-el-capitan/` |
| `https://www.minisforum.com/page/ms01/index.html` | 404 | Same URL | `/devices/mini-pc/minisforum/ms-01/` |
| `https://www.minisforum.com/support/product?id=ms01` | 404 | Same URL | `/devices/mini-pc/minisforum/ms-01/` |
| `https://www.motivaircorp.com/products/chilleddoor-rack-cooling-system` | 301 → 404 | `https://www.motivaircorp.com/404?url=products%2Fchilleddoor-rack-cooling-system` | `/devices/rear-door-hx/motivair/chilleddoor/` |
| `https://www.motivaircorp.com/products/mcdu-coolant-distribution-unit` | 301 → 404 | `https://www.motivaircorp.com/404?url=products%2Fmcdu-coolant-distribution-unit` | `/devices/cdu/motivair/mcdu-500/` |
| `https://www.nict.go.jp/en/collabo/commission/keihanna.html` | 404 | Same URL | `/dc/world/jp/keihanna-open-lab/` |
| `https://www.ntt.com/en/services/data-center/colocation.html` | 404 | Same URL | `/dc/world/jp/ntt-shinagawa-tokyo/` |
| `https://www.nvent.com/en-us/raychem/products/tracetek-tt1000-water-sensing-cable` | 301 → 404 | `https://www.chemelex.com/en-us/raychem/products/tracetek-tt1000-water-sensing-cable` | `/devices/leak-detection/nvent/tracetek-tt1000/` |
| `https://www.nvidia.com/content/dam/en-zz/Solutions/Data-Center/tesla-p40/pdf/Tesla-P40-Board-Spec.pdf` | 404 | Same URL | `/devices/gpu/nvidia/tesla-p40/` |
| `https://www.nvidia.com/content/dam/en-zz/Solutions/design-visualization/rtx-a2000/nvidia-rtx-a2000-12gb-datasheet.pdf` | 404 | Same URL | `/devices/gpu/nvidia/rtx-a2000-12gb/` |
| `https://www.nvidia.com/content/dam/en-zz/Solutions/design-visualization/rtx-a4000/nvidia-rtx-a4000-datasheet.pdf` | 404 | Same URL | `/devices/gpu/nvidia/rtx-a4000/` |
| `https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/ampere/pdf/NVIDIA-AMPERE-GA102-GEFORCE-RTX-3090-WHITE-PAPER.pdf` | 404 | Same URL | `/devices/gpu/nvidia/geforce-rtx-3090/` |
| `https://www.nvidia.com/content/dam/en-zz/Solutions/networking/ethernet-switch-datasheets/ethernet-sn4000-datasheet.pdf` | 404 | Same URL | `/devices/switch/nvidia/spectrum-sn4600/` |
| `https://www.nvidia.com/content/dam/en-zz/Solutions/networking/ethernet-switch-datasheets/pb-spectrum-sn3000.pdf` | 404 | Same URL | `/devices/switch/nvidia/spectrum-sn3700/` |
| `https://www.nvidia.com/content/dam/en-zz/Solutions/networking/infiniband-datasheets/quantum-2-qm9700-datasheet.pdf` | 404 | Same URL | `/devices/switch/nvidia/quantum-2-qm9700/` |
| `https://www.nvidia.com/en-us/data-center/a800/` | 404 | Same URL | `/devices/gpu/nvidia/a800-sxm4-80gb/` |
| `https://www.nx.gov.cn/zwgk/zwyw/202306/t20230619_4152834.html` | 404 | Same URL | `/dc/world/cn/china-telecom-zhongwei/` |
| `https://www.opb.org/article/2022/12/15/amazon-data-center-growth-eastern-oregon-power-water/` | 404 | Same URL | `/dc/world/us/aws-umatilla-oregon/` |
| `https://www.portafolio.co/negocios/empresas/equinix-amplia-su-presencia-en-colombia-con-inversion-en-centros-de-datos-568912` | 404 | Same URL | `/dc/world/co/equinix-bg1-bogota/` |
| `https://www.purestorage.com/docs/flasharray-x-datasheet.pdf` | 301 → 404 | `https://www.everpuredata.com/docs/flasharray-x-datasheet.pdf` | `/devices/storage/pure/flasharray-x/` |
| `https://www.racktables.org/about.php` | 404 | Same URL | `/dc/compare/opendcim-racktables-alternative/` |
| `https://www.rittal.com/com-en/products/PG0168KLIMA1/PGR1951KLIMA1/PG1012KLIMA1/PRO14583` | 404 | Same URL | `/devices/rack/rittal/ts-it-42u/` |
| `https://www.rletech.com/product/seahawk-ld2100/` | 301 → 301 → 404 | `https://rle.parameter-tech.com/product/seahawk-ld2100/` | `/devices/leak-detection/rle/seahawk-ld2100/` |
| `https://www.rtvnoord.nl/economie/1085023/google-blijft-investeren-in-eemshaven` | 404 | Same URL | `/dc/world/nl/google-eemshaven/` |
| `https://www.seagate.com/content/dam/seagate/migrated-assets/www-content/datasheets/pdfs/exos-x24-channel-DS2114-1-2309US-en_US.pdf` | 404 | Same URL | `/devices/drive/seagate/exos-x24-24tb/` |
| `https://www.seagate.com/files/www-content/datasheets/pdfs/ironwolf-pro-16tb-DS1901-14-2007US-en_US.pdf` | 404 | Same URL | `/devices/drive/seagate/ironwolf-pro-16tb/` |
| `https://www.servertech.com/products/switched-pops-pdus` | 404 | Same URL | `/devices/rack-pdu/servertech/pro2-c2wg36-4c20/` |
| `https://www.servethehome.com/beelink-eq12-review-intel-n100-dual-2-5gbe-mini-pc/` | 404 | Same URL | `/devices/mini-pc/beelink/eq12/` |
| `https://www.servethehome.com/beelink-ser6-pro-review-amd-ryzen-7-7735hs-mini-pc/` | 404 | Same URL | `/devices/mini-pc/beelink/ser6-pro/` |
| `https://www.servethehome.com/kioxia-cm7-enterprise-pcie-gen5-nvme-ssd-review/` | 404 | Same URL | `/devices/drive/kioxia/cm7-v-32tb/` |
| `https://www.servethehome.com/samsung-pm9a3-u-2-and-e1-s-pcie-gen4-nvme-ssd-review/` | 404 | Same URL | `/devices/drive/samsung/pm9a3-384tb-u2/` |
| `https://www.singtel.com/about-us/media-centre/news-releases/sea-me-we-6-consortium-lands-new-subsea-cable` | 404 | Same URL | `/dc/world/estates/sea-me-we-6/` |
| `https://www.storagereview.com/review/seagate-exos-x20-20tb-hdd-review` | 404 | Same URL | `/devices/drive/seagate/exos-x20-20tb/` |
| `https://www.storagereview.com/review/wd-ultrastar-dc-hc560-20tb-hdd-review` | 404 | Same URL | `/devices/drive/wd/ultrastar-dc-hc560-20tb/` |
| `https://www.sttelemediagdc.com/singapore-tai-seng` | 301 → 404 | `https://www.sttgdc.com/singapore-tai-seng` | `/dc/world/sg/stt-tai-seng-singapore/` |
| `https://www.subcom.com/press-releases/google-grace-hopper-cable-lands-bude-uk` | 404 | Same URL | `/dc/world/estates/grace-hopper/` |
| `https://www.switch.com/locations/grand-rapids-michigan/` | 404 | Same URL | `/dc/world/us/switch-pyramid-grand-rapids/` |
| `https://www.switch.com/locations/las-vegas-nevada/` | 404 | Same URL | `/dc/world/us/supernap-las-vegas/` |
| `https://www.teraco.co.za/facilities/isando-campus/` | 404 | Same URL | `/dc/world/za/teraco-jb1-isando/` |
| `https://www.teraco.co.za/facilities/jb4-bredell/` | 404 | Same URL | `/dc/world/za/teraco-jb4-bredell/` |
| `https://www.thehindubusinessline.com/info-tech/yotta-inaugurates-asias-largest-data-centre-nm1-at-panvel/article32014167.ece` | 404 | Same URL | `/dc/world/in/yotta-nm1-mumbai/` |
| `https://www.thenationalnews.com/business/technology/2023/10/18/khazna-data-centers-expansion-to-meet-booming-ai-demand-in-uae/` | 404 | Same URL | `/dc/world/ae/khazna-abu-dhabi/` |
| `https://www.theregister.com/2019/08/29/ecodatacenter_falun_sweden/` | 404 | Same URL | `/dc/world/se/ecodatacenter-falun/` |
| `https://www.theregister.com/2020/09/04/telehouse_docklands_thirty_years/` | 404 | Same URL | `/dc/world/gb/telehouse-north-london/` |
| `https://www.theregister.com/2024/09/03/xai_colossus_100k_h100/` | 404 | Same URL | `/dc/world/us/xai-colossus-memphis/` |
| `https://www.toptonpc.com/products/topton-n100-soft-router` | 404 | Same URL | `/devices/mini-pc/topton/n100-4port/` |
| `https://www.uae-ix.net/locations` | 404 | Same URL | `/dc/world/ae/equinix-dx1-dubai/` |
| `https://www.uctronics.com/1u-rack-for-raspberry-pi.html` | 404 | Same URL | `/devices/enclosure/uctronics/1u-pi-rack/` |
| `https://www.uctronics.com/uctronics-1u-rackmount-for-raspberry-pi-4b.html` | 404 | Same URL | `/devices/enclosure/uctronics/1u-pi-rack/` |
| `https://www.vertiv.com/globalassets/products/thermal-management/data-center-cooling/liebert-dse-user-manual.pdf` | 404 | Same URL | `/devices/crah/vertiv/liebert-dse/` |
| `https://www.wired.com/2012/10/supernap/` | 404 | Same URL | `/dc/world/us/supernap-las-vegas/` |
| `https://www.wired.com/2012/11/bahnhof-data-center/` | 404 | Same URL | `/dc/world/se/bahnhof-pionen/` |
| `https://www.wiredzone.com/shop/product/10022415-supermicro-cse-847e1c-r1k28jbod-4u-chassis` | 404 | Same URL | `/devices/storage/supermicro/cse-847-jbod/` |
| `https://www.wiredzone.com/shop/product/10023415-supermicro-sys-221h-tnr-2u-rackmount-server-barebone` | 404 | Same URL | `/devices/server/supermicro/sys-221h-tnr/` |
| `https://www.xinhuanet.com/tech/20230912/7ea456bb78e84a2f8b54da231a403487/c.html` | 404 | Same URL | `/dc/world/cn/gansu-qingyang-hub/` |
| `https://www.zayo.com/resources/spread-networks-acquisition/` | 404 | Same URL | `/dc/world/estates/spread-networks-chicago-nj/` |
| `https://yotta.com/data-centers/navi-mumbai-data-center-park/` | 404 | Same URL | `/dc/world/in/yotta-nm1-mumbai/` |

### Other unsuccessful responses

Access denials, rate limiting, connection errors and upstream failures require another check before treating these links as broken.

| Outbound target | HTTP chain | Final URL if redirected | Referring pages | Curl exit code |
| --- | --- | --- | --- | --- |
| `http://www.hlj.gov.cn/hlj/c107856/202208/c00_30491024.shtml` | 502 | Same URL | `/dc/world/cn/china-mobile-harbin/` |  |
| `http://www.hohhot.gov.cn/zt/hlgexq/xqdt/202111/t20211115_1025555.html` | No HTTP response | Unavailable | `/dc/world/cn/china-telecom-hohhot/` | curl 6 |
| `http://www.jiaxing.gov.cn/art/2021/6/15/art_1228913904_46497228.html` | No HTTP response | Unavailable | `/dc/world/cn/cainiao-jiaxing-hub/` | curl 28 |
| `http://www.orangepi.org/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-5-plus.html` | No HTTP response | Unavailable | `/devices/sbc/orangepi/orange-pi-5-plus/` | curl 28 |
| `http://www.yangquan.gov.cn/zxyq/yqyw/202304/t20230412_1523412.shtml` | No HTTP response | Unavailable | `/dc/world/cn/baidu-yangquan-ai/` | curl 6 |
| `https://ascenty.com/en/data-centers/paulinia/` | 403 | Same URL | `/dc/world/br/ascenty-paulinea-campinas/` |  |
| `https://ascenty.com/en/data-centers/santiago-chile/` | 403 | Same URL | `/dc/world/cl/ascenty-santiago/` |  |
| `https://blogs.oracle.com/cloud-infrastructure/post/oci-networking-sla` | 403 | Same URL | `/dc/world/estates/oracle-cloud-backbone/` |  |
| `https://business.kioxia.com/en-jp/ssd/enterprise-ssd/cm7-v.html` | No HTTP response | Unavailable | `/devices/drive/kioxia/cm7-v-32tb/` | curl 6 |
| `https://cloud.baidu.com/article/108920` | 503 | Same URL | `/dc/world/cn/baidu-yangquan-ai/` |  |
| `https://csrwire.com/press-release/how-alibaba-cloud-data-centers-will-reach-100-clean-energy-2030/` | 520 | Same URL | `/dc/world/cn/alibaba-zhangbei/` |  |
| `https://dl4jz3rbrsfum.cloudfront.net/documents/OR1500LCDRM2U_UM.pdf` | 403 | Same URL | `/devices/ups/cyberpower/or1500lcdrm2u/` |  |
| `https://dl4jz3rbrsfum.cloudfront.net/documents/PR1500RT2U_UM.pdf` | 403 | Same URL | `/devices/ups/cyberpower/pr1500rt2u/` |  |
| `https://download.qnap.com/Storage/TechnicalDocument/TS-464-UG-en.pdf` | 301 → 403 | `https://download.qnap.com/TechnicalDocument/TS-464-UG-en.pdf` | `/devices/nas/qnap/ts-464/` |  |
| `https://e-file.huawei.com/marketingcloud/pep/asset/20000001/Material/b0b253c4d5da4e05ba80a39e3dc65fd2/M3T1A669N1268492946326892689/Atlas%20800T%20A2%20%E8%AE%AD%E7%BB%83%E6%9C%8D%E5%8A%A1%E5%99%A8%20%E6%8A%80%E6%9C%AF%E7%99%BD%E7%9A%AE%E4%B9%A6%2016.pdf` | 403 | Same URL | `/devices/server/huawei/atlas-800t-a2/` |  |
| `https://e.huawei.com/cn/documents/products/computing/90b631ded60d42b09bedfc9b790f355b` | 403 | Same URL | `/devices/accelerator/huawei/ascend-910c/` |  |
| `https://e.huawei.com/cn/documents/products/computing/b0b253c4d5da4e05ba80a39e3dc65fd2` | 403 | Same URL | `/devices/accelerator/huawei/ascend-910b/` |  |
| `https://e.huawei.com/cn/documents/products/computing/c6e81925d3cf4673a44a687d03a0d6d7` | 403 | Same URL | `/devices/accelerator/huawei/ascend-910c/` |  |
| `https://e.huawei.com/cn/products/computing/ascend/atlas-800t-a2` | 403 | Same URL | `/devices/accelerator/huawei/ascend-910b/`, `/devices/server/huawei/atlas-800t-a2/` |  |
| `https://ecostruxureit.com/?p=11722` | 301 | `https://se.com/dcim?p=11722` | `/dc/compare/dc-sim-vs-enterprise-dcim-pricing/`, `/dc/compare/ecostruxure-it-alternative/` | curl 28 |
| `https://energynewsbeat.co/electrical-generation/who-pays-for-the-wires-data-centers-distant-power-and-the-transmission-bill-on-your-meter/` | 403 | Same URL | `/dc/resources/guides/data-center-power-line-disputes/` |  |
| `https://geeekpi.com/products/geeekpi-10-inch-8u-mini-rack` | No HTTP response | Unavailable | `/devices/rack/geeekpi/10-inch-8u/` | curl 6 |
| `https://images.nvidia.com/aem-dam/en-zz/Solutions/data-center/nvidia-ampere-architecture-whitepaper.pdf` | No HTTP response | Unavailable | `/devices/gpu/nvidia/a800-sxm4-80gb/` | curl 28 |
| `https://insidelines.pjm.com/pjm-proposes-new-rules-to-protect-grid-reliability-as-data-center-demand-grows/` | No HTTP response | Unavailable | `/dc/resources/guides/pjm-data-center-ride-through-rules-ferc/` | curl 92 |
| `https://khazna.ae/facilities/` | No HTTP response | Unavailable | `/dc/world/ae/khazna-abu-dhabi/` | curl 7 |
| `https://leonardo-supercomputer.cineca.eu/` | 403 | Same URL | `/dc/world/it/cineca-leonardo-bologna/` |  |
| `https://montrealgazette.com/business/local-business/data-centre-boom-in-greater-montreal-driven-by-hydro-power` | No HTTP response | Unavailable | `/dc/world/ca/vantage-qc2-montreal/` | curl 28 |
| `https://my.fike.com/_fike_docs/Fire_Suppression/Chemical_Agent/ECARO-25/Manuals/06-431.pdf` | No HTTP response | Unavailable | `/devices/fire-suppression/fike/ecaro-25/` | curl 28 |
| `https://mybroadband.co.za/news/broadband/428986-how-teraco-survives-eskom-load-shedding.html` | 403 | Same URL | `/dc/world/za/teraco-jb1-isando/` |  |
| `https://netrality.com/locations/60-hudson-st-new-york-ny/` | No HTTP response | Unavailable | `/dc/world/us/60-hudson-street-nyc/` | curl 92 |
| `https://odatanetworks.com/en/data-centers/sp01-santana-de-parnaiba/` | No HTTP response | Unavailable | `/dc/world/br/odata-sp01-santana/` | curl 6 |
| `https://richmond.com/business/local/henrico-mega-data-center-powers-cloud-and-subsea-cables/article_6c7d2422-9901-5764-9fbb-8e3d640fae41.html` | 429 | Same URL | `/dc/world/us/qts-richmond-mega/` |  |
| `https://richmond.com/business/local/microsoft-invests-billions-more-in-mecklenburg-county-data-center/article_89df1133-7221-5120-8041-002f23249111.html` | 429 | Same URL | `/dc/world/us/microsoft-boydton/` |  |
| `https://scaladatacenters.com/en/campuses/tambore-campus/` | No HTTP response | Unavailable | `/dc/world/br/scala-sp4-tambore/` | curl 92 |
| `https://support.hp.com/us-en/product/hp-elitedesk-800-g4-desktop-mini-pc/21353734/manuals` | No HTTP response | Unavailable | `/devices/mini-pc/hp/elitedesk-800-g4-mini/` | curl 92 |
| `https://support.huawei.com` | 403 | Same URL | `/devices/switch/huawei/cloudengine-ce6866/`, `/devices/switch/huawei/cloudengine-ce9860/` |  |
| `https://support.huawei.com/enterprise/en/doc/EDOC1100349801/97fc4510/physical-specifications` | 403 | Same URL | `/devices/server/huawei/atlas-800t-a2/` |  |
| `https://support.huawei.com/enterprise/en/doc/EDOC1100349801/b4c5dedc/psu-specifications` | 403 | Same URL | `/devices/server/huawei/atlas-800t-a2/` |  |
| `https://support.huawei.com/enterprise/en/doc/EDOC1100349801/cd591fd8/technical-specifications` | 403 | Same URL | `/devices/server/huawei/atlas-800t-a2/` |  |
| `https://support.huawei.com/enterprise/en/doc/EDOC1100349801/e97ea993/environmental-specifications` | 403 | Same URL | `/devices/server/huawei/atlas-800t-a2/` |  |
| `https://www.10086.cn/aboutus/news/announcement/hlj/index_details_32948.html` | 403 | Same URL | `/dc/world/cn/china-mobile-harbin/` |  |
| `https://www.akamai.com/company/facts-figures` | 403 | Same URL | `/dc/world/estates/akamai-edge-backbone/` |  |
| `https://www.akamai.com/our-thinking/edge-platform` | 403 | Same URL | `/dc/world/estates/akamai-edge-backbone/` |  |
| `https://www.alcf.anl.gov/aurora` | 403 | Same URL | `/dc/world/us/anl-aurora/` |  |
| `https://www.alizila.com/cainiao-network-digitizing-global-logistics/` | 403 | Same URL | `/dc/world/cn/cainiao-jiaxing-hub/` |  |
| `https://www.apc.com/salestools/JCHU-7ZAT7B/JCHU-7ZAT7B_R4_EN.pdf` | 403 | Same URL | `/devices/rack-pdu/apc/ap8841/`, `/devices/rack-pdu/apc/ap8959/` |  |
| `https://www.apc.com/salestools/JGTR-98P393/JGTR-98P393_R3_EN.pdf` | 403 | Same URL | `/devices/ups/apc/srt5krmxli/` |  |
| `https://www.apc.com/shop/us/en/products/APC-Back-UPS-1600VA-230V-AVR-IEC-Sockets/P-BX1600MI` | 403 | Same URL | `/devices/ups/apc/bx1600mi/` |  |
| `https://www.apc.com/shop/us/en/products/APC-Smart-UPS-1500VA-LCD-RM-2U-120V-with-SmartConnect/P-SMT1500RM2UC` | 403 | Same URL | `/devices/ups/apc/smt1500rm2u/` |  |
| `https://www.apc.com/shop/us/en/products/APC-Smart-UPS-C-1000VA-LCD-RM-2U-230V-with-SmartConnect/P-SMC1000I-2UC` | 403 | Same URL | `/devices/ups/apc/smc1000i-2uc/` |  |
| `https://www.apc.com/shop/us/en/products/APC-Smart-UPS-C-1500VA-LCD-RM-2U-120V-with-SmartConnect/P-SMC1500-2UC` | 403 | Same URL | `/devices/ups/apc/smc1500-2u/` |  |
| `https://www.apc.com/shop/us/en/products/APC-Smart-UPS-On-Line-10kVA-Rackmount-6U-230V-4x-C19-6x-C13-IEC-outlets-Network-Card-Extended-runtime-W-O-rail-kit/P-SRT10KRMXLI` | 403 | Same URL | `/devices/ups/apc/srt10krmxli/` |  |
| `https://www.apc.com/shop/us/en/products/InRow-RC-300mm-Chilled-Water-100-240V-50-60Hz/P-ACRC301S` | 403 | Same URL | `/devices/inrow/apc/inrow-acrc301s/` |  |
| `https://www.apc.com/shop/us/en/products/InRow-RD-300mm-Air-Cooled-200-240V-50-60Hz/P-ACRD100` | 403 | Same URL | `/devices/inrow/apc/inrow-acrd100/` |  |
| `https://www.apc.com/shop/us/en/products/NetShelter-SX-42U-600mm-x-1200mm-Deep-Enclosure-with-Sides-Black/P-AR3300` | 403 | Same URL | `/devices/rack/apc/netshelter-sx-ar3300/` |  |
| `https://www.apc.com/shop/us/en/products/Rack-PDU-Switched-1U-16A-208-230V-8-C13/P-AP7921B` | 403 | Same URL | `/devices/rack-pdu/apc/ap7921b/` |  |
| `https://www.apc.com/us/en/product/BR1500MS2/apc-backups-pro-1500va-sinewave-10-outlets-2-usb-charging-ports-120v/` | 403 | Same URL | `/devices/ups/apc/back-ups-pro-1500/` |  |
| `https://www.arabianbusiness.com/industries/technology/equinix-expands-dubai-data-centre-campus-414892` | 403 | Same URL | `/dc/world/ae/equinix-dx1-dubai/` |  |
| `https://www.arista.com/assets/data/pdf/Datasheets/7280R3-Datasheet.pdf` | 406 | Same URL | `/devices/switch/arista/7280r3-48yc8/` |  |
| `https://www.arista.com/assets/data/pdf/Datasheets/7800R3-Datasheet.pdf` | 406 | Same URL | `/devices/switch/arista/7800r3-chassis/` |  |
| `https://www.arista.com/en/support/toi/eos-4-24-1f/14545-7280r3-quick-start` | 406 | Same URL | `/devices/switch/arista/7280r3-48yc8/` |  |
| `https://www.bhphotovideo.com/c/product/1577771-REG/seagate_st16000ne000_16tb_ironwolf_pro_7200.html` | 403 | Same URL | `/devices/drive/seagate/ironwolf-pro-16tb/` |  |
| `https://www.bhphotovideo.com/c/product/1614741-REG/cyberpower_cp1500pfclcd_1500va_pfc_sinewave_ups.html` | 403 | Same URL | `/devices/ups/cyberpower/cp1500pfclcd/` |  |
| `https://www.bhphotovideo.com/c/product/1614742-REG/synology_rackstation_rs1221_8_bay.html` | 403 | Same URL | `/devices/nas/synology/rackstation-rs1221plus/` |  |
| `https://www.bhphotovideo.com/c/product/1628172-REG/qnap_ts_873a_8g_us_ts_873a_8_bay_nas_enclosure.html` | 403 | Same URL | `/devices/nas/qnap/ts-873a/` |  |
| `https://www.bhphotovideo.com/c/product/1634789-REG/pny_technologies_vcnrtxa4000_pb_nvidia_rtx_a4000_graphics.html` | 403 | Same URL | `/devices/gpu/nvidia/rtx-a4000/` |  |
| `https://www.bhphotovideo.com/c/product/1691232-REG/pny_technologies_vcnrtxa200012gb_pb_nvidia_rtx_a2000_12gb.html` | 403 | Same URL | `/devices/gpu/nvidia/rtx-a2000-12gb/` |  |
| `https://www.bhphotovideo.com/c/product/1729352-REG/asus_tuf_rtx4090_24g_gaming_tuf_gaming_geforce_rtx.html` | 403 | Same URL | `/devices/gpu/nvidia/geforce-rtx-4090/` |  |
| `https://www.bhphotovideo.com/c/product/1739281-REG/tp_link_er8411_omada_enterprise_multi_gigabit.html` | 403 | Same URL | `/devices/router/tplink/er8411/` |  |
| `https://www.bhphotovideo.com/c/product/1741009-REG/xfx_rx_79xmercb9_speedster_merc310_radeon_rx.html` | 403 | Same URL | `/devices/gpu/amd/radeon-rx-7900-xtx/` |  |
| `https://www.bhphotovideo.com/c/product/1758117-REG/intel_rnuc13anhi50001_nuc_13_pro_kit.html` | 403 | Same URL | `/devices/mini-pc/intel/nuc-13-pro/` |  |
| `https://www.bhphotovideo.com/c/product/1806322-REG/seagate_st24000nm002h_24tb_exos_x24_sata.html` | 403 | Same URL | `/devices/drive/seagate/exos-x24-24tb/` |  |
| `https://www.cbre.co.uk/press-releases/data-centre-capacity-pricing-in-europe-set-for-double-digit-growth-amid-supply-constraints` | 403 | Same URL | `/dc/resources/guides/data-center-colocation-pricing/` |  |
| `https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026` | 403 | Same URL | `/dc/resources/guides/data-center-colocation-pricing/` |  |
| `https://www.cbre.com/press-releases/silicon-valley-data-center-demand-continues-outpace-supply-causing-vacancy-fall-further-rents-rise` | 403 | Same URL | `/dc/resources/guides/data-center-colocation-pricing/` |  |
| `https://www.chinatelecom.com.cn/news/02/202203/t20220310_67554.html` | 412 | Same URL | `/dc/world/cn/china-telecom-hohhot/` |  |
| `https://www.chinatelecom.com.cn/news/02/202309/t20230918_71829.html` | 412 | Same URL | `/dc/world/cn/china-telecom-zhongwei/` |  |
| `https://www.chinaunicom.com.cn/news/202206/t20220615_78912.html` | No HTTP response | Unavailable | `/dc/world/cn/china-unicom-zhongwei/` | curl 35 |
| `https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c220-m7-rack-server-ds.html` | 403 | Same URL | `/devices/server/cisco/ucs-c220-m7/` |  |
| `https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c240-m6-rack-server-ds.html` | 403 | Same URL | `/devices/server/cisco/ucs-c240-m7/` |  |
| `https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c240-m7-rack-server-ds.html` | 403 | Same URL | `/devices/server/cisco/ucs-c240-m7/` |  |
| `https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/datasheet-c78-740707.html` | 403 | Same URL | `/devices/switch/cisco/nexus-9336c-fx2/` |  |
| `https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-93180yc-fx3-switch-ds.html` | 403 | Same URL | `/devices/switch/cisco/nexus-93180yc-fx3/` |  |
| `https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-9364d-gx2a-switch-ds.html` | 403 | Same URL | `/devices/switch/cisco/nexus-9364d-gx2a/` |  |
| `https://www.cisco.com/c/en/us/td/docs/dcn/hw/nx-os/nexus9000/9364d-gx2a/cisco-nexus-9364d-gx2a-nx-os-mode-switch-hardware-installation-guide/m_overview1.html` | 403 | Same URL | `/devices/switch/cisco/nexus-9364d-gx2a/` |  |
| `https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C220M7/install/b-c220-m7-installation-guide/m-overview.html` | 403 | Same URL | `/devices/server/cisco/ucs-c220-m7/` |  |
| `https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C220M7/install/b-c220-m7-installation-guide/m-specifications.html` | 403 | Same URL | `/devices/server/cisco/ucs-c220-m7/` |  |
| `https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C240M7/install/b-cisco-c240-m7-install/m-specifications.html` | 403 | Same URL | `/devices/server/cisco/ucs-c240-m7/` |  |
| `https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C240M7/install/b-cisco-c240-m7-install/m-system-overview.html` | 403 | Same URL | `/devices/server/cisco/ucs-c240-m7/` |  |
| `https://www.cisco.com/site/us/en/products/collateral/networking/switches/nexus-9000-series-switches/nexus-9300-gx2-series-fixed-switches-data-sheet.html` | 403 | Same URL | `/devices/switch/cisco/nexus-9364d-gx2a/` |  |
| `https://www.cummins.com/generators/c1500-d5e` | 307 → 403 | `https://www.cummins.com/pl-eu/generators/c1500-d5e` | `/devices/genset/cummins/c1500d5e/` |  |
| `https://www.cummins.com/generators/c2250-d5` | 307 → 403 | `https://www.cummins.com/pl-eu/generators/c2250-d5` | `/devices/genset/cummins/c2250d5/` |  |
| `https://www.datacenterdynamics.com/en/analysis/111-eighth-avenue-carrier-hotel-to-google-hq/` | 403 | Same URL | `/dc/world/us/111-eighth-avenue-nyc/` |  |
| `https://www.datacenterdynamics.com/en/analysis/stockholm-syndrome-turning-heat-into-money/` | 403 | Same URL | `/dc/world/se/stockholm-data-parks-kista/` |  |
| `https://www.datacenterdynamics.com/en/news/airtrunk-completes-syd1-expansion-taking-facility-130mw/` | 403 | Same URL | `/dc/world/au/airtrunk-syd1-huntingwood/` |  |
| `https://www.datacenterdynamics.com/en/news/airtrunk-opens-first-data-center-in-japan-a-300mw-campus-in-tokyo/` | 429 | Same URL | `/dc/world/jp/airtrunk-toj1-inzai/` |  |
| `https://www.datacenterdynamics.com/en/news/baidu-shows-off-energy-efficient-data-center-in-yangquan/` | 403 | Same URL | `/dc/world/cn/baidu-yangquan-ai/` |  |
| `https://www.datacenterdynamics.com/en/news/bridge-data-centres-opens-first-phase-of-110mw-campus-in-johor-malaysia/` | 403 | Same URL | `/dc/world/my/bridge-data-centres-johor/` |  |
| `https://www.datacenterdynamics.com/en/news/cerebras-and-g42-launch-condor-galaxy-1-ai-supercomputer-in-santa-clara/` | 403 | Same URL | `/dc/world/us/cerebras-condor-galaxy-santa-clara/` |  |
| `https://www.datacenterdynamics.com/en/news/coreweave-secures-new-capacity-in-texas-from-chirisa-technology-parks/` | 403 | Same URL | `/dc/world/us/coreweave-denton/` |  |
| `https://www.datacenterdynamics.com/en/news/crusoe-lancium-and-blue-owl-form-34bn-jv-for-12gw-data-center-in-abilene-texas/` | 403 | Same URL | `/dc/world/us/stargate-abilene/` |  |
| `https://www.datacenterdynamics.com/en/news/crusoe-to-develop-106mw-data-center-site-in-paraguay/` | 403 | Same URL | `/dc/resources/guides/crusoe-paraguay-data-center/` |  |
| `https://www.datacenterdynamics.com/en/news/data4-plans-massive-expansion-in-paris-marcoussis/` | 403 | Same URL | `/dc/world/fr/data4-marcoussis/` |  |
| `https://www.datacenterdynamics.com/en/news/ecodatacenter-starts-work-on-third-wooden-data-center-in-falun/` | 403 | Same URL | `/dc/world/se/ecodatacenter-falun/` |  |
| `https://www.datacenterdynamics.com/en/news/endeavour-partners-with-us-desalination-firm-trevi-to-turn-data-center-waste-heat-into-clean-water/` | 403 | Same URL | `/dc/resources/guides/data-center-waste-heat-recovery/` |  |
| `https://www.datacenterdynamics.com/en/news/equinix-expands-in-frankfurt/` | 403 | Same URL | `/dc/world/de/equinix-fr5-frankfurt/` |  |
| `https://www.datacenterdynamics.com/en/news/equinix-invests-singapore-cloud-expansion/` | 403 | Same URL | `/dc/world/sg/equinix-sg1-singapore/` |  |
| `https://www.datacenterdynamics.com/en/news/eunetworks-delivers-lowest-latency-between-london-and-frankfurt/` | 403 | Same URL | `/dc/world/estates/london-frankfurt-financial/` |  |
| `https://www.datacenterdynamics.com/en/news/european-commission-proposes-energy-and-water-efficiency-disclosure-rules-for-data-centers/` | 403 | Same URL | `/dc/resources/guides/data-center-waste-heat-recovery/` |  |
| `https://www.datacenterdynamics.com/en/news/facebook-opens-clonee-data-center-ireland/` | 403 | Same URL | `/dc/world/ie/meta-clonee/` |  |
| `https://www.datacenterdynamics.com/en/news/gds-opens-first-data-center-in-batam-indonesia/` | 403 | Same URL | `/dc/world/id/nongsa-digital-park-batam/` |  |
| `https://www.datacenterdynamics.com/en/news/google-ordered-to-suspend-site-work-at-two-data-centers-in-finland-following-tree-clearing-controversy/` | 403 | Same URL | `/dc/resources/guides/google-data-center-finland-halt/` |  |
| `https://www.datacenterdynamics.com/en/news/google-to-spend-another-1-billion-on-dutch-data-centers/` | 403 | Same URL | `/dc/world/nl/google-eemshaven/` |  |
| `https://www.datacenterdynamics.com/en/news/googles-curie-cable-is-ready-for-service/` | 403 | Same URL | `/dc/world/estates/curie/` |  |
| `https://www.datacenterdynamics.com/en/news/huawei-opens-third-data-center-in-guiyang-china/` | 403 | Same URL | `/dc/world/estates/huawei-cloud-backbone/` |  |
| `https://www.datacenterdynamics.com/en/news/interxion-opens-mrs3-marseille-data-center-in-wwii-submarine-base/` | 403 | Same URL | `/dc/world/fr/interxion-mrs3-marseille/` |  |
| `https://www.datacenterdynamics.com/en/news/kao-data-launches-klon-02-facility-in-harlow-uk/` | 403 | Same URL | `/dc/world/gb/kao-data-harlow/` |  |
| `https://www.datacenterdynamics.com/en/news/khazna-opens-first-data-center-in-masdar-city-abu-dhabi/` | 403 | Same URL | `/dc/world/ae/khazna-abu-dhabi/` |  |
| `https://www.datacenterdynamics.com/en/news/kraft-group-could-build-900mw-data-center-campus-in-sutton-massachusetts-investing-16-billion/` | 403 | Same URL | `/dc/resources/guides/kraft-group-sutton-data-center/` |  |
| `https://www.datacenterdynamics.com/en/news/lg-cns-wins-brill-award-for-busan-data-center/` | 403 | Same URL | `/dc/world/kr/lg-cns-busan/` |  |
| `https://www.datacenterdynamics.com/en/news/lumi-supercomputer-in-finland-officially-inaugurated/` | 403 | Same URL | `/dc/world/fi/csc-lumi-kajaani/` |  |
| `https://www.datacenterdynamics.com/en/news/naver-opens-gak-data-center-in-south-korea/` | 403 | Same URL | `/dc/world/kr/naver-gak-chuncheon/` |  |
| `https://www.datacenterdynamics.com/en/news/nextdc-opens-60mw-m2-data-center-in-melbourne/` | 403 | Same URL | `/dc/world/au/nextdc-m2-melbourne/` |  |
| `https://www.datacenterdynamics.com/en/news/norways-lefdal-mine-data-center-to-expand/` | 403 | Same URL | `/dc/world/no/lefdal-mine/` |  |
| `https://www.datacenterdynamics.com/en/news/ntt-opens-fifth-tokyo-data-center/` | 403 | Same URL | `/dc/world/jp/ntt-shinagawa-tokyo/` |  |
| `https://www.datacenterdynamics.com/en/news/raxio-opens-ugandas-first-tier-iii-data-center/` | 403 | Same URL | `/dc/world/ug/raxio-kampala/` |  |
| `https://www.datacenterdynamics.com/en/news/reliance-announces-plans-for-gigawatt-scale-ai-data-center-in-gujarat-india/` | 403 | Same URL | `/dc/world/in/reliance-jamnagar-ai/` |  |
| `https://www.datacenterdynamics.com/en/news/sea-me-we-6-cable-lands-in-france/` | 403 | Same URL | `/dc/world/estates/sea-me-we-6/` |  |
| `https://www.datacenterdynamics.com/en/news/spacexai-launching-two-additional-data-center-campuses-in-mississippi-to-further-expand-colossus-2/` | 403 | Same URL | `/dc/resources/guides/xai-mississippi-data-center-turbines/` |  |
| `https://www.datacenterdynamics.com/en/news/start-campus-switches-on-sin01-first-building-of-12gw-sines-facility-in-portugal/` | 403 | Same URL | `/dc/world/pt/start-campus-sines/` |  |
| `https://www.datacenterdynamics.com/en/news/stt-gdc-secures-green-mark-platinum-for-singapore-data-centers/` | 403 | Same URL | `/dc/world/sg/stt-tai-seng-singapore/` |  |
| `https://www.datacenterdynamics.com/en/news/sunevision-powers-up-mega-i-with-substation-upgrade/` | 403 | Same URL | `/dc/world/hk/sunevision-mega-i/` |  |
| `https://www.datacenterdynamics.com/en/news/teraco-opens-first-phase-of-jb4-data-center-in-johannesburg-south-africa/` | 403 | Same URL | `/dc/world/za/teraco-jb4-bredell/` |  |
| `https://www.datacenterdynamics.com/en/news/vantage-completes-first-phase-of-third-montreal-facility/` | 403 | Same URL | `/dc/world/ca/vantage-qc2-montreal/` |  |
| `https://www.datacenterdynamics.com/en/news/verne-global-expands-icelandic-campus-again/` | 403 | Same URL | `/dc/world/is/verne-global-keflavik/` |  |
| `https://www.datacenterdynamics.com/en/news/xai-brings-100000-h100-colossus-supercomputer-online-in-memphis/` | 403 | Same URL | `/dc/world/us/xai-colossus-memphis/` |  |
| `https://www.datacenterdynamics.com/en/news/xai-confirms-new-data-center-in-mississippi-elon-musk-pledges-20bn-investment-in-state/` | 403 | Same URL | `/dc/resources/guides/xai-mississippi-data-center-turbines/` |  |
| `https://www.datacenterdynamics.com/en/news/yandex-m%C3%A4nts%C3%A4l%C3%A4-data-center-heats-finnish-homes/` | 403 | Same URL | `/dc/world/fi/nebius-mantsala/` |  |
| `https://www.datacenterdynamics.com/es/noticias/aligned-data-centers-completa-la-adquisici%C3%B3n-de-odata/` | 403 | Same URL | `/dc/world/br/odata-sp01-santana/` |  |
| `https://www.datacenterdynamics.com/es/noticias/ascenty-inaugura-el-segundo-centro-de-datos-en-su-campus-de-paulinia/` | 403 | Same URL | `/dc/world/br/ascenty-paulinea-campinas/` |  |
| `https://www.datacenterdynamics.com/es/noticias/ascenty-inaugura-su-segundo-centro-de-datos-en-chile/` | 403 | Same URL | `/dc/world/cl/ascenty-santiago/` |  |
| `https://www.datacenterdynamics.com/es/noticias/google-celebra-los-cinco-a%C3%B1os-de-su-datacenter-en-chile/` | 403 | Same URL | `/dc/world/cl/google-quilicura/` |  |
| `https://www.datacenterdynamics.com/es/noticias/microsoft-inaugura-oficialmente-su-regi%C3%B3n-cloud-mexico-central-en-quer%C3%A9taro/` | 429 | Same URL | `/dc/world/mx/microsoft-queretaro/` |  |
| `https://www.datacenterdynamics.com/es/noticias/scala-data-centers-inaugura-el-mayor-data-center-vertical-de-am%C3%A9rica-latina/` | 403 | Same URL | `/dc/world/br/scala-sp4-tambore/` |  |
| `https://www.dell.com/en-us/dt/storage/powervault-me5.htm` | 403 | Same URL | `/devices/storage/dell/powervault-me5084/` |  |
| `https://www.dell.com/support/manuals/en-au/optiplex-7010-micro/optiplex-micro-7010-owners-manual/external-ports-and-slots?guid=guid-4c4cc1ba-66a4-45f0-8dfc-6013a624ddc0&lang=en-us` | 403 | Same URL | `/devices/mini-pc/dell/optiplex-7010-micro/` |  |
| `https://www.dell.com/support/manuals/en-au/optiplex-7010-micro/optiplex-micro-7010-owners-manual/memory?guid=guid-e9d2ea83-38a4-431d-803c-96d63c1dbc34&lang=en-us` | 403 | Same URL | `/devices/mini-pc/dell/optiplex-7010-micro/` |  |
| `https://www.dell.com/support/manuals/en-ca/networking-s5248f-on/s5200-on_install_pub/power-supplies?guid=guid-3027a575-3800-4d15-b96a-bb328319f656&lang=en-us` | 403 | Same URL | `/devices/switch/dell/s5248f-on/` |  |
| `https://www.dell.com/support/manuals/en-nz/networking-s5232f-on/s5200-on_install_pub/fans?guid=guid-e31cf0ff-66d2-49d4-a5b9-62cdf0553388&lang=en-us` | 403 | Same URL | `/devices/switch/dell/s5248f-on/` |  |
| `https://www.dell.com/support/manuals/en-us/networking-s5248f-on/s5200f-on_setup_pub/unpack?guid=guid-5c2c1b56-76a2-43d2-85c8-992187c0d202&lang=en-us` | 403 | Same URL | `/devices/switch/dell/s5248f-on/` |  |
| `https://www.dell.com/support/manuals/en-us/optiplex-7010-micro/opti_7010_micro_ug/` | 403 | Same URL | `/devices/mini-pc/dell/optiplex-7010-micro/` |  |
| `https://www.dell.com/support/manuals/en-us/optiplex-7010-plus-micro/optiplex-micro-plus-7010-owners-manual/memory?guid=guid-e9d2ea83-38a4-431d-803c-96d63c1dbc34&lang=en-us` | 403 | Same URL | `/devices/mini-pc/dell/optiplex-7010-micro/` |  |
| `https://www.dell.com/support/manuals/en-us/optiplex-7060-desktop/opti7060_micro_service_manual/` | 403 | Same URL | `/devices/mini-pc/dell/optiplex-7060-micro/` |  |
| `https://www.dell.com/support/manuals/en-us/optiplex-7070-desktop/opti7070_micro_service_manual/` | 403 | Same URL | `/devices/mini-pc/dell/optiplex-7070-micro/` |  |
| `https://www.dell.com/support/manuals/en-us/poweredge-r750/per750_ism_pub/power-supply-units?guid=guid-3d8b3c9b-6b05-4c07-a3f7-920d3f82a7a4` | 403 | Same URL | `/devices/psu/dell/1400w-titanium/`, `/devices/psu/dell/2400w-platinum/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/networking/technical-support/dell-emc-powerswitch-s5200f-series-spec-sheet.pdf` | 403 | Same URL | `/devices/switch/dell/s5248f-on/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/networking/technical-support/dell-powerswitch-z9432f-on-spec-sheet.pdf` | 403 | Same URL | `/devices/switch/dell/z9432f-on/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/networking/technical-support/nvidia-spectrum-sn5600-datasheet.pdf` | 403 | Same URL | `/devices/switch/nvidia/spectrum-sn5600/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/dell-emc-poweredge-r750-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r750/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r660-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r660/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r660-technical-guide.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r660/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r6715-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r6715/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r6715-technical-guide.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r6715/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r760-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r760/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r760-technical-guide.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r760/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r7625-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r7625/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r7625-technical-guide.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r7625/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r7725-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r7725/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-r7725-technical-guide.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-r7725/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-xe9680-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-xe9680/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-xe9680-technical-guide.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-xe9680/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-xe9680l-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-xe9680l/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-xe9680l-technical-guide.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-xe9680l/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-xe9712-spec-sheet.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-xe9712-gb300/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/poweredge-xe9712-technical-guide.pdf` | 403 | Same URL | `/devices/server/dell/poweredge-xe9712-gb300/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/storage/technical-support/powerstore-500-spec-sheet.pdf` | 403 | Same URL | `/devices/storage/dell/powerstore-500t/` |  |
| `https://www.delltechnologies.com/asset/en-us/products/storage/technical-support/powervault-me5-owners-manual.pdf` | 403 | Same URL | `/devices/storage/dell/powervault-me5084/` |  |
| `https://www.eaton.com` | 403 | Same URL | `/devices/ups/eaton/5p-1550ir/`, `/devices/ups/eaton/93pm/` |  |
| `https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-3s-ups/eaton-3s-ups-datasheet.pdf` | 403 | Same URL | `/devices/ups/eaton/3s-700/` |  |
| `https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-5p-ups/eaton-5p-ups-datasheet.pdf` | 403 | Same URL | `/devices/ups/eaton/5p-1550ir/` |  |
| `https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-5px-ups/eaton-5px-user-guide.pdf` | 403 | Same URL | `/devices/ups/eaton/5px-1500rt/` |  |
| `https://www.eaton.com/us/en-us/skuPage.3S700B.html` | 403 | Same URL | `/devices/ups/eaton/3s-700/` |  |
| `https://www.eaton.com/us/en-us/skuPage.5PX1500RT.html` | 403 | Same URL | `/devices/ups/eaton/5px-1500rt/` |  |
| `https://www.eaton.com/us/en-us/skuPage.9PX6KIRT3U.html` | 403 | Same URL | `/devices/ups/eaton/9px-6000irt3u/` |  |
| `https://www.euronews.com/2026/10/07/finland-orders-pause-on-google-ai-data-centre-over-environmental-concerns` | 406 | Same URL | `/dc/resources/guides/google-data-center-finland-halt/` |  |
| `https://www.fidelity.com/about-fidelity/our-company` | 403 | Same URL | `/dc/world/estates/fidelity-dr-pair/` |  |
| `https://www.finextra.com/newsarticle/26027/eunetworks-launches-ultra-low-latency-route-between-london-and-frankfurt` | 403 | Same URL | `/dc/world/estates/london-frankfurt-financial/` |  |
| `https://www.ft.com/content/38076646-6dae-11e8-92d3-6c13e5c92914` | 403 | Same URL | `/dc/world/gb/equinix-ld4-slough/` |  |
| `https://www.gansu.gov.cn/gsszf/c100002/202311/2765322.shtml` | 412 | Same URL | `/dc/world/cn/gansu-qingyang-hub/` |  |
| `https://www.geant.org/Resources/Documents/GEANT_Brochure_EuroHPC.pdf` | 403 | Same URL | `/dc/world/estates/eurohpc-geant-network/` |  |
| `https://www.geekwire.com/2015/amazon-heats-seattle-headquarters-with-recycled-energy-from-nearby-data-center/` | 403 | Same URL | `/dc/world/us/westin-building-seattle/` |  |
| `https://www.gigabyte.com/Enterprise/GPU-Server/G593-SD0-AAX1` | 403 | Same URL | `/devices/server/gigabyte/g593-sd0/` |  |
| `https://www.globenewswire.com/news-release/2026/10/28/3390398/28124/en/oceania-data-center-market-existing-and-upcoming-facilities-capacity-and-colocation-pricing-2026-2031-pipeline-tops-10-gw-as-australia-drives-investment.html` | 403 | Same URL | `/dc/resources/guides/data-center-colocation-pricing/` |  |
| `https://www.hp.com/us-en/shop/pdp/hp-elitedesk-800-g9-desktop-mini-pc` | No HTTP response | Unavailable | `/devices/mini-pc/hp/elitedesk-800-g9-mini/` | curl 92 |
| `https://www.hpcwire.com/2022/10/12/doe-unveils-esnet6-network-for-the-exascale-era/` | 403 | Same URL | `/dc/world/estates/us-doe-esnet/` |  |
| `https://www.hpe.com` | No HTTP response | Unavailable | `/devices/server/hpe/proliant-microserver-gen10-plus/` | curl 92 |
| `https://www.hpe.com/psnow/doc/c04346217.pdf` | No HTTP response | Unavailable | `/devices/psu/hpe/1600w-flex-slot-platinum/`, `/devices/psu/hpe/800w-flex-slot-titanium/` | curl 92 |
| `https://www.hpe.com/us/en/collaterals/collateral.a00073551enw.html` | No HTTP response | Unavailable | `/devices/server/hpe/proliant-dl380-gen12/` | curl 92 |
| `https://www.hpe.com/us/en/collaterals/collateral.a50004292enw.html` | No HTTP response | Unavailable | `/devices/server/hpe/cray-xd670/` | curl 92 |
| `https://www.hpe.com/us/en/collaterals/collateral.a50004300enw.html` | No HTTP response | Unavailable | `/devices/server/hpe/proliant-dl385-gen11/` | curl 92 |
| `https://www.hpe.com/us/en/collaterals/collateral.a50004306enw.html` | No HTTP response | Unavailable | `/devices/server/hpe/proliant-dl360-gen11/` | curl 92 |
| `https://www.hpe.com/us/en/collaterals/collateral.a50004307enw.html` | No HTTP response | Unavailable | `/devices/server/hpe/proliant-dl380-gen11/` | curl 92 |
| `https://www.hpe.com/us/en/collaterals/collateral.a50004309enw.html` | No HTTP response | Unavailable | `/devices/server/hpe/proliant-dl380a-gen11/` | curl 92 |
| `https://www.independent.ie/business/technology/inside-facebooks-massive-clonee-data-centre-37299104.html` | 403 | Same URL | `/dc/world/ie/meta-clonee/` |  |
| `https://www.intel.com` | 403 | Same URL | `/devices/mini-pc/intel/nuc-12-pro/` |  |
| `https://www.intel.com/content/dam/support/us/en/documents/intel-nuc/NUC12WS_TechProdSpec.pdf` | 403 | Same URL | `/devices/mini-pc/intel/nuc-12-pro/` |  |
| `https://www.intel.com/content/dam/support/us/en/documents/intel-nuc/NUC13AN_TechProdSpec.pdf` | 403 | Same URL | `/devices/mini-pc/intel/nuc-13-pro/` |  |
| `https://www.intel.com/content/www/us/en/newsroom/news/vision-2024-gaudi-3-ai-accelerator.html` | 403 | Same URL | `/devices/accelerator/intel/gaudi-3-pcie/`, `/devices/accelerator/intel/gaudi-3/` |  |
| `https://www.intel.com/content/www/us/en/processors/xeon/4th-gen-xeon-scalable-processors-brief.html` | 403 | Same URL | `/devices/cpu/intel/xeon-platinum-8480plus/` |  |
| `https://www.intel.com/content/www/us/en/processors/xeon/xeon-6-processors-brief.html` | 403 | Same URL | `/devices/cpu/intel/xeon-6780e/` |  |
| `https://www.intel.com/content/www/us/en/products/docs/processors/xeon/5th-gen-xeon-scalable-processors-brief.html` | 403 | Same URL | `/devices/cpu/intel/xeon-platinum-8592plus/` |  |
| `https://www.intel.com/content/www/us/en/products/sku/232384/intel-xeon-platinum-8480-processor-105m-cache-2-00-ghz/specifications.html` | 403 | Same URL | `/devices/cpu/intel/xeon-platinum-8480plus/` |  |
| `https://www.intel.com/content/www/us/en/products/sku/236854/intel-xeon-platinum-8592-processor-320m-cache-1-90-ghz/specifications.html` | 403 | Same URL | `/devices/cpu/intel/xeon-platinum-8592plus/` |  |
| `https://www.intel.com/content/www/us/en/products/sku/240402/intel-xeon-6780e-processor-108m-cache-2-20-ghz/specifications.html` | 403 | Same URL | `/devices/cpu/intel/xeon-6780e/` |  |
| `https://www.intel.com/content/www/us/en/support/articles/000005636/intel-nuc.html` | 403 | Same URL | `/devices/mini-pc/intel/nuc-12-pro/`, `/devices/mini-pc/intel/nuc-13-pro/` |  |
| `https://www.jornaldenegocios.pt/empresas/detalhe/start-campus-inicia-operacoes-do-primeiro-edificio-do-mega-data-center-em-sines` | 302 → 404 | `https://www.jornaldenegocios.pt/error/404?url=/empresas/detalhe/start-campus-inicia-operacoes-do-primeiro-edificio-do-mega-data-center-em-sines` | `/dc/world/pt/start-campus-sines/` | curl 56 |
| `https://www.juniper.net/content/dam/www/assets/v1/us/en/products/switches/qfx-series/datasheets/1000627-en.pdf` | 404 | Same URL | `/devices/switch/juniper/qfx5120-48y/` | curl 28 |
| `https://www.juniper.net/content/dam/www/assets/v1/us/en/products/switches/qfx-series/datasheets/1000659-en.pdf` | 404 | Same URL | `/devices/switch/juniper/qfx5220-32cd/` | curl 28 |
| `https://www.juniper.net/content/dam/www/assets/v1/us/en/sheets/data-sheets/qfx5130.pdf` | 404 | Same URL | `/devices/switch/juniper/qfx5130-32cd/` | curl 28 |
| `https://www.kiddefiresystems.com/en/us/products/clean-agent-systems/novec-1230-systems/` | No HTTP response | Unavailable | `/devices/fire-suppression/kidde/novec-1230-system/` | curl 6 |
| `https://www.lemonde.fr/economie/article/2013/02/08/ovh-ouvre-a-gravelines-le-plus-grand-centre-de-donnees-d-europe_1829037_3234.html` | 402 | Same URL | `/dc/world/fr/ovh-gravelines/` |  |
| `https://www.lenovo.com/us/en/p/accessories-and-software/servers/servers-power-supplies/4p57a12649` | 403 | Same URL | `/devices/psu/lenovo/1800w-titanium-crps/` |  |
| `https://www.lenovo.com/us/en/p/desktops/thinkcentre/m-series-tiny/thinkcentre-m90q-gen-4-tiny-(intel)/len102c0029` | 403 | Same URL | `/devices/mini-pc/lenovo/thinkcentre-m90q-tiny/` |  |
| `https://www.lesechos.fr/industrie-services/immobilier-btp/data4-investit-massivement-dans-son-campus-de-marcoussis-1941235` | 403 | Same URL | `/dc/world/fr/data4-marcoussis/` |  |
| `https://www.loudountimes.com/business/compass-datacenters-expands-footprint-in-ashburn/article_79951cb2-20c1-11eb-a521-b3bcf076ad06.html` | 429 | Same URL | `/dc/world/us/compass-loudoun-ashburn/` |  |
| `https://www.mainone.net/data-center/` | 403 | Same URL | `/dc/world/ng/mdxi-appolonia-lekki/` |  |
| `https://www.mlive.com/business/west-michigan/2017/05/inside_the_switch_pyramid_data.html` | 403 | Same URL | `/dc/world/us/switch-pyramid-grand-rapids/` |  |
| `https://www.monitor.co.ug/uganda/business/technology/raxio-opens-shs55b-tier-iii-data-centre-3414966` | 403 | Same URL | `/dc/world/ug/raxio-kampala/` |  |
| `https://www.netapp.com/media/7828-ds-3582.pdf` | 403 | Same URL | `/devices/storage/netapp/aff-a400/`, `/devices/storage/netapp/aff-a800/` |  |
| `https://www.newegg.com/kioxia-exceria-pro-2tb/p/0D9-00A2-00049` | 403 | Same URL | `/devices/drive/kioxia/exceria-pro-2tb/` |  |
| `https://www.newegg.com/p/N82E16814137817` | 403 | Same URL | `/devices/gpu/nvidia/geforce-rtx-4060-ti-16gb/` |  |
| `https://www.newegg.com/seagate-exos-x20-st20000nm007d-20tb/p/N82E16822185011` | 403 | Same URL | `/devices/drive/seagate/exos-x20-20tb/` |  |
| `https://www.newegg.com/western-digital-ultrastar-dc-hc560-wuh722020ale6l4-20tb/p/N82E16822234493` | 403 | Same URL | `/devices/drive/wd/ultrastar-dc-hc560-20tb/` |  |
| `https://www.nytimes.com/2010/12/23/nyregion/23google.html` | 403 | Same URL | `/dc/world/us/111-eighth-avenue-nyc/` |  |
| `https://www.nytimes.com/2012/11/08/nyregion/at-60-hudson-street-a-bucket-brigade-keeps-a-telecom-hub-running.html` | 403 | Same URL | `/dc/world/us/60-hudson-street-nyc/` |  |
| `https://www.oregonlive.com/silicon-forest/2021/11/google-plans-new-600-million-data-center-in-the-dalles.html` | 403 | Same URL | `/dc/world/us/google-the-dalles/` |  |
| `https://www.peacecable.com/` | No HTTP response | Unavailable | `/dc/world/estates/peace-cable/` | curl 28 |
| `https://www.provantage.com/amd-100-000000789~7AMDD322.htm` | 403 | Same URL | `/devices/cpu/amd/epyc-9654/` |  |
| `https://www.provantage.com/amd-100-000001234~7AMDD345.htm` | 403 | Same URL | `/devices/cpu/amd/epyc-9754/` |  |
| `https://www.provantage.com/kioxia-kcmy1vug3t20~7KIOX021.htm` | 403 | Same URL | `/devices/drive/kioxia/cm7-v-32tb/` |  |
| `https://www.providencejournal.com/story/news/2008/04/25/fidelity-investments-completes-smithfield-data-center/35165922007/` | 402 | Same URL | `/dc/world/estates/fidelity-dr-pair/` |  |
| `https://www.raspberrypi.com` | 403 | Same URL | `/devices/sbc/raspberrypi/compute-module-5-io/` |  |
| `https://www.raspberrypi.com/products/raspberry-pi-4-model-b/` | 403 | Same URL | `/devices/sbc/raspberrypi/raspberry-pi-4b/` |  |
| `https://www.raspberrypi.com/products/raspberry-pi-5/` | 403 | Same URL | `/devices/sbc/raspberrypi/raspberry-pi-5/` |  |
| `https://www.reuters.com/technology/apple-opens-first-data-centre-china-store-local-users-data-2021-05-25/` | 401 | Same URL | `/dc/world/cn/apple-icloud-guian/` |  |
| `https://www.reuters.com/technology/denmark-nvidia-build-ai-supercomputer-healthcare-life-sciences-2024-03-18/` | 401 | Same URL | `/dc/world/dk/gefion-dcai-copenhagen/` |  |
| `https://www.reuters.com/technology/indias-yotta-orders-500-mln-more-nvidia-ai-chips-2024-01-11/` | 401 | Same URL | `/dc/world/in/yotta-nm1-mumbai/` |  |
| `https://www.reuters.com/technology/malaysias-johor-emerges-southeast-asias-hottest-data-centre-hub-2024-06-25/` | 401 | Same URL | `/dc/world/my/bridge-data-centres-johor/` |  |
| `https://www.reuters.com/technology/microsoft-invest-33-bln-wisconsin-ai-data-center-white-house-says-2024-05-08/` | 401 | Same URL | `/dc/world/us/microsoft-fairwater-racine/` |  |
| `https://www.reuters.com/technology/reliance-plans-build-gigawatt-scale-ai-data-centres-jamnagar-2024-08-29/` | 401 | Same URL | `/dc/world/in/reliance-jamnagar-ai/` |  |
| `https://www.reviewjournal.com/business/switch-powers-up-massive-las-vegas-data-center-campus/` | 403 | Same URL | `/dc/world/us/supernap-las-vegas/` |  |
| `https://www.scmp.com/tech/big-tech/article/2148386/inside-tencents-new-cave-datacenter-southwest-china` | 403 | Same URL | `/dc/world/cn/tencent-qixing-guizhou/` |  |
| `https://www.scmp.com/tech/big-tech/article/3160897/huawei-unveils-huge-guiyang-cloud-hub-it-pivots-enterprise-services` | 403 | Same URL | `/dc/world/cn/huawei-guian-cloud/`, `/dc/world/estates/huawei-cloud-backbone/` |  |
| `https://www.se.com` | 403 | Same URL | `/devices/ups/apc/smc1500-2u/`, `/devices/ups/apc/smt1500rm2u/`, `/devices/ups/schneider/galaxy-vs/` |  |
| `https://www.se.com/us/en/product-range/61829-uniflair-chilled-water/` | 403 | Same URL | `/devices/crah/schneider/uniflair-mbc/` |  |
| `https://www.se.com/us/en/product/AP8841/apc-rack-pdu-2g-metered-zerou-30a-200-208v-24-c13-and-6-c19/` | 403 | Same URL | `/devices/rack-pdu/apc/ap8841/` |  |
| `https://www.se.com/us/en/product/AP8959/apc-rack-pdu-2g-switched-zerou-20a-208v-16a-230v-21-c13-and-3-c19-iec309-cord/` | 403 | Same URL | `/devices/rack-pdu/apc/ap8959/` |  |
| `https://www.se.com/us/en/product/BR1500MS2/apc-backups-pro-1500va-900w-tower-120v-10x-nema-515r-outlets-avr-usb-type-a-%2B-c-ports-lcd-user-replaceable-battery/` | 403 | Same URL | `/devices/ups/apc/back-ups-pro-1500/` |  |
| `https://www.se.com/ww/en/product/BX1600MI/apc-backups-1600va-230v-avr-4-iec-outlets/` | 403 | Same URL | `/devices/ups/apc/bx1600mi/` |  |
| `https://www.se.com/ww/en/product/SRT5KRMXLI/apc-smartups-online-5000va-rackmount-3u-230v-6x-c13-4x-c19-iec-outlets-network-card-extended-runtime-w-rail-kit/` | 403 | Same URL | `/devices/ups/apc/srt5krmxli/` |  |
| `https://www.sec.gov/Archives/edgar/data/0001297996/000110465926120212/dlr-ex99d1.htm` | 403 | Same URL | `/dc/resources/guides/data-center-colocation-pricing/` |  |
| `https://www.sec.gov/Archives/edgar/data/1577552/000110465925062815/tm2519164d1_ex99-2.pdf` | 403 | Same URL | `/dc/world/cn/alibaba-zhangbei/` |  |
| `https://www.sec.gov/Archives/edgar/data/1710583/000119312522298966/d356989dex991.htm` | 403 | Same URL | `/dc/world/us/switch-citadel/` |  |
| `https://www.sec.gov/Archives/edgar/data/1710583/000171058322000009/swch-20211231.htm` | 403 | Same URL | `/dc/world/us/switch-citadel/` |  |
| `https://www.startech.com/en-us/server-management/4postrack25u` | 403 | Same URL | `/devices/rack/startech/4postrack25u/` |  |
| `https://www.startech.com/en-us/server-management/4postrack42` | 403 | Same URL | `/devices/rack/startech/4postrack42/` |  |
| `https://www.submarinenetworks.com/en/systems/asia-europe-africa/peace` | No HTTP response | Unavailable | `/dc/world/estates/peace-cable/` | curl 92 |
| `https://www.submarinenetworks.com/en/systems/euro-africa/equiano` | No HTTP response | Unavailable | `/dc/world/estates/equiano/` | curl 92 |
| `https://www.submarinenetworks.com/en/systems/euro-africa/equiano/equiano-cable-lands-in-namibia/` | No HTTP response | Unavailable | `/dc/world/estates/equiano/` | curl 92 |
| `https://www.submarinenetworks.com/en/systems/euro-africa/equiano/equiano-cable-lands-in-sesimbra-portugal` | No HTTP response | Unavailable | `/dc/world/estates/equiano/` | curl 92 |
| `https://www.submarinenetworks.com/en/systems/euro-africa/equiano/equiano-subsea-cable-lands-in-lagos-nigeria` | No HTTP response | Unavailable | `/dc/world/estates/equiano/` | curl 92 |
| `https://www.submarinenetworks.com/en/systems/euro-africa/equiano/equiano-subsea-cable-lands-in-south-africa` | No HTTP response | Unavailable | `/dc/world/estates/equiano/` | curl 92 |
| `https://www.submarinenetworks.com/en/systems/euro-africa/equiano/equiano-subsea-cable-lands-in-togo-first-stop-in-africa` | No HTTP response | Unavailable | `/dc/world/estates/equiano/` | curl 92 |
| `https://www.submarinenetworks.com/en/systems/euro-africa/equiano/paratus-lights-up-equiano-cable-system-in-namibia` | No HTTP response | Unavailable | `/dc/world/estates/equiano/` | curl 92 |
| `https://www.submarinenetworks.com/en/systems/euro-africa/equiano/wiocc-builds-new-cable-landing-station-in-lagos-for-google-s-equiano-cable` | No HTTP response | Unavailable | `/dc/world/estates/equiano/` | curl 92 |
| `https://www.supermicro.com` | 403 | Same URL | `/devices/server/supermicro/sys-1029p-wtr/`, `/devices/server/supermicro/sys-2029p-c1r/`, `/devices/server/supermicro/sys-5018d-fn4t/`, `/devices/server/supermicro/sys-5019d-fn8tp/` |  |
| `https://www.supermicro.com/en/products/chassis/4U/847/SC847E1C-R1K28JBOD` | 403 | Same URL | `/devices/storage/supermicro/cse-847-jbod/` |  |
| `https://www.supermicro.com/en/products/system/1U/1029/SYS-1029P-WTR.php` | 403 | Same URL | `/devices/server/supermicro/sys-1029p-wtr/` |  |
| `https://www.supermicro.com/en/products/system/1U/5018/SYS-5018D-FN4T.php` | 403 | Same URL | `/devices/server/supermicro/sys-5018d-fn4t/` |  |
| `https://www.supermicro.com/en/products/system/1U/5019/SYS-5019D-FN8TP.php` | 403 | Same URL | `/devices/server/supermicro/sys-5019d-fn8tp/` |  |
| `https://www.supermicro.com/en/products/system/2U/2029/SYS-2029P-C1R.php` | 403 | Same URL | `/devices/server/supermicro/sys-2029p-c1r/` |  |
| `https://www.supermicro.com/en/products/system/4U/6049/SSG-6049P-E1CR60L.cfm` | 403 | Same URL | `/devices/storage/supermicro/ssg-6049p-e1cr60l/` |  |
| `https://www.supermicro.com/en/products/system/gpu/8u/as-8125gs-tnhr` | 403 | Same URL | `/devices/server/supermicro/as-8125gs-tnhr/` |  |
| `https://www.supermicro.com/en/products/system/gpu/8u/sys-821ge-tnhr` | 403 | Same URL | `/devices/server/supermicro/sys-821ge-tnhr/` |  |
| `https://www.supermicro.com/en/products/system/hyper/2u/sys-221h-tnr` | 403 | Same URL | `/devices/server/supermicro/sys-221h-tnr/` |  |
| `https://www.telecomreview.com/articles/reports-and-coverage/6789-center3-strengthening-saudi-arabia-s-digital-backbone` | 403 | Same URL | `/dc/world/sa/center3-riyadh/` |  |
| `https://www.thegreengrid.org/resources/glossary/W` | 503 | Same URL | `/dc/resources/guides/data-center-waste-heat-recovery/` |  |
| `https://www.vanguardngr.com/2022/04/equinix-closes-deal-on-mainone-expansion-to-boost-african-operations/` | 403 | Same URL | `/dc/world/ng/mdxi-appolonia-lekki/` |  |
| `https://www.vertiv.com/en-us/products-catalog/critical-power/uninterruptible-power-supplies-ups/liebert-apm-ups-30-150kw/` | 403 | Same URL | `/devices/ups/vertiv/liebert-apm-150kw/` |  |
| `https://www.vertiv.com/en-us/products-catalog/facilities-enclosures-racks/integrated-solutions/vertiv-vr-rack/` | 403 | Same URL | `/devices/rack/vertiv/vr-rack-42u/` |  |
| `https://www.vertiv.com/en-us/products-catalog/thermal-management/data-center-cooling/liebert-dse-pumped-refrigerant-economization-system/` | 403 | Same URL | `/devices/crah/vertiv/liebert-dse/` |  |
| `https://www.vertiv.com/en-us/products-catalog/thermal-management/liquid-cooling/liebert-xdu-liquid-cooling-system/` | 403 | Same URL | `/devices/cdu/vertiv/liebert-xdu450/` |  |
| `https://www.vertiv.com/en-us/products-catalog/thermal-management/room-cooling/liebert-cw-chilled-water-cooling-system/` | 403 | Same URL | `/devices/crah/vertiv/liebert-cw/` |  |
| `https://www.washingtonpost.com/technology/2021/12/08/amazon-outage-cloud-internet/` | No HTTP response | Unavailable | `/dc/world/us/aws-ashburn-va/` | curl 92 |
| `https://www.whitecase.com/insight-alert/data-centres-and-energy-consumption-evolving-eu-regulatory-landscape-and-outlook-2026` | 403 | Same URL | `/dc/resources/guides/data-center-waste-heat-recovery/` |  |
| `https://www.wsj.com/articles/oracle-openai-supercomputer-texas-ai-data-center-8c887410` | 401 | Same URL | `/dc/world/us/stargate-abilene/` |  |

### Successful headers with incomplete transfer

| Outbound target | HTTP chain | Curl exit code | Referring pages |
| --- | --- | --- | --- |
| `https://bahnhof.se/om/pionen/` | 301 → 200 | curl 28 | `/dc/world/se/bahnhof-pionen/` |
| `https://datasheets.raspberrypi.com/rpi4/raspberry-pi-4-product-brief.pdf` | 301 → 302 → 200 | curl 28 | `/devices/sbc/raspberrypi/raspberry-pi-4b/` |
| `https://dl.dell.com/content/manual18909488-dell-poweredge-r630-owner-s-manual.pdf?language=en-us` | 200 | curl 28 | `/devices/server/dell/poweredge-r630/` |
| `https://dl.dell.com/content/manual36074197-dell-poweredge-r730xd-owner-s-manual.pdf?language=en-us` | 200 | curl 28 | `/devices/server/dell/poweredge-r730xd/` |
| `https://dl.dell.com/topicspdf/poweredge-r730_owners-manual_en-us.pdf` | 200 | curl 28 | `/devices/server/dell/poweredge-r730/` |
| `https://download.lenovo.com/pccbbs/thinkcentre_pdf/m920q_ughmm_en.pdf` | 200 | curl 28 | `/devices/mini-pc/lenovo/thinkcentre-m920q-tiny/` |
| `https://edition.cnn.com/2026/10/25/politics/data-center-powerline-fight` | 200 | curl 28 | `/dc/resources/guides/data-center-power-line-disputes/` |
| `https://global.download.synology.com/download/Document/Hardware/HIG/RackStation/21-year/RS1221+/enu/Syno_HIG_RS1221+_enu.pdf` | 200 | curl 28 | `/devices/nas/synology/rackstation-rs1221plus/` |
| `https://h20195.www2.hp.com/v2/GetPDF.aspx/c07048012.pdf` | 200 | curl 28 | `/devices/mini-pc/hp/elitedesk-800-g9-mini/` |
| `https://h20195.www2.hp.com/v2/getpdf.aspx/c06040430.pdf` | 200 | curl 28 | `/devices/mini-pc/hp/elitedesk-800-g4-mini/` |
| `https://h20195.www2.hp.com/v2/getpdf.aspx/c08050132.pdf` | 200 | curl 28 | `/devices/mini-pc/hp/elitedesk-800-g9-mini/` |
| `https://i.dell.com/sites/csdocuments/product_docs/en/poweredge-r650-technical-guide.pdf` | 200 | curl 28 | `/devices/server/dell/poweredge-r650/` |
| `https://kaas.hpcloud.hp.com/pdf-public/pdf_10175415_en-US-1.pdf` | 200 | curl 28 | `/devices/mini-pc/hp/elitedesk-800-g9-mini/` |
| `https://lenovopress.lenovo.com/lp1392-thinksystem-sr650-v2-server` | 200 | curl 28 | `/devices/server/lenovo/thinksystem-sr650-v2/` |
| `https://lenovopress.lenovo.com/lp1393-thinksystem-sr670-v2-server` | 200 | curl 28 | `/devices/server/lenovo/thinksystem-sr670-v2/` |
| `https://lenovopress.lenovo.com/lp1600-thinksystem-sr630-v3-server` | 200 | curl 28 | `/devices/server/lenovo/thinksystem-sr630-v3/` |
| `https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server` | 200 | curl 28 | `/devices/server/lenovo/thinksystem-sr650-v3/` |
| `https://lenovopress.lenovo.com/lp1909-thinksystem-sr680a-v3-server` | 200 | curl 28 | `/devices/server/lenovo/thinksystem-sr680a-v3/` |
| `https://my.fike.com/_fike_docs/Fire_Suppression/Chemical_Agent/ECARO-25/Manuals/06-263.pdf` | 200 | curl 28 | `/devices/fire-suppression/fike/ecaro-25/` |
| `https://odnzkg.nl/wp-content/uploads/2026/07/Vestigingsbeleid-datacenters-2020-2030-Amsterdam-Duurzaam-Digitaal-eerste-herziening.pdf` | 200 | curl 28 | `/dc/resources/guides/amsterdam-data-center-protest-europe/` |
| `https://oilprice.com/Latest-Energy-News/World-News/Americas-Biggest-Grid-Operator-Races-to-Keep-Up-With-Data-Center-Boom.html` | 200 | curl 28 | `/dc/resources/guides/pjm-data-center-ride-through-rules-ferc/` |
| `https://store.ui.com/us/en/pro/category/all-cloud-gateways/products/udm-pro` | 308 → 200 | curl 28 | `/devices/switch/ui/udm-pro/` |
| `https://store.ui.com/us/en/pro/category/all-switching/products/usw-flex-mini` | 308 → 200 | curl 28 | `/devices/switch/ui/usw-flex-mini/` |
| `https://web.archive.org/web/20260103110456/https://www.nvidia.com/en-us/data-center/dgx-h200/` | 200 | curl 28 | `/devices/server/nvidia/dgx-h200/` |
| `https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp1350pfclcd/` | 200 | curl 28 | `/devices/ups/cyberpower/cp1500pfclcd/` |
| `https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp1500pfclcd/` | 200 | curl 28 | `/devices/ups/cyberpower/cp1500pfclcd/` |
| `https://www.cyberpowersystems.com/product/ups/smart-app-lcd/or1500lcdrm2u/` | 200 | curl 28 | `/devices/ups/cyberpower/or1500lcdrm2u/` |
| `https://www.cyberpowersystems.com/products/ups/pfc-sinewave/` | 200 | curl 28 | `/devices/ups/cyberpower/cp1500pfclcd/` |
| `https://www.inspur.com/eportal/fileDir/en/resource/cms/2023/01/2023011012511875447.pdf` | 200 | curl 63 | `/devices/server/ieit/nf5280m6/` |
| `https://www.juniper.net/documentation/us/en/hardware/qfx5130/qfx5130.pdf` | 301 → 200 | curl 28 | `/devices/switch/juniper/qfx5130-32cd/` |
| `https://www.techradar.com/pro/data-center-providers-are-turning-to-old-jet-engines-to-power-their-output-elon-musks-xai-installs-eight-converted-engines-for-a-major-boost` | 200 | curl 28 | `/dc/resources/guides/xai-mississippi-data-center-turbines/` |
| `https://www.tomshardware.com/tech-industry/data-centers/elon-musks-xai-installs-eight-converted-jet-engines-to-power-mississippi-data-center-permits-allow-25-percent-higher-limit-for-pollutants-concerns-raised-over-carbon-monoxide` | 200 | curl 28 | `/dc/resources/guides/xai-mississippi-data-center-turbines/` |

## Live sitemap page results

Paths use the https://rack-density.com origin. The robots column covers meta directives and X-Robots-Tag.

| Page | HTTP status | Redirects | Title chars | Description chars | Canonical | H1 | Hreflang | Robots | JSON-LD blocks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 200 | 0 | 55 | 157 | Self | 1 | None | None | 1 valid |
| `/about/` | 200 | 0 | 57 | 153 | Self | 1 | None | None | 3 valid |
| `/calculator/` | 200 | 0 | 50 | 168 | Self | 1 | None | None | 4 valid |
| `/calculator/server-power/` | 200 | 0 | 49 | 163 | Self | 1 | None | None | 4 valid |
| `/calculator/ups-runtime/` | 200 | 0 | 56 | 148 | Self | 1 | None | None | 4 valid |
| `/dc/` | 200 | 0 | 36 | 163 | Self | 1 | None | None | 5 valid |
| `/dc/compare/` | 200 | 0 | 52 | 163 | Self | 1 | None | None | 1 valid |
| `/dc/compare/dc-sim-vs-enterprise-dcim-pricing/` | 200 | 0 | 49 | 166 | Self | 1 | None | None | 1 valid |
| `/dc/compare/device42-alternative/` | 200 | 0 | 52 | 162 | Self | 1 | None | None | 1 valid |
| `/dc/compare/ecostruxure-it-alternative/` | 200 | 0 | 54 | 163 | Self | 1 | None | None | 1 valid |
| `/dc/compare/hyperview-alternative/` | 200 | 0 | 53 | 162 | Self | 1 | None | None | 1 valid |
| `/dc/compare/nlyte-alternative/` | 200 | 0 | 49 | 162 | Self | 1 | None | None | 1 valid |
| `/dc/compare/opendcim-racktables-alternative/` | 200 | 0 | 51 | 160 | Self | 1 | None | None | 1 valid |
| `/dc/compare/sunbird-dctrack-alternative/` | 200 | 0 | 52 | 170 | Self | 1 | None | None | 1 valid |
| `/dc/compare/zabbix-dc-sim-vs-monitoring-tools/` | 200 | 0 | 57 | 152 | Self | 1 | None | None | 1 valid |
| `/dc/compare/zabbix-vs-datadog/` | 200 | 0 | 62 | 154 | Self | 1 | None | None | 1 valid |
| `/dc/compare/zabbix-vs-nagios-xi/` | 200 | 0 | 60 | 156 | Self | 1 | None | None | 1 valid |
| `/dc/compare/zabbix-vs-opmanager/` | 200 | 0 | 60 | 152 | Self | 1 | None | None | 1 valid |
| `/dc/compare/zabbix-vs-prtg/` | 200 | 0 | 55 | 145 | Self | 1 | None | None | 1 valid |
| `/dc/compare/zabbix-vs-solarwinds/` | 200 | 0 | 61 | 149 | Self | 1 | None | None | 1 valid |
| `/dc/for/ai-gpu-infrastructure-consultancies/` | 200 | 0 | 59 | 151 | Self | 1 | None | None | 1 valid |
| `/dc/for/audit-commissioning-firms/` | 200 | 0 | 49 | 147 | Self | 1 | None | None | 1 valid |
| `/dc/for/colocation-providers/` | 200 | 0 | 52 | 147 | Self | 1 | None | None | 1 valid |
| `/dc/for/facility-management/` | 200 | 0 | 45 | 147 | Self | 1 | None | None | 1 valid |
| `/dc/for/mep-consultants/` | 200 | 0 | 43 | 149 | Self | 1 | None | None | 1 valid |
| `/dc/for/msps/` | 200 | 0 | 24 | 149 | Self | 1 | None | None | 1 valid |
| `/dc/for/system-integrators/` | 200 | 0 | 38 | 136 | Self | 1 | None | None | 1 valid |
| `/dc/for/value-added-resellers/` | 200 | 0 | 41 | 145 | Self | 1 | None | None | 1 valid |
| `/dc/for/zabbix-partners/` | 200 | 0 | 53 | 137 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/` | 200 | 0 | 58 | 156 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/cloudsino/` | 200 | 0 | 25 | 139 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/grafana/` | 200 | 0 | 52 | 152 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/librenms/` | 200 | 0 | 49 | 155 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/manageengine-opmanager/` | 200 | 0 | 44 | 101 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/netbox/` | 200 | 0 | 52 | 146 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/prtg/` | 200 | 0 | 46 | 90 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/solarwinds/` | 200 | 0 | 49 | 129 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/sunbird-dctrack/` | 200 | 0 | 56 | 126 | Self | 1 | None | None | 1 valid |
| `/dc/integrations/zabbix/` | 200 | 0 | 47 | 140 | Self | 1 | None | None | 1 valid |
| `/dc/partners/` | 200 | 0 | 49 | 157 | Self | 1 | None | None | 1 valid |
| `/dc/pricing/` | 200 | 0 | 54 | 149 | Self | 1 | None | None | 1 valid |
| `/dc/product/` | 200 | 0 | 52 | 155 | Self | 1 | None | None | 1 valid |
| `/dc/product/connectivity/` | 200 | 0 | 35 | 146 | Self | 1 | None | None | 1 valid |
| `/dc/product/design/` | 200 | 0 | 54 | 155 | Self | 1 | None | None | 1 valid |
| `/dc/product/facility/` | 200 | 0 | 49 | 154 | Self | 1 | None | None | 3 valid |
| `/dc/product/it/` | 200 | 0 | 59 | 126 | Self | 1 | None | None | 1 valid |
| `/dc/product/simulate/` | 200 | 0 | 54 | 150 | Self | 1 | None | None | 4 valid |
| `/dc/resources/` | 200 | 0 | 55 | 154 | Self | 1 | None | None | 1 valid |
| `/dc/resources/calculators/rack-power/` | 200 | 0 | 59 | 150 | Self | 1 | None | None | 1 valid |
| `/dc/resources/calculators/tokens-per-kwh/` | 200 | 0 | 54 | 158 | Self | 1 | None | None | 1 valid |
| `/dc/resources/excel-template/` | 200 | 0 | 53 | 148 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/` | 200 | 0 | 58 | 158 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/ai-data-center-water-use-per-day/` | 200 | 0 | 56 | 156 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/amsterdam-data-center-protest-europe/` | 200 | 0 | 58 | 149 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/australia-suburban-data-center-ban/` | 200 | 0 | 56 | 158 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/crusoe-paraguay-data-center/` | 200 | 0 | 51 | 158 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/data-center-ballot-measures-ohio-2026/` | 200 | 0 | 56 | 155 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/data-center-cabling-documentation/` | 200 | 0 | 51 | 160 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/data-center-colocation-pricing/` | 200 | 0 | 52 | 151 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/data-center-digital-twin/` | 200 | 0 | 54 | 150 | Self | 1 | None | None | 3 valid |
| `/dc/resources/guides/data-center-job-growth-study/` | 200 | 0 | 45 | 160 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/data-center-power-line-disputes/` | 200 | 0 | 55 | 153 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/data-center-waste-heat-recovery/` | 200 | 0 | 66 | 164 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/dcim-for-small-data-center/` | 200 | 0 | 54 | 146 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/dcim-pricing/` | 200 | 0 | 46 | 154 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/document-data-center-in-excel/` | 200 | 0 | 54 | 155 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/gb200-nvl72-power-and-cooling-per-rack/` | 200 | 0 | 54 | 160 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/google-data-center-finland-halt/` | 200 | 0 | 57 | 158 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/grafana-prometheus-to-dc-twin/` | 200 | 0 | 49 | 168 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/hot-aisle-cold-aisle-layout/` | 200 | 0 | 46 | 165 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/how-to-size-a-cdu/` | 200 | 0 | 41 | 153 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/kraft-group-sutton-data-center/` | 200 | 0 | 56 | 155 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/landover-mall-data-center-opposition/` | 200 | 0 | 56 | 153 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/liquid-cooling-leak-what-if/` | 200 | 0 | 53 | 165 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/netbox-to-3d/` | 200 | 0 | 53 | 159 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/pjm-data-center-ride-through-rules-ferc/` | 200 | 0 | 56 | 152 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/rack-power-capacity-planning/` | 200 | 0 | 47 | 164 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/telehouse-docklands-65mw-london-data-center-power/` | 200 | 0 | 46 | 147 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/tokens-per-kwh/` | 200 | 0 | 45 | 150 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/ups-failure-impact-analysis/` | 200 | 0 | 41 | 150 | Self | 1 | None | None | 2 valid |
| `/dc/resources/guides/ups-sizing-for-a-server-rack/` | 200 | 0 | 58 | 169 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/what-runs-out-first-ai-data-center/` | 200 | 0 | 66 | 152 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/xai-mississippi-data-center-turbines/` | 200 | 0 | 58 | 158 | Self | 1 | None | None | 1 valid |
| `/dc/resources/guides/zabbix-power-monitoring-3d/` | 200 | 0 | 55 | 157 | Self | 1 | None | None | 3 valid |
| `/dc/resources/sample-twin/` | 200 | 0 | 57 | 127 | Self | 1 | None | None | 2 valid |
| `/dc/security/` | 200 | 0 | 34 | 139 | Self | 1 | None | None | 1 valid |
| `/dc/watch/` | 200 | 0 | 56 | 191 | Self | 1 | None | None | 1 valid |
| `/dc/world/` | 200 | 0 | 55 | 144 | Self | 1 | None | None | 3 valid |
| `/dc/world/be/google-st-ghislain/` | 200 | 0 | 50 | 91 | Self | 1 | None | None | 1 valid |
| `/dc/world/ch/cscs-alps-lugano/` | 200 | 0 | 49 | 119 | Self | 1 | None | None | 1 valid |
| `/dc/world/de/equinix-fr5-frankfurt/` | 200 | 0 | 50 | 82 | Self | 1 | None | None | 1 valid |
| `/dc/world/fr/interxion-mrs3-marseille/` | 200 | 0 | 60 | 105 | Self | 1 | None | None | 1 valid |
| `/dc/world/id/nongsa-digital-park-batam/` | 200 | 0 | 55 | 87 | Self | 1 | None | None | 1 valid |
| `/dc/world/it/cineca-leonardo-bologna/` | 200 | 0 | 56 | 103 | Self | 1 | None | None | 1 valid |
| `/dc/world/us/60-hudson-street-nyc/` | 200 | 0 | 58 | 95 | Self | 1 | None | None | 1 valid |
| `/dc/world/us/meta-prineville/` | 200 | 0 | 44 | 102 | Self | 1 | None | None | 1 valid |
| `/dc/world/us/westin-building-seattle/` | 200 | 0 | 58 | 103 | Self | 1 | None | None | 1 valid |
| `/devices/` | 200 | 0 | 50 | 150 | Self | 1 | None | None | 4 valid |
| `/devices/cdu/` | 200 | 0 | 53 | 153 | Self | 1 | None | None | 3 valid |
| `/devices/crah/schneider/uniflair-mbc/` | 200 | 0 | 56 | 146 | Self | 1 | None | None | 4 valid |
| `/devices/drive/samsung/pm9a3-384tb-u2/` | 200 | 0 | 49 | 126 | Self | 1 | None | None | 4 valid |
| `/devices/fire-detection/xtralis/vesda-vlf/` | 200 | 0 | 48 | 120 | Self | 1 | None | None | 4 valid |
| `/devices/fire-suppression/fike/ecaro-25/` | 200 | 0 | 45 | 79 | Self | 1 | None | None | 4 valid |
| `/devices/mini-pc/dell/optiplex-7010-micro/` | 200 | 0 | 55 | 117 | Self | 1 | None | None | 4 valid |
| `/devices/mini-pc/dell/optiplex-7060-micro/` | 200 | 0 | 54 | 150 | Self | 1 | None | None | 4 valid |
| `/devices/mini-pc/hp/elitedesk-800-g9-mini/` | 200 | 0 | 40 | 132 | Self | 1 | None | None | 4 valid |
| `/devices/mini-pc/lenovo/thinkcentre-m720q-tiny/` | 200 | 0 | 50 | 131 | Self | 1 | None | None | 4 valid |
| `/devices/mini-pc/lenovo/thinkcentre-m75q-tiny/` | 200 | 0 | 50 | 103 | Self | 1 | None | None | 4 valid |
| `/devices/mini-pc/lenovo/thinkcentre-m90q-tiny/` | 200 | 0 | 50 | 133 | Self | 1 | None | None | 4 valid |
| `/devices/mini-pc/lenovo/thinkcentre-m920q-tiny/` | 200 | 0 | 45 | 133 | Self | 1 | None | None | 4 valid |
| `/devices/rack-pdu/` | 200 | 0 | 50 | 133 | Self | 1 | None | None | 3 valid |
| `/devices/rack-system/` | 200 | 0 | 59 | 147 | Self | 1 | None | None | 3 valid |
| `/devices/sbc/radxa/rock-5b/` | 200 | 0 | 55 | 154 | Self | 1 | None | None | 4 valid |
| `/devices/server/cisco/ucs-c240-m7/` | 200 | 0 | 50 | 124 | Self | 1 | None | None | 4 valid |
| `/devices/server/dell/poweredge-r630/` | 200 | 0 | 51 | 123 | Self | 1 | None | None | 4 valid |
| `/devices/server/dell/poweredge-r730/` | 200 | 0 | 53 | 143 | Self | 1 | None | None | 4 valid |
| `/devices/server/dell/poweredge-r740/` | 200 | 0 | 54 | 148 | Self | 1 | None | None | 4 valid |
| `/devices/server/huawei/atlas-800t-a2/` | 200 | 0 | 52 | 123 | Self | 1 | None | None | 4 valid |
| `/devices/server/lenovo/thinksystem-sr650-v3/` | 200 | 0 | 52 | 136 | Self | 1 | None | None | 4 valid |
| `/devices/server/nvidia/dgx-h100/` | 200 | 0 | 51 | 98 | Self | 1 | None | None | 4 valid |
| `/devices/server/nvidia/dgx-h200/` | 200 | 0 | 45 | 120 | Self | 1 | None | None | 4 valid |
| `/devices/storage/dell/powerstore-500t/` | 200 | 0 | 51 | 111 | Self | 1 | None | None | 4 valid |
| `/devices/switch/` | 200 | 0 | 57 | 142 | Self | 1 | None | None | 3 valid |
| `/devices/switch/cisco/nexus-9364d-gx2a/` | 200 | 0 | 45 | 103 | Self | 1 | None | None | 4 valid |
| `/devices/switch/dell/s5248f-on/` | 200 | 0 | 49 | 150 | Self | 1 | None | None | 4 valid |
| `/devices/ups/` | 200 | 0 | 44 | 128 | Self | 1 | None | None | 3 valid |
| `/devices/ups/apc/back-ups-pro-1500/` | 200 | 0 | 51 | 111 | Self | 1 | None | None | 4 valid |
| `/devices/ups/cyberpower/cp1500pfclcd/` | 200 | 0 | 48 | 129 | Self | 1 | None | None | 4 valid |
| `/homelab/` | 200 | 0 | 60 | 142 | Self | 1 | None | None | 4 valid |
| `/homelab/learn/` | 200 | 0 | 47 | 135 | Self | 1 | None | None | 2 valid |
| `/homelab/learn/10-inch-mini-rack-planner/` | 200 | 0 | 53 | 141 | Self | 1 | None | None | 4 valid |
| `/homelab/learn/homelab-power-calculator/` | 200 | 0 | 50 | 147 | Self | 1 | None | None | 5 valid |
| `/homelab/learn/homelab-rack-layout/` | 200 | 0 | 50 | 132 | Self | 1 | None | None | 6 valid |
| `/homelab/learn/homelab-ups-sizing/` | 200 | 0 | 56 | 147 | Self | 1 | None | None | 6 valid |
| `/homelab/learn/how-much-power-does-a-homelab-use/` | 200 | 0 | 48 | 150 | Self | 1 | None | None | 5 valid |
| `/homelab/learn/proxmox-power-usage/` | 200 | 0 | 57 | 146 | Self | 1 | None | None | 4 valid |
| `/homelab/learn/rack-diagram-from-excel/` | 200 | 0 | 52 | 150 | Self | 1 | None | None | 6 valid |
| `/homelab/learn/tokens-per-watt/` | 200 | 0 | 53 | 146 | Self | 1 | None | None | 4 valid |
| `/homelab/pricing/` | 200 | 0 | 45 | 167 | Self | 1 | None | None | 4 valid |
| `/homelab/try/` | 200 | 0 | 49 | 140 | Self | 1 | None | None | 5 valid |
| `/try/` | 200 | 0 | 51 | 152 | Self | 1 | None | None | 2 valid |

## Local verification and file list

| Verification | Result |
| --- | --- |
| `npm run build` | Passed. Built 617 HTML pages. The build checked output and copy. |
| `npm run check` | Passed. Checked 617 HTML pages with zero errors and 267 copy files. |
| `npm test` | Passed all 22 tests. |
| Independent built HTML check | All 141 sitemap paths match the live inventory. Each has one title of at most 60 characters, one description of 120 to 160 characters, a self-referencing canonical, one H1 and parseable JSON-LD. Confirmed all 7 repaired fragment IDs. |

The build used temporary worktree cache paths for Astro and Vite and ran with telemetry disabled. The original build configuration was restored. Astro emitted its existing Markdown configuration deprecation warning.

| Changed file |
| --- |
| `src/content/dc/collections.ts` |
| `src/content/dc/compare/dc-sim-vs-enterprise-dcim-pricing.md` |
| `src/content/dc/compare/device42-alternative.md` |
| `src/content/dc/compare/ecostruxure-it-alternative.md` |
| `src/content/dc/compare/hyperview-alternative.md` |
| `src/content/dc/compare/nlyte-alternative.md` |
| `src/content/dc/compare/sunbird-dctrack-alternative.md` |
| `src/content/dc/compare/zabbix-vs-datadog.md` |
| `src/content/dc/compare/zabbix-vs-solarwinds.md` |
| `src/content/dc/guides/data-center-waste-heat-recovery.md` |
| `src/content/dc/guides/grafana-prometheus-to-dc-twin.md` |
| `src/content/dc/guides/hot-aisle-cold-aisle-layout.md` |
| `src/content/dc/guides/liquid-cooling-leak-what-if.md` |
| `src/content/dc/guides/rack-power-capacity-planning.md` |
| `src/content/dc/guides/ups-sizing-for-a-server-rack.md` |
| `src/content/dc/guides/what-runs-out-first-ai-data-center.md` |
| `src/content/dc/pages/integrations/manageengine-opmanager.md` |
| `src/content/dc/pages/integrations/prtg.md` |
| `src/content/devices/apc-back-ups-pro-1500.md` |
| `src/content/devices/cisco-nexus-9364d-gx2a.md` |
| `src/content/devices/dell-optiplex-7010-micro.md` |
| `src/content/devices/dell-powerstore-500t.md` |
| `src/content/devices/fike-ecaro-25.md` |
| `src/content/devices/lenovo-thinkcentre-m75q-tiny.md` |
| `src/content/devices/nvidia-dgx-h100.md` |
| `src/i18n/dc/strings/home.json` |
| `src/i18n/pages/calculator.ts` |
| `src/i18n/pages/changelog.ts` |
| `src/i18n/pages/pricing.ts` |
| `src/i18n/pages/privacy.ts` |
| `src/i18n/pages/waitlist.ts` |
| `src/pages/calculator/server-power.astro` |
| `src/pages/dc/compare/[slug].astro` |
| `src/pages/dc/compare/index.astro` |
| `src/pages/dc/resources/guides/[slug].astro` |
| `src/pages/dc/watch/index.astro` |
| `src/pages/dc/world/[...site].astro` |
| `src/views/dc/ContentPage.astro` |
| `docs/AUDIT-2026-12-11-codex.md` |
