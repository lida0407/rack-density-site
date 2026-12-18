---
device: server/cisco/ucs-c240-m7
title: 'Cisco UCS C240 M7 Specs: Memory, Storage and Power'
description: 'Cisco UCS C240 M7: 2U rack server with 32 DDR5 DIMM slots, up to 8 TB RAM and 480 W typical power consumption, our estimate.'
aka:
- Cisco C240 M7
- UCS C240 M7 rack server
updated: "2026-12-18"
cover:
  kind: rack
  u: 2
  front: bays
  lines:
  - Up to 64 cores per socket
  - 32 DDR5 DIMM slots
  - Up to 8 TB memory
  - Up to 4 PCIe 5.0 slots
  - 480 W typical (our estimate)
faq:
- q: How much memory does the Cisco UCS C240 M7 support?
  a: It has 32 DDR5 DIMM slots and supports up to 8 TB of memory.
- q: What is its typical power consumption?
  a: 480 W is our estimate for typical consumption. At 730 hours per month and €0.30/kWh, that is about €105 per month.
- q: Does every C240 M7 take SAS or SATA drives?
  a: No. Cisco's installation guide describes a front-drive configuration in which SAS/SATA drives are not supported, so check the exact chassis before ordering disks.
- q: Can a single-CPU C240 M7 use NVMe drives?
  a: Cisco requires two CPUs in C240 M7 systems with any NVMe drives.
- q: How deep is the server?
  a: The chassis is 775 mm deep, or 800 mm with the bezel. Allow additional rack space for cabling.
sources:
- title: Cisco UCS C240 M7 Rack Server Data Sheet
  url: https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c240-m7-rack-server-ds.html
- title: 'Cisco UCS C240 M7 Server Installation and Service Guide: System Overview'
  url: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C240M7/install/b-cisco-c240-m7-install/m-system-overview.html
- title: 'Cisco UCS C240 M7 Server Installation and Service Guide: Server Specifications'
  url: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C240M7/install/b-cisco-c240-m7-install/m-specifications.html
- title: Cisco UCS C240 M6 Rack Server Data Sheet
  url: https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c240-m6-rack-server-ds.html
---

The Cisco UCS C240 M7 is a 2U rack server supporting fourth-generation or fifth-generation Intel Xeon Scalable processors. It provides 32 DDR5 DIMM slots, up to 8 TB of memory and processor options with up to 64 cores per socket.

## What are the main specifications?

Memory and expansion depend on the configuration you buy. Cisco lists up to four PCIe 5.0 expansion slots, so check the installed risers before planning add-in cards.

| Spec | Value |
| --- | --- |
| Rack height | 2U |
| Memory slots | 32 DDR5 DIMMs |
| Maximum memory | 8 TB |
| PCIe 5.0 expansion | Up to 4 slots |
| Typical power | 480 W, our estimate |

## What should I record before moving a C240 M7?

Record the chassis variant, management mode and adapter positions. Label the management connection separately from the workload links, then map each cable to its switch and port. If the destination uses a different management setup, ask the receiving team who will own the boot policy and network configuration before scheduling the move.

## Which storage version should you choose?

Cisco's installation guide describes a front-drive configuration in which SAS/SATA drives are not supported. Check the full chassis identifier before ordering disks.

Cisco also requires dual CPUs in C240 M7 systems with any NVMe drives. For a used system, confirm the installed processor count alongside the backplane and drive configuration.

## How much electricity does it use?

Our estimate is 480 W typical, with 160 W idle and 1150 W maximum also being our estimates. Treat these catalog figures as planning assumptions for the server you intend to configure.

Using 730 hours per month, 480 W × 730 / 1000 gives 350.4 kWh monthly. At €0.30/kWh, that costs about €105 per month. Use a measured average from your own system when refining the budget.

## How does it compare with the C240 M6?

The C240 M6 uses third-generation Intel Xeon Scalable processors and has 32 DDR4 DIMM slots. The M7 retains the same memory-slot count while moving to DDR5 and fourth-generation or fifth-generation processors. Check the exact CPU and memory configuration when comparing listings.

## What should you check before installation?

Reserve 2U and check rack depth: the chassis measures 775 mm, increasing to 800 mm with its bezel. Leave room for cable routing beyond those dimensions. The catalog lists front-to-rear airflow, so plan the rack around that direction.

Check the power supplies as well. Cisco requires both supplies to be identical. Include the chassis variant, risers, processor count and matching supplies in your used-server checklist.
