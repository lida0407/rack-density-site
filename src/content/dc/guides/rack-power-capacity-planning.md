---
title: "Rack power capacity planning with the 80 % rule"
metaDescription: "Plan power for a room with 1 to 50 racks. Compare nameplate and measured watts, apply derating, and check A/B feeds, breakers and PDU limits."
description: "How to plan rack power for a 1–50 rack room: nameplate vs measured watts, derating, A/B feeds, breaker and PDU limits, and the checks that catch the usual mistakes."
h1: "Rack power capacity planning with a spreadsheet and the 80 % rule"
directAnswer: "Rack power capacity planning means knowing, for every rack, how many kilowatts it draws at peak, which feed and breaker carry it, and how much headroom is left under the 80 % rule. For a small room you need three columns per device — rack, model, power cords — and a power sheet with the chain from UPS to PDU. Everything else is arithmetic a tool should do for you."
calculator: "rack-power"
section: "guides"
order: 1
updated: "2026-12-06"
clips:
  - { name: "feed-a-fails-lightsoff", title: "Lose feed A at peak", caption: "Why the 80 % rule is about failover: lose feed A and PDU-R05-B carries 113.9 % (31 s)." }
related:
  - { href: "product/facility/", label: "Floor, air, water, fire and power layers", kind: "Product" }
  - { href: "resources/guides/ups-failure-impact-analysis/", label: "UPS failure impact analysis in 20 minutes", kind: "Guide" }
  - { href: "resources/guides/document-data-center-in-excel/", label: "How to document your data center in Excel", kind: "Guide" }
faq: [{"q": "What is the 80 % rule?", "a": "This example budgets 80 % of rated current for continuous load. Verify the applicable breaker and PDU ratings. For UPS sizing, check both watts and VA."}, {"q": "Should I plan with nameplate or measured watts?", "a": "Measured, when you have a week of readings. Until then, a per-model catalog estimate, labelled as such — never a flat percentage of nameplate."}, {"q": "How do I check A/B redundancy across the whole room?", "a": "Fail feed A in a model that knows every cord and every PDU rating, and read the surviving side's load per node. A rack-by-rack spreadsheet cannot see the upstream sums."}, {"q": "Does this apply to a 5-rack server room?", "a": "Especially. Small rooms are where both PDUs end up on the same feed and nobody notices until the electrician's maintenance window."}, {"q": "Can DC Sim do this from my existing spreadsheet?", "a": "If it has rack, U and model per device, yes; rename the headers or keep them — common synonyms are recognised. Add the Power sheet for the chain and the checks run at import."}]
---

## What is power capacity planning for racks?

Power capacity planning for racks is working out, before you add a device, whether every rack, PDU, breaker and UPS on its path can carry the new peak load under 80 % of its rating, on each feed alone. The output is a number per rack: kilowatts left before something crosses 80 %.

### Worked example: one 42U rack on two 32 A feeds

| Step | Arithmetic | Result |
|---|---|---|
| Capacity of one feed | 32 A × 230 V × 0.95 power factor | 6.992 kW |
| Usable at 80 % of rated current | 6.992 × 0.8 | 5.5936 kW |
| Rack budget with A/B redundancy | each feed carries the whole rack after failover | **5.5936 kW** |
| Planned load | 12 servers × 350 W + 2 switches × 150 W + storage 600 W | 5.1 kW |
| Headroom | 5.5936 − 5.1 | 0.4936 kW, enough for one more 350 W server |

Two PDUs carrying 4 kW apiece in normal operation leave 8 kW on the surviving feed after failover. That exceeds the capacity of one feed in the example. With a balanced 400 V, 16 A three phase feed at the same power factor, the nominal capacity is 10.53 kW and the budget at 80 % is 8.42 kW. Try your own numbers in the [rack power calculator](/dc/resources/calculators/rack-power/).

## 1. Start with the three numbers that matter per rack

- **Peak draw (kW):** the sum of what the devices in the rack actually pull at their busiest, not the sum of nameplate ratings. Nameplate is what the power supply *can* deliver; most servers run at 40–70 % of it. If you have measured values (PDU outlet readings, Redfish power, a Zabbix item in watts), use them. If not, use a catalog estimate per model and label it **estimated**.
- **Feed and breaker:** which PDU, which panel breaker, which UPS module and which feed (A or B) each cord goes to. A rack with two PDUs on the same feed is a single point of failure dressed as redundancy.
- **Continuous load budget.** Check the allowable current of the breaker and PDU, then apply the load power factor to get the corresponding watts. Check both the watt and VA ratings of the UPS.

## 2. Why "nameplate ÷ 2" is not a plan

Derating by a fixed factor hides the two cases that cause outages: the rack of storage nodes that really does run near nameplate during rebuilds, and the GPU rack whose nodes idle at a quarter of nameplate until a job starts. Plan with per-model estimates, then replace them with measured values as soon as you have a week of readings.

## 3. The spreadsheet (and why the columns are what they are)

The DC Sim template uses the minimum set:
- **Devices:** `rack`, `u`, `model`, optional `power_cords` (A, B or AB). The model gives the catalog power estimate; the cords give the feeds.
- **Power:** `name`, `type` (utility, generator, ATS, UPS, panel, breaker, PDU), `rating` (kW, kVA or A with `voltage` and `phases`), `fed_from`, `feed` (A/B), `rack`.
- **Cables** of type power (optional, when you want exact PSU → outlet mapping): `from_device`, `from_port` (PSU1), `to_device` (PDU), `to_port` (outlet 3).
From these three sheets a tool can build the one-line diagram, sum the load on every node, apply the 80 % rule and flag the rest.

## 4. The checks that catch the usual mistakes

1. **Node over 80 %** — any breaker, PDU or UPS above 80 % of its rating at planned load.
2. **Same-feed PSUs** — both cords of a dual-corded device on the same feed (often both on A because the B PDU was "temporarily" full).
3. **Single-corded devices** — anything with one cord on a rack that is supposed to be 2N.
4. **UPS runtime under 5 minutes** at current load — enough for an orderly shutdown, or not.
5. **Rack over its kW budget** — the `max_kw` in the Racks sheet, set by cooling as much as by power.
6. **Heat above cooling** — the sum of rack kW in a cooling zone against the cooling capacity that serves it (estimated).
In DC Sim these run at import and are pinned in 3D; the Power layer's **Fail** button then shows what happens when the node you worried about actually fails.

## 5. A/B feeds: what 2N really requires

Two PDUs per rack are necessary, not sufficient. For a rack to survive the loss of feed A: every device needs a cord on B; the B PDU must carry the whole rack under 80 %; the B path upstream (panel, UPS, feed) must do the same for every rack on it. The last condition is the one spreadsheets miss, because it is a sum across racks. Fail feed A in the model and read the surviving PDU's load: that is the number.

## 6. Planning the next row (GPU or otherwise)

Add the planned devices to the sheet with their catalog estimates, re-run the checks, and look at three things: the PDU and breaker percentages on the new row, the UPS load (and runtime, estimated), and the cooling zone's heat versus capacity. If any crosses 80 %, the plan needs a breaker, a PDU, a cooler, or fewer nodes — in that order of cost.

## 7. Keep it alive

A capacity plan is wrong the day a server is moved. Re-upload the sheet after every change and read the change list; add measured power to the Readings sheet so the model fits your room, and live connectors (on the roadmap) will keep it current.
