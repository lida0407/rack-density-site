---
title: "What runs out first in an AI data center: power, cooling or space?"
metaTitle: "AI Data Center Limits: Power, Cooling or Space?"
description: "Fill 1 MW with GPU racks and check power, liquid cooling, air cooling and floor space in turn. Which one stops you depends on the rack. Worked examples."
h1: "What runs out first in an AI data center: power, cooling or space?"
directAnswer: "It depends on the rack. Fill 1 MW of facility power (PUE 1.3, so 769 kW of IT) with liquid-cooled 120 kW GB200 NVL72 racks and power runs out first: six racks fit, a seventh would need 840 kW. Fill the same room with air-cooled DGX B200 systems, two per rack at 14.3 kW each, and the air side runs out first if the hall was built for liquid: nine racks. Give that room full air cooling and floor space stops you at twenty racks. Check all four limits; never just one."
section: "guides"
order: 4
updated: "2026-12-06"
steps:
  - { name: "Set the IT power", text: "Divide the facility power by the PUE. 1 MW at a PUE of 1.3 leaves 769 kW for IT." }
  - { name: "Add racks one at a time", text: "For each rack, add its power, its heat to liquid and its heat to air, and take one floor position." }
  - { name: "Check four limits per rack", text: "Power (UPS and feed capacity), liquid heat rejection, air cooling capacity, and floor positions. Stop at the first one that fails." }
  - { name: "Read which limit stopped you", text: "That limit is what to buy or redesign next. The others tell you how much headroom you would gain." }
related:
  - { href: "resources/guides/gb200-nvl72-power-and-cooling-per-rack/", label: "GB200 NVL72 power and cooling per rack", kind: "Guide" }
  - { href: "resources/guides/how-to-size-a-cdu/", label: "How to size a CDU for liquid-cooled racks", kind: "Guide" }
  - { href: "resources/guides/rack-power-capacity-planning/", label: "Rack power capacity planning with the 80 % rule", kind: "Guide" }
faq: [{"q": "What usually runs out first in an AI data center?", "a": "Power, for liquid-cooled rack-scale systems: their density is so high that a few racks use the whole electrical budget while floor space stays empty. For air-cooled GPU servers, cooling often runs out first, especially in a hall whose cooling was built mainly for liquid. Floor space runs out first only when racks are well below the density the room was designed for."}, {"q": "Why not just check power?", "a": "Because each rack draws on four budgets at once: electrical capacity, liquid heat rejection, air cooling and floor positions. A plan that checks only power can pass on paper and then fail on the air side the day the racks arrive."}, {"q": "How many GPUs fit in 1 MW?", "a": "At a PUE of 1.3 and power as the limit: 432 GPUs in six GB200 NVL72 racks. With air-cooled DGX B200 systems in a liquid-ready hall, the air side stops at 144 GPUs; with full air cooling, floor space stops at 320 GPUs in the example room."}, {"q": "Does PUE change the answer?", "a": "It changes the IT power you start from. At a PUE of 1.1, 1 MW gives 909 kW of IT, enough for a seventh GB200 NVL72 rack. It does not change which limit applies to air-cooled racks in a liquid-ready hall."}, {"q": "How do I check my own room?", "a": "List the room's UPS capacity, liquid heat rejection, air cooling capacity and rack positions, then add your racks one at a time against all four. DC Sim does the sums from a spreadsheet of your room and shows which node is over, in 3D."}]
---

## 1. Four budgets, not one

Every rack you add takes something from four budgets at the same time:

- **Power:** UPS and feed capacity. With 2N UPS, each side must carry the whole IT load.
- **Liquid heat rejection:** the CDUs and facility water that take heat from cold plates.
- **Air cooling:** the room's cooling units, for everything not on liquid.
- **Space:** rack positions on the floor, in rows the power and cooling can reach.

The first budget to go below zero is the one that stops you. Below, the same 1 MW room is filled three ways.

## 2. The room

| Budget | Planning figure | 1 MW room at PUE 1.3 |
|---|---|---|
| IT power | facility power ÷ PUE, UPS 2N | 769 kW |
| Liquid heat rejection | 100 % of IT | 769 kW |
| Air cooling (liquid-ready hall) | 35 % of IT | 269 kW |
| Rack positions | IT ÷ 40 kW, rounded up to rows of 10 | 20 positions |

These are DC Sim's planning figures for a liquid-ready AI hall, not a standard. Put your own room's numbers in their place.

## 3. Case A: liquid-cooled GB200 NVL72 racks, power runs out

Each rack draws approximately 120 kW (maker's user guide) and is cooled by liquid. Plan all of it to the liquid loop.

| Racks | IT power | Liquid | Air | Positions | Result |
|---|---|---|---|---|---|
| 6 | 720 kW of 769 | 720 kW of 769 | small | 6 of 20 | fits |
| 7 | **840 kW of 769** | 840 kW of 769 | small | 7 of 20 | **power** fails first |

Six racks, 432 GPUs. Liquid heat rejection fails at the same rack because it was sized at 100 % of IT. Fourteen floor positions stay empty: high-density rooms run out of power long before space. More racks here need more UPS capacity and more heat rejection together.

## 4. Case B: air-cooled DGX B200 in the same hall, the air side runs out

A DGX B200 system draws up to 14.3 kW (maker's user guide) and is air-cooled. At two systems per rack, each rack is 28.6 kW of heat to air.

| Racks | IT power | Air | Positions | Result |
|---|---|---|---|---|
| 9 | 257 kW of 769 | 257 kW of 269 | 9 of 20 | fits |
| 10 | 286 kW of 769 | **286 kW of 269** | 10 of 20 | **cooling** fails first |

Nine racks, 18 systems, 144 GPUs, with two thirds of the power budget unused. The hall's liquid plant cannot help: these servers have no cold plates.

## 5. Case C: the same servers with full air cooling, space runs out

Give the room air cooling for 100 % of IT (769 kW) and fill again:

| Racks | IT power | Air | Positions | Result |
|---|---|---|---|---|
| 20 | 572 kW of 769 | 572 kW of 769 | 20 of 20 | fits |
| 21 | 601 kW | 601 kW | **21 of 20** | **space** fails first |

Twenty racks, 40 systems, 320 GPUs. The room was laid out for 40 kW per position; at 28.6 kW per rack the floor fills before power or cooling.

## 6. What to take from it

| Rack type | Usually runs out first | What to change |
|---|---|---|
| Liquid-cooled rack-scale (100 kW +) | power, then liquid heat rejection | UPS and feed capacity, CDUs and facility water |
| Air-cooled GPU servers (20–40 kW per rack) | air cooling | more air capacity, rear-door heat exchangers, or liquid-ready servers |
| Mixed or lower-density racks | floor space | denser racks, or more positions |

The pattern holds, but the numbers are your room's. Check all four budgets for every planned rack, and keep the result per node, not per room: one UPS pair or one CDU can run out while the room total still looks fine.

## 7. Check your own room

DC Sim builds a model of your room from a spreadsheet: racks, devices by model, the power chain from UPS to PDU, the cooling units and liquid loops. It sums power and heat on every node, flags whatever crosses its limit, and lets you fail a node to see what the room does next. Device power comes from a catalog with the makers' figures, marked as estimates where the maker publishes none.
