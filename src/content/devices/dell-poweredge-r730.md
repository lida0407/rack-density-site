---
device: "server/dell/poweredge-r730"
title: "Dell PowerEdge R730 Specs: CPU, RAM, Drives and Power"
description: "Dell PowerEdge R730 is a 13th-generation 2U server with two Xeon E5-2600 v3/v4 sockets, 24 DIMM slots and typical draw of 240 W (our estimate)."
aka: ["Dell R730", "PowerEdge R730"]
updated: "2026-12-18"
faq:
  - q: "Which generation is the Dell R730?"
    a: "The PowerEdge R730 is a Dell 13th-generation, two-socket 2U rack server."
  - q: "Which processors and memory does it support?"
    a: "It supports up to two Intel Xeon E5-2600 v3 or v4 processors. Its 24 DDR4 DIMM slots support RDIMM and LRDIMM, up to 3 TB and up to 2400 MT/s."
  - q: "How many drive bays does the R730 offer?"
    a: "It offers up to 16 hot-plug 2.5-inch or eight hot-plug 3.5-inch SAS/SATA drive bays. The R730xd is a separate storage-dense sibling."
  - q: "Does it include iDRAC8?"
    a: "Yes. iDRAC8 Express with Lifecycle Controller is standard, with Enterprise available as an upgrade."
  - q: "What does an R730 cost to run at typical load?"
    a: "Our estimate is 240 W at typical load, about 175 kWh a month running 24/7, or about €53 a month at €0.30/kWh."
  - q: "What changes with the R740?"
    a: "The R740 uses Xeon Scalable processors, supports DDR4 up to 2933 MT/s and has iDRAC9. Its network daughter card options include 25GbE."
sources:
  - title: "Dell PowerEdge R730 Spec Sheet"
    url: "https://i.dell.com/sites/doccontent/shared-content/data-sheets/en/Documents/Dell-PowerEdge-R730-Spec-Sheet.pdf"
  - title: "Dell PowerEdge R730 and R730xd Technical Guide"
    url: "https://i.dell.com/sites/doccontent/shared-content/data-sheets/en/Documents/Dell-PowerEdge-R730-and-R730xd-Technical-Guide-v1-7.pdf"
  - title: "Dell PowerEdge R730 Owner's Manual"
    url: "https://dl.dell.com/topicspdf/poweredge-r730_owners-manual_en-us.pdf"
  - title: "Dell PowerEdge R740 Spec Sheet"
    url: "https://i.dell.com/sites/csdocuments/Shared-Content_data-Sheets_Documents/en/poweredge-r740-spec-sheet.pdf"
---
The Dell PowerEdge R730 is a 13th-generation, two-socket 2U rack server. It supports Intel Xeon E5-2600 v3 or v4 processors, 24 DDR4 DIMM slots and hot-plug SAS/SATA storage.

## What are the Dell R730 CPU and memory limits?

The R730 uses the Intel C610 chipset and supports up to two processors. Dell's spec sheet lists Xeon E5-2600 v4 options with 4 to 22 cores, while the owner's manual covers both v3 and v4 processors.

| Spec | Value |
| --- | --- |
| Form factor | 2U, two sockets |
| CPU family | Intel Xeon E5-2600 v3 or v4 |
| Memory slots | 24 × DDR4 DIMM |
| Memory limit | 3 TB, up to 2400 MT/s |
| Drive bays | Up to 16 × 2.5-inch or 8 × 3.5-inch |
| Dimensions, H × W × D | 87.3 × 444.0 × 684.0 mm |

Memory options include RDIMM and LRDIMM, with DIMM capacities from 4 GB to 128 GB.

## Can I reuse my R730 memory in a replacement host?

Copy the part number, capacity and type from each installed module. Group the modules by processor and slot, then compare that layout with the replacement server’s memory population guide. A match on DDR4 alone leaves open whether the destination supports the module type and the proposed mix. Price any missing modules before comparing a bare server with a populated one.

## Which drive bays and RAID controllers are available?

The drive configurations support SAS or SATA HDDs and SSDs in hot-plug bays. Dell lists a maximum of 64 TB for the eight-bay 3.5-inch configuration using 8 TB NL-SAS drives.

Internal controller options are PERC S130 software RAID, H330, H730 and H730P. The H830 handles external storage. The R730xd is the storage-dense sibling and has a separate device page.

## R730 vs R730xd: which drive layout?

According to Dell's PowerEdge R730 and R730xd Technical Guide, the R730xd is the storage-dense sibling of the R730 in the same 2U chassis: it raises the front bays from 8 to 12 for 3.5-inch drives, or from 16 to 24 for 2.5-inch drives. Full specs are on the [Dell PowerEdge R730xd](/devices/server/dell/poweredge-r730xd/) page.

| Drive layout | R730 | R730xd |
| --- | --- | --- |
| Front 3.5-inch bays | Up to 8 | Up to 12 |
| Front 2.5-inch bays | Up to 16 | Up to 24 |
| Rear flex bays | None | 2 optional 2.5-inch bays |
| Maximum internal storage in Dell's spec sheets | 64 TB | 131.6 TB |

## What PCIe and network options does it have?

Expansion reaches seven PCIe 3.0 slots plus a dedicated PERC slot. The server supports up to two internal GPU accelerators.

Network daughter card choices are four 1GbE ports, two 10GbE plus two 1GbE ports, or four 10GbE ports.

## Which power supplies and management features are listed?

Power supply choices include Titanium 750 W AC, Platinum 495 W, 750 W or 1100 W AC, and 1100 W DC. Management uses iDRAC8 with Lifecycle Controller. Express is included by default, Enterprise is an upgrade, and IPMI 2.0 is supported.

## How much power does an R730 use in a homelab?

Our estimates are about 80 W idle, 240 W at typical load and 750 W at most. Running 24/7 at typical draw that is about 175 kWh a month, or about €53 at €0.30/kWh. Fewer DIMMs, one CPU and SSDs instead of spinning disks pull the real figure down, so measure at the wall before you plan a rack around it.

## What are the key R730 versus R740 differences?

- The R730 uses Xeon E5-2600 v3/v4; the R740 uses Xeon Scalable, with listed options up to 28 cores per processor.
- Both have 24 DDR4 slots and a 3 TB DDR4 limit. Listed speeds reach 2400 MT/s on R730 and 2933 MT/s on R740.
- Management changes from iDRAC8 to iDRAC9. R740 network daughter card options add two 25GbE ports.
- The R740 takes up to 8 PCIe 3.0 slots and three double-width GPUs (R730: 7 slots, two GPUs), and adds BOSS M.2 boot.
- Our estimate for typical draw rises from 240 W on the R730 to 280 W on the R740.
