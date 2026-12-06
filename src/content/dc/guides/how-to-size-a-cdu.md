---
title: "How to size a CDU for liquid-cooled racks"
description: "CDU sizing in five steps: heat to liquid per rack, flow from kW and ΔT, facility water temperature, N+1 redundancy. Worked example with 120 kW GPU racks."
h1: "How to size a CDU (coolant distribution unit) for liquid-cooled racks"
directAnswer: "Size a CDU from the heat its racks send to liquid, not from their nameplate: add up the kW each rack rejects to the coolant, check the CDU's rated capacity at your facility water temperature and approach, add one unit for N+1, and set the flow from flow (L/min) ≈ 14.3 × kW ÷ ΔT for water. Eight 120 kW racks at a 10 K rise need about 960 kW of liquid capacity and about 1,370 L/min of secondary flow; with CDUs rated 750 kW each that is two for the load and three with N+1."
section: "guides"
order: 2
updated: "2026-12-06"
steps:
  - { name: "Add up the heat to liquid", text: "For each rack, take the heat its cold plates send to the coolant. Without a measured split, plan the liquid loop for the whole rack's power; it is the safe side." }
  - { name: "Pick the temperature rise", text: "Choose the secondary loop's supply and return temperatures. The rise (ΔT) sets the flow: a smaller rise needs more flow, more pump power and bigger pipes." }
  - { name: "Work out the flow", text: "Flow in L/min ≈ 14.3 × kW ÷ ΔT for water, about 15 × kW ÷ ΔT for a 25 % propylene glycol mix. Check the rack maker's minimum flow per rack as well." }
  - { name: "Read the rating at your water temperature", text: "A CDU's capacity is quoted at a facility water supply temperature and an approach. Use the figure for your own facility water, not the headline number." }
  - { name: "Add redundancy and check the room", text: "Add one CDU for N+1, place them so each one's loop reaches its racks, and check the heat that still goes to room air." }
related:
  - { href: "resources/guides/gb200-nvl72-power-and-cooling-per-rack/", label: "GB200 NVL72 power and cooling per rack", kind: "Guide" }
  - { href: "resources/guides/liquid-cooling-leak-what-if/", label: "Liquid cooling leak: what happens next", kind: "Guide" }
  - { href: "resources/guides/what-runs-out-first-ai-data-center/", label: "What runs out first in an AI data center?", kind: "Guide" }
faq: [{"q": "What does a CDU do?", "a": "A coolant distribution unit separates the rack-side coolant loop (the secondary loop, through the cold plates) from the building's facility water (the primary loop). It moves heat across a heat exchanger, pumps the secondary loop, and controls its temperature, pressure and flow."}, {"q": "How much flow does a liquid-cooled rack need?", "a": "For water, about 14.3 L/min per kW at a 1 K rise, so a 120 kW rack at a 10 K rise needs about 172 L/min. Glycol mixes need a few per cent more. The rack maker's minimum flow per rack applies on top."}, {"q": "Should I size the CDU for nameplate or measured power?", "a": "For a new build, the heat to liquid at full load: rack power times the share that goes to the cold plates. If you do not know the share, use the whole rack power. Measured values are for checking headroom later, not for the first sizing."}, {"q": "In-rack, in-row or facility CDU?", "a": "In-rack units serve one rack and suit a few liquid racks in an air room. In-row units serve a row of racks and are the usual choice for GPU rows. Facility-scale units serve a whole hall from a plant room. The sizing method is the same; only the number of racks per unit changes."}, {"q": "Do I still need air cooling with a CDU?", "a": "Yes. Cold plates take most of the heat from the processors, but power supplies, drives, network gear and the CDU itself still heat the room. Size the air side for that remainder."}]
---

## 1. What a CDU is sized against

A coolant distribution unit sits between two loops. The **secondary loop** runs through the cold plates in the racks. The **primary loop** is the building's facility water. The CDU pumps the secondary loop and moves its heat across a heat exchanger into facility water. Liquid-to-air CDUs reject the heat to room air instead; they suit a few liquid racks in an air-cooled room and are sized the same way.

Three numbers decide the size: the **heat to liquid** (kW), the **temperature rise** across the racks (ΔT), and the **facility water temperature** the CDU has to work with.

