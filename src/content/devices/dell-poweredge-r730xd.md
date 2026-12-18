---
device: "server/dell/poweredge-r730xd"
title: "Dell PowerEdge R730xd Specs: Drives, CPU, RAM and Power"
description: "Dell PowerEdge R730xd is a 2U storage server with up to 24 front 2.5-inch or 12 3.5-inch bays, two Xeon E5-2600 v3/v4 sockets and 3 TB of DDR4."
aka: ["Dell R730xd", "PowerEdge R730xd", "R730xd"]
updated: "2026-12-18"
cover:
  kind: "rack"
  u: 2
  lines: ["2U, 2× Xeon E5-2600 v3 / v4", "24 DIMMs DDR4, up to 3 TB", "24× 2.5\" or 12× 3.5\" front bays", "up to 131.6 TB internal", "495 to 1100 W PSUs", "about 280 W typical (estimate)"]
faq:
  - q: "What are the Dell PowerEdge R730xd specs?"
    a: "Dell's R730xd spec sheet lists a 2U server with up to two Intel Xeon E5-2600 v4 processors, 24 DDR4 DIMM slots, up to 3 TB of memory at up to 2400 MT/s and up to 131.6 TB of internal storage."
  - q: "How many drives does the R730xd hold?"
    a: "Dell's technical guide lists up to 24 front 2.5-inch bays or 12 front 3.5-inch bays, with an optional rear flex bay for two more 2.5-inch drives. The 12-bay model can take four more 3.5-inch drives in a middle tray."
  - q: "Where is the Dell R730xd datasheet?"
    a: "Dell publishes the PowerEdge R730xd Spec Sheet and the PowerEdge R730 and R730xd Technical Guide. Both are linked in the sources on this page."
  - q: "What is the difference between the R730 and the R730xd?"
    a: "Both are 2U two-socket servers on Xeon E5-2600 v3/v4 with 24 DIMM slots. The R730xd adds drive bays: 12 instead of 8 front 3.5-inch bays, or 24 instead of 16 front 2.5-inch bays, plus optional rear flex bays."
  - q: "How much power does an R730xd use?"
    a: "Our estimates are about 95 W idle, 280 W at typical load and 750 W at most. At typical draw running 24/7 that is about 204 kWh a month, or about €61 at €0.30/kWh."
sources:
  - title: "Dell PowerEdge R730 and R730xd Technical Guide"
    url: "https://i.dell.com/sites/doccontent/shared-content/data-sheets/en/Documents/Dell-PowerEdge-R730-and-R730xd-Technical-Guide-v1-7.pdf"
  - title: "Dell PowerEdge R730xd Spec Sheet (German)"
    url: "https://i.dell.com/sites/doccontent/shared-content/data-sheets/de/Documents/dell-poweredge-r730xd-spec-sheet.pdf"
  - title: "Dell PowerEdge R730xd Owner's Manual"
    url: "https://dl.dell.com/topicspdf/poweredge-r730xd_owners-manual_en-us.pdf"
---
The Dell PowerEdge R730xd is a 13th-generation, two-socket 2U rack server built for local storage. Dell's technical guide lists up to 24 front 2.5-inch or 12 front 3.5-inch hot-plug bays, and the spec sheet lists up to 3 TB of DDR4 memory and up to 131.6 TB of internal storage.

## What are the Dell R730xd specs?

| Spec | Value |
| --- | --- |
| Form factor | 2U, two sockets |
| CPU family | Intel Xeon E5-2600 v3 or v4 |
| Memory slots | 24 × DDR4 DIMM |
| Memory limit | 3 TB, up to 2400 MT/s |
| Front drive bays | Up to 24 × 2.5-inch or 12 × 3.5-inch |
| Rear flex bay | Optional, 2 × 2.5-inch |
| Maximum internal storage | 131.6 TB (Dell spec sheet) |
| Dimensions, H × W × D | 87.3 × 444.0 × 684.0 mm |

Dell's R730xd Owner's Manual lists up to two Intel Xeon E5-2600 v3 or v4 processors. Dell's R730xd spec sheet lists 24 DDR4 slots taking 4 GB to 128 GB DIMMs, up to 3 TB of memory and speeds up to 2400 MT/s.

## How many R730xd bays can I use for data?

Start with a photograph of the actual front and rear bays. Mark each position as boot, data, spare or empty. For each empty bay, confirm that the backplane, controller connection and carrier are present. Count the positions that accept your drive size before calculating usable capacity after redundancy. Keep optional rear bays out of the total until the seller confirms the kit.

## Which drive layouts does the R730xd support?

Dell's PowerEdge R730 and R730xd Technical Guide lists three front layouts for the R730xd: 24 × 2.5-inch, 12 × 3.5-inch, or 8 × 3.5-inch plus 18 × 1.8-inch drives. Drives can be SAS, SATA or NL-SAS hard drives, or SAS and SATA SSDs, and an optional rear flex bay adds two 2.5-inch drives.

The owner's manual shows how the 12-bay chassis can hold four more 3.5-inch drives in a middle tray. The technical guide lists up to 99.6 TB using sixteen 6 TB drives and two 1.8 TB drives. Dell's R730xd spec sheet raises that figure to 131.6 TB with sixteen 8 TB NL-SAS drives and the same two 1.8 TB drives.

## R730xd vs R730

According to Dell's technical guide, the R730xd uses the same 2U chassis size, processors and memory as the [Dell PowerEdge R730](/devices/server/dell/poweredge-r730/) and adds drive bays.

| Drive layout | R730 | R730xd |
| --- | --- | --- |
| Front 3.5-inch bays | Up to 8 | Up to 12 |
| Front 2.5-inch bays | Up to 16 | Up to 24 |
| Rear flex bays | None | 2 optional 2.5-inch bays |
| Maximum internal storage in Dell's spec sheets | 64 TB | 131.6 TB |

## Which power supplies are listed?

Dell's R730xd spec sheet lists a 750 W Titanium AC supply, 495 W, 750 W and 1100 W Platinum AC supplies, and an 1100 W DC supply.

## How much power does an R730xd use?

Our estimates are about 95 W idle, 280 W at typical load and 750 W at most. Running 24/7 at typical draw that is about 204 kWh a month, or about €61 at €0.30/kWh. A full set of spinning 3.5-inch drives adds to the draw, and SSDs or fewer drives lower it, so measure at the wall before you plan a rack around it.
