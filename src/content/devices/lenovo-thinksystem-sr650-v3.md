---
device: server/lenovo/thinksystem-sr650-v3
title: Lenovo ThinkSystem SR650 V3 Specs, Storage and Power
description: 'Lenovo ThinkSystem SR650 V3: 2U rack server, one or two Xeon Scalable processors and 32 DIMM slots. Typical draw is 490 W, our estimate.'
aka:
- Lenovo SR650 V3
- ThinkSystem SR650 Gen 3
updated: "2026-12-18"
cover:
  kind: rack
  u: 2
  front: bays
  lines:
  - 2U rack server
  - 1 or 2 Xeon Scalable CPUs
  - 32 DIMM slots with two CPUs
  - Up to 40 x 2.5-inch drives
  - 490 W typical (our estimate)
faq:
- q: How many processors does the SR650 V3 support?
  a: It supports one or two fourth- or fifth-generation Intel Xeon Scalable processors, with supported options up to 64 cores each.
- q: How many memory slots does it have?
  a: There are 32 DIMM slots with two processors, or 16 per processor. Lenovo lists up to 8TB using 256GB 3DS RDIMMs.
- q: How many drives can it hold?
  a: Lenovo lists up to 40 2.5-inch or 20 3.5-inch drive bays. The available combination depends on the chassis configuration.
- q: How much electricity does it use?
  a: Typical consumption is 490 W, our estimate. See the running cost section for the monthly electricity estimate.
- q: How does the V3 differ from the SR650 V2?
  a: Lenovo compares DDR4 memory in the V2 with DDR5 in the V3. Its V3 specifications also list an OCP 3.0 slot with a PCIe 5.0 x16 host interface.
sources:
- title: Lenovo ThinkSystem SR650 V3 Server Product Guide
  url: https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server
---

The Lenovo ThinkSystem SR650 V3 is a 2U rack server supporting one or two fourth- or fifth-generation Intel Xeon Scalable processors. With two processors it provides 32 DIMM slots, while storage configurations reach up to 40 2.5-inch or 20 3.5-inch drive bays.

## What are the main platform limits?

Lenovo lists supported processors with up to 64 cores each. Memory capacity reaches 8TB with 32 x 256GB 3DS RDIMMs. Check the installed processors and memory.

| Spec | Value |
| --- | --- |
| Rack height | 2U |
| Processors | One or two Xeon Scalable |
| Memory slots | 32 with two processors |
| Maximum RDIMM memory | 8TB |
| Catalog chassis depth | 766 mm |

## Will the quoted SR650 V3 support a later storage expansion?

Draw the intended drive layout twice, for delivery and for the final build. Ask the supplier to mark the backplanes, cables, controllers and risers required for each. Check the final layout against the processor count on the quote. A planned expansion that needs another controller may also take the slot reserved for a network adapter.

## Which storage and network options matter?

Lenovo lists SAS/SATA, NVMe and AnyBay drive configurations. AnyBay supports SAS, SATA or NVMe. An internal M.2 module supports up to two M.2 drives. Check the installed drive-bay combination.

Networking uses a dedicated OCP 3.0 SFF slot with a PCIe 5.0 x16 host interface. Expansion can reach 12 PCIe slots, plus the OCP slot, depending on configuration. Some slots require two processors.

## What are its power consumption and running cost?

The catalog's 163 W idle, 490 W typical and 1,150 W maximum figures are each our estimate. Continuous typical operation uses about 358 kWh a month, about €107 at €0.30/kWh.

## How does it compare with the SR650 V2?

Lenovo's comparison lists DDR4 up to 3200 MHz for the V2 and DDR5 up to 4800 MHz for the V3. The V3 standard specifications also allow up to 5600 MHz at one DIMM per channel. Check the processor and memory configuration for that upper speed.

## What should you check before buying or racking it?

The catalog records a 445 mm body width, 87 mm height, 766 mm depth and 38.8 kg weight. Check the drive arrangement, risers, OCP adapter and installed processor count against Lenovo's configuration rules. Our estimate of airflow direction is front to back.
