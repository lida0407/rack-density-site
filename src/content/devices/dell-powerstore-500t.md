---
device: storage/dell/powerstore-500t
title: 'Dell PowerStore 500T Specs: Drives, Ports and Power'
description: "See Dell PowerStore 500T storage specs for a 2U chassis, 25 NVMe drive slots and two nodes, plus the estimated 580 W typical power draw."
aka:
- Dell EMC PowerStore 500T
- PowerStore 500
updated: '2026-12-01'
cover:
  kind: rack
  u: 2
  front: bays
  lines:
  - 2U all-NVMe base enclosure
  - 25 x 2.5-inch drive slots
  - Two storage nodes
  - 1 GbE management per node
  - 580 W typical (our estimate)
faq:
- q: How many drives fit in the base enclosure?
  a: The base enclosure has 25 slots for 2.5-inch NVMe drives. Dell specifies a minimum of six NVMe SSDs for an SSD configuration.
- q: Does the PowerStore 500T support expansion shelves?
  a: Dell documents up to three NVMe expansion enclosures per appliance. Check that the required 4-port cards are installed.
- q: What is typical power consumption?
  a: Typical consumption is 580 W, our estimate. See the running cost section for the monthly electricity estimate.
- q: How does its cache differ from the PowerStore 1200?
  a: The 500 uses internal DRAM for write caching and has no NVMe NVRAM drives. Dell lists two NVMe NVRAM drives for the 1200.
- q: How much rack space does it need?
  a: The base enclosure occupies 2U. The catalog lists 798 mm depth and 38 kg weight, so check shelf or rail compatibility and available cabinet depth.
sources:
- title: 'Dell PowerStore: Introduction to Gen 1 & Gen 2 Platforms'
  url: https://www.dell.com/en-us/infohub/articles/dell-powerstore-introduction-to-gen-1-gen-2-platforms
---

Dell PowerStore 500T is an all-flash storage appliance with two nodes in a 2U base enclosure. It holds up to 25 NVMe 2.5-inch drives, with separate service and management connections on each node.

## What are the main specifications?

The catalog lists a 798 mm depth and 38 kg weight. Check cabinet depth and mounting hardware.

| Spec | Value |
| --- | --- |
| Base enclosure | 2U, two nodes |
| Base drive slots | 25 x 2.5-inch NVMe |
| SSD starting configuration | At least six NVMe SSDs |
| Catalog depth | 798 mm |
| Typical draw | 580 W, our estimate |

## Which ports and expansion options matter?

Each node has a dedicated 1 GbE service port and a separate 1 GbE management port. Dell documents a standard fixed 10 GbE optical 2-port card and up to two optional I/O modules per node. Request the installed module inventory.

The appliance supports up to three NVMe expansion enclosures. Ports 2 and 3 of the optional 4-port card provide the back-end connections for those shelves. Check that card configuration before planning expansion.

## What does it cost to run continuously?

Typical draw is 580 W, our estimate; idle draw is 260 W, our estimate. Continuous typical operation uses about 423 kWh a month, about €127 at €0.30/kWh.

## How does it compare with the PowerStore 1200?

The 500 uses internal DRAM for write caching and has no NVMe NVRAM drives. Dell lists two NVMe NVRAM drives for the PowerStore 1200. Both belong to the two-node, 2U platform family.

## What should you check before buying used?

Request photographs of both nodes and an inventory of installed drives and I/O modules. Dell requires matching I/O module configurations between nodes. Check the power supply labels: Dell documents AC and DC configurations and says they cannot be converted between those power types. Allow front-to-rear airflow and access to rear connections.
