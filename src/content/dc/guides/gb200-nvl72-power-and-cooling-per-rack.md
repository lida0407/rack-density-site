---
title: "GB200 NVL72 power and cooling per rack: kW, flow, room"
description: "How much power a GB200 NVL72 rack draws (about 120 kW), how it is fed and cooled, the coolant flow it needs, and how many fit in 1 MW. With the maker's sources."
h1: "GB200 NVL72 power and cooling per rack"
directAnswer: "A GB200 NVL72 rack draws approximately 120 kW, according to the maker's DGX rack-scale user guide, and the maker gives a 120 kW cooling capacity for the rack. It is liquid-cooled through cold plates, fed by eight power shelves of six 5.5 kW supplies with N+N redundancy (33 kW input per shelf). At a 10 K coolant rise one rack needs about 172 L/min of water; at a PUE of 1.3, 1 MW of facility power carries six racks (432 GPUs)."
section: "guides"
order: 3
updated: "2026-12-06"
related:
  - { href: "resources/guides/how-to-size-a-cdu/", label: "How to size a CDU for liquid-cooled racks", kind: "Guide" }
  - { href: "resources/guides/what-runs-out-first-ai-data-center/", label: "What runs out first in an AI data center?", kind: "Guide" }
  - { href: "resources/guides/rack-power-capacity-planning/", label: "Rack power capacity planning with the 80 % rule", kind: "Guide" }
faq: [{"q": "How many kW is a GB200 NVL72 rack?", "a": "Approximately 120 kW, as stated in the maker's DGX rack-scale systems user guide. The same guide covers GB200 and GB300 racks and does not say which variant the figure was written for; plan with 120 kW and check the figure for your exact configuration."}, {"q": "Is the GB200 NVL72 liquid-cooled?", "a": "Yes. Compute and switch trays are cooled by cold plates on a liquid loop fed by a coolant distribution unit. The maker gives a 120 kW cooling capacity for the rack. The power shelves use air-cooled supplies, so some heat still goes to room air."}, {"q": "How much coolant flow does one rack need?", "a": "With water, flow in L/min is about 14.3 × kW ÷ ΔT. For 120 kW at a 10 K rise that is about 172 L/min; at 8 K about 215 L/min. Use the supply temperature, rise and minimum flow the maker specifies for the rack."}, {"q": "How many GB200 NVL72 racks fit in 1 MW?", "a": "It depends on PUE. At 1.3, 1 MW of facility power is about 769 kW of IT, which carries six 120 kW racks (720 kW, 432 GPUs); a seventh would need 840 kW. At a PUE of 1.2 it is still six (833 kW of IT)."}, {"q": "How does this compare with a normal server rack?", "a": "A rack fed by two 32 A single-phase feeds at 230 V can carry about 5.9 kW with full A/B redundancy under the 80 % rule. One GB200 NVL72 rack draws about twenty times that."}]
---

## 1. The numbers, with sources

| Item | Value | Source |
|---|---|---|
| GPUs per rack | 72 Blackwell GPUs, 36 Grace CPUs (36 superchips) | maker's GB200 NVL72 product page |
| Trays | 18 compute trays (4 GPUs, 2 CPUs each), 9 switch trays | maker's product page and user guide |
| Rack power | approximately 120 kW | maker's DGX rack-scale systems user guide, hardware section |
| Power shelves | 8 shelves, six 5.5 kW air-cooled supplies each, N+N, 33 kW input per shelf | same user guide |
| Busbar | rated for 1,400 A | maker's open hardware contribution post |
| Cooling capacity | 120 kW per rack | same post |
| Cooling type | liquid, cold plates, fed by a CDU | maker's product page |

All values were read from the maker's pages on 21 November 2026; the full list of sources sits on the [GB200 NVL72 record in our device database](https://rack-density.com/devices/rack-system/nvidia/gb200-nvl72/). The user guide covers both GB200 and GB300 racks and does not say which one the ~120 kW figure was written for. The maker publishes no rack dimensions or weight on its web pages.

## 2. Feeding 120 kW

Eight power shelves at 33 kW input each is 264 kW of input capacity, about twice the rack's draw: that is the N+N redundancy. Half the shelves can carry the rack. Plan the upstream the same way: each of the two feeds must carry the whole rack under the 80 % rule, so each feed needs at least 120 ÷ 0.8 = 150 kW of capacity at its breaker, PDU or busway tap.

For scale: a rack fed by two 32 A single-phase feeds at 230 V gets 7.36 kW per feed, and 5.9 kW at 80 %. One GB200 NVL72 rack needs the capacity of about twenty of those racks.

## 3. Cooling 120 kW

Plan the liquid loop for the whole 120 kW, the maker's stated cooling capacity. With water:

| Coolant rise (ΔT) | Flow per rack | Flow for 8 racks |
|---|---|---|
| 8 K | ≈ 215 L/min | ≈ 1,716 L/min |
| 10 K | ≈ 172 L/min | ≈ 1,373 L/min |
| 12 K | ≈ 143 L/min | ≈ 1,144 L/min |

Flow = 14.3 × kW ÷ ΔT for water. Use the supply temperature, rise and per-rack minimum flow the maker specifies. Then size the air side too: the power shelves' supplies are air-cooled, and the CDUs, network racks and lighting all heat the room. Our guide on [sizing a CDU](/resources/guides/how-to-size-a-cdu/) works through a row of eight.

## 4. How many fit in 1 MW

| PUE | IT power from 1 MW | Racks at 120 kW | GPUs |
|---|---|---|---|
| 1.5 | 667 kW | 5 (600 kW) | 360 |
| 1.3 | 769 kW | 6 (720 kW) | 432 |
| 1.2 | 833 kW | 6 (720 kW) | 432 |
| 1.1 | 909 kW | 7 (840 kW) | 504 |

IT power = facility power ÷ PUE; racks = IT power ÷ 120 kW, rounded down. This assumes power is the limit. In many rooms it is not: liquid heat rejection, the air side or floor positions run out first. The [what-runs-out-first guide](/resources/guides/what-runs-out-first-ai-data-center/) checks all four for the same 1 MW.

## 5. Model it before you order

A row of these racks is a power chain, a cooling chain and a set of failure questions: what happens to the row if one UPS module trips, or one CDU's manifold leaks. DC Sim carries the GB200 NVL72 in its device catalog with the maker's figures, so you can place racks in a model of your room, read the power and cooling load per node, and fail the node you worry about. Values the maker does not publish are marked as estimates.
