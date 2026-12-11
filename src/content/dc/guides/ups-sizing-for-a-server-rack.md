---
title: "How to size a UPS for a server rack (kW, kVA, runtime, 2N)"
metaDescription: "Size a UPS for a server rack using peak load, kVA and kW ratings, and the manufacturer's runtime chart. Includes A/B feeds and a 5 kW rack example."
description: "UPS sizing for a data center rack: peak load in kW, the kVA and kW ratings, the 80 % rule, runtime from the maker's chart, and A/B feeds. Worked example for a 5 kW rack."
h1: "How to size a UPS for a server rack"
directAnswer: "Size a rack UPS from the rack's measured peak load in kW: the UPS's kW rating must cover it with the load at or under 80 %, and its kVA rating must cover it too. A 5.1 kW rack needs at least 6.4 kW of UPS (5.1 ÷ 0.8). Then read runtime at that load from the maker's runtime chart, and for an A/B rack give each feed its own UPS that can carry the whole rack alone."
section: "guides"
order: 5
updated: "2026-12-06"
steps:
  - { name: "Measure the peak load", text: "Take the rack's peak draw in kW from PDU readings over at least a week. Without readings, sum per-model estimates and label them as estimates." }
  - { name: "Apply the 80 % rule", text: "Divide the peak by 0.8. That is the smallest kW rating to buy." }
  - { name: "Check kVA as well", text: "The UPS must cover both the kW and the kVA the load draws. Modern server power supplies run near unity power factor, so the kW rating usually decides." }
  - { name: "Read the runtime", text: "Look up runtime at your load on the maker's runtime chart, with the battery packs you plan. Do not scale a nameplate figure linearly." }
  - { name: "Plan A and B", text: "For a dual-fed rack, each UPS must carry the whole rack alone under the same 80 % rule." }
related:
  - { href: "resources/guides/ups-failure-impact-analysis/", label: "UPS failure impact analysis in 20 minutes", kind: "Guide" }
  - { href: "resources/guides/rack-power-capacity-planning/", label: "Rack power capacity planning with the 80 % rule", kind: "Guide" }
  - { href: "resources/guides/what-runs-out-first-ai-data-center/", label: "What runs out first in an AI data center?", kind: "Guide" }
faq: [{"q": "How do I calculate UPS size for a server rack?", "a": "Measure the rack's peak load in kW, divide by 0.8, and buy a UPS whose kW rating is at least that figure. Check the kVA rating covers the load too, then check the runtime at that load on the maker's chart."}, {"q": "kVA or kW: which one matters?", "a": "Both are limits. kW is real power, kVA is apparent power. Server power supplies with power factor correction draw close to unity power factor, so the load's kW and kVA are nearly equal and the UPS's kW rating is usually the tighter one."}, {"q": "How much runtime does a rack UPS need?", "a": "Enough to start generators and transfer, or to shut down cleanly if there is no generator. With a generator, a few minutes at full load is common; without one, plan the shutdown time plus a margin, and automate the shutdown."}, {"q": "One UPS per rack or a central UPS?", "a": "Rack UPS units suit a few racks or an edge room. A central UPS with PDUs suits a room: fewer batteries to maintain, and capacity can be shared. The sizing rule is the same: each UPS at or under 80 % of its rating at peak, on each side."}, {"q": "What about 2N?", "a": "In a 2N design each side carries the whole load alone, so each UPS runs at or under 40 % in normal operation and at or under 80 % when the other side fails. Size each one for the whole rack."}]
---

## 1. Start from the measured peak

The UPS carries what the rack actually draws, so start there. PDU outlet readings over at least a week give the peak. Without them, sum a per-model estimate for each device and label the result as estimated; never use the sum of nameplate ratings, which is what the power supplies *could* deliver, not what the servers draw.

The worked example below is one 42U rack:

| Devices | Count | Peak each | Peak total |
|---|---|---|---|
| 1U servers | 12 | 350 W | 4.2 kW |
| Top-of-rack switches | 2 | 150 W | 0.3 kW |
| 2U storage node | 1 | 600 W | 0.6 kW |
| **Rack peak** | | | **5.1 kW** |

## 2. kW rating with the 80 % rule

Keep the UPS at or under 80 % of its rating at peak. The 20 % margin covers inrush, measurement error and the device someone adds next month.

```
minimum UPS kW = rack peak kW ÷ 0.8
5.1 kW ÷ 0.8 = 6.4 kW  → the next standard size up
```

## 3. kVA: check it, then usually ignore it

A UPS has two ratings, kVA (apparent power) and kW (real power). The load must fit under both. Server and switch power supplies with power factor correction run close to unity power factor, so 5.1 kW of servers draws a little over 5.1 kVA. Older UPS models rated at a power factor of 0.8 or 0.9 give fewer kW than kVA: an older "8 kVA" unit may be only 6.4 or 7.2 kW. Read the kW figure on the data sheet.

## 4. Runtime: from the chart, not a straight line

Battery runtime falls faster than the load rises: twice the load gives less than half the runtime. Read the runtime at your load (and at the load after growth) on the maker's runtime chart, with the battery packs you plan to buy. Battery capacity also falls with age and heat, so plan with the capacity you will have in year three or four, not on delivery day.

How long is enough:
- **With a generator:** the time to start, reach speed and transfer, plus a margin and a failed first start.
- **Without one:** the time to shut every system down cleanly, plus a margin, with the shutdown automated.

For a quick estimate of minutes on battery, the [UPS runtime calculator](https://rack-density.com/calculator/ups-runtime/) does the arithmetic from the battery's watt-hours.

## 5. A/B feeds: each side carries the whole rack

A dual-fed rack has two UPS paths. In normal operation each carries about half; when one fails, the other carries all of it. So size **each** UPS for the whole rack under the 80 % rule: two 6.4 kW (or larger) units for the 5.1 kW rack, each running near 40 % in normal operation. Then check that every device really has a cord on each side. A single-corded switch on feed A goes dark with UPS A, however big UPS B is.

## 6. Mistakes that show up only in a failure

1. **Both PDUs on the same UPS** because the other side was "temporarily" full.
2. **Network gear not on UPS**, so servers ride through behind a dead switch.
3. **A shared upstream breaker** sized for one side's load, which trips when it carries both.
4. **Runtime read at today's load**, not at the load after the next two servers.
5. **Coolant pumps or cooling controls not on UPS** in a liquid-cooled rack: the servers stay powered while the cold plates lose flow.

These are failure questions, and they are easier to answer in a model than in the room. In DC Sim you describe the power chain from UPS to PDU in a spreadsheet; it sums the load on every UPS, flags anything above 80 %, same-feed power supplies and single-corded devices, and lets you fail a UPS to see what goes dark. The [UPS failure impact analysis guide](/resources/guides/ups-failure-impact-analysis/) walks through it. For a homelab or a single small UPS, the [homelab UPS sizing guide](https://rack-density.com/homelab/learn/homelab-ups-sizing/) is shorter.