## 2. Heat to liquid per rack

Start with the rack's power at full load. Not all of it goes into the coolant: power supplies, network switches and drives are often air-cooled. If the rack maker gives the split, use it. If not, plan the liquid loop for the whole rack power and size the air side separately for what you expect to stay in the air. Both errors then fall on the safe side.

Example: a GB200 NVL72 rack draws approximately 120 kW, and the maker states a 120 kW cooling capacity for the rack (see the [GB200 NVL72 guide](/resources/guides/gb200-nvl72-power-and-cooling-per-rack/) for the sources). Plan 120 kW to liquid per rack.

## 3. Flow from kW and ΔT

The heat a liquid carries is flow × specific heat × temperature rise. For water (specific heat about 4.18 kJ/kg·K, about 1 kg per litre) that gives:

```
flow (L/min) ≈ 14.3 × kW ÷ ΔT (K)        water
flow (L/min) ≈ 15   × kW ÷ ΔT (K)        25 % propylene glycol, approximate
```

| Heat to liquid | ΔT 8 K | ΔT 10 K | ΔT 12 K |
|---|---|---|---|
| 40 kW | 72 L/min | 57 L/min | 48 L/min |
| 120 kW | 215 L/min | 172 L/min | 143 L/min |
| 960 kW (8 racks × 120 kW) | 1,716 L/min | 1,373 L/min | 1,144 L/min |

A larger rise means less flow, smaller pipes and less pump power, but a warmer return and less margin at the chips. Use the supply temperature and rise the rack maker allows; then check the per-rack minimum flow they state, because a rack may need more flow than the heat alone suggests.

## 4. The CDU's rating at your facility water temperature

A CDU's capacity is quoted at given conditions: a facility water supply temperature, a secondary supply temperature, and the difference between them (the **approach**). The same unit carries less heat when the facility water is warmer or the approach is tighter. Ask for the capacity at **your** facility water temperature and your secondary supply setpoint, and size against that figure.

Also check:
- **Pump head:** the CDU's pump must deliver the full flow against the pressure drop of the manifolds, hoses, quick disconnects and cold plates at the far end of the loop.
- **Filtration and coolant quality:** cold plates have fine channels; the CDU's filter and the coolant chemistry protect them.
- **Its own power:** a CDU draws power for pumps and controls, and that power becomes heat in the room. Our device database lists [CDU power by model](https://rack-density.com/devices/cdu/), estimated where the maker gives none.

## 5. Redundancy: N+1 and what one unit carries

Size for N, then add one: if two units carry the load, install three. Check that the remaining units can carry the full load at the facility water temperature you will have on the hottest day, and that every rack's loop can be fed from more than one unit (a common header, or valves to switch). A CDU that serves one row alone is a single point of failure for that row, however many spares sit elsewhere.

## 6. Worked example: one row of eight 120 kW GPU racks

| Step | Arithmetic | Result |
|---|---|---|
| Heat to liquid | 8 racks × 120 kW | 960 kW |
| Secondary flow at ΔT 10 K | 14.3 × 960 ÷ 10 | ≈ 1,373 L/min |
| Units needed (example rating 750 kW at your water temperature) | 960 ÷ 750 = 1.28 → round up | 2 units |
| With N+1 | 2 + 1 | 3 units |
| Load per unit, all running | 960 ÷ 3 | 320 kW each (43 %) |
| Load per unit, one failed | 960 ÷ 2 | 480 kW each (64 %) |

The 750 kW rating is an example; use the figure your CDU's maker gives for your facility water temperature. The last two rows are the check that matters: with one unit out, the other two must carry the row with margin.

## 7. What a spreadsheet will not tell you

The row above passes on paper. The questions that cause trouble come later: which racks lose coolant when one CDU trips and its valves are closed, how fast those racks reach their thermal limit, and whether the air side can carry the heat that still goes to room air. Those are failure questions. In DC Sim you list the CDUs, manifolds and the racks each one serves in the template's Liquid sheet; it adds up the liquid load against each CDU's capacity, flags CDU pumps that are not on UPS, and lets you simulate a manifold leak to see which racks lose coolant, before you commission the row. Its temperatures are estimates from a zonal model, not CFD.
