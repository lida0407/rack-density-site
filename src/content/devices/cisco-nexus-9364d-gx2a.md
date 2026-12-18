---
device: switch/cisco/nexus-9364d-gx2a
title: 'Cisco Nexus 9364D-GX2A Specs: Ports and Power'
description: "See Cisco Nexus 9364D-GX2A switch specs for 64 fixed 400G QSFP-DD ports, 51.2 Tbps bandwidth, a 2U chassis and an estimated 980 W typical draw."
aka:
- N9K-C9364D-GX2A
- Cisco N9364D-GX2A
updated: "2026-12-18"
cover:
  kind: rack
  u: 2
  front: ports
  lines:
  - 64 x 400G QSFP-DD
  - 2 x 1/10G SFP+
  - 51.2 Tbps bandwidth
  - 2U fixed-port switch
  - 980 W typical (our estimate)
faq:
- q: How many data ports does it have?
  a: Cisco lists 64 fixed 400G QSFP-DD ports and two fixed 1/10G SFP+ ports.
- q: How much electricity does it use?
  a: Typical consumption is 980 W, our estimate. See the running cost section for the monthly electricity estimate.
- q: How does it compare with the N9348D-GX2A?
  a: The N9348D-GX2A has 48 fixed 400G ports and 38.4 Tbps bandwidth. The 9364D-GX2A has 64 and 51.2 Tbps.
- q: How much rack space does it need?
  a: It occupies 2U. The catalog lists a 650 mm chassis depth and 18.2 kg weight.
sources:
- title: Cisco N9300-GX2 Series Fixed Switches Data Sheet
  url: https://www.cisco.com/site/us/en/products/collateral/networking/switches/nexus-9000-series-switches/nexus-9300-gx2-series-fixed-switches-data-sheet.html
- title: 'Cisco N9364D-GX2A Hardware Installation Guide: Overview'
  url: https://www.cisco.com/c/en/us/td/docs/dcn/hw/nx-os/nexus9000/9364d-gx2a/cisco-nexus-9364d-gx2a-nx-os-mode-switch-hardware-installation-guide/m_overview1.html
---

The Cisco Nexus 9364D-GX2A is a 2U fixed-port data-center switch with 64 fixed 400G QSFP-DD ports and two fixed 1/10G SFP+ ports. Cisco specifies 51.2 Tbps bandwidth, while the catalog's typical power figure is 980 W, our estimate.

## What are the main specifications?

| Spec | Value |
| --- | --- |
| Rack space | 2U |
| Main data ports | 64 x 400G QSFP-DD |
| Additional data ports | 2 x 1/10G SFP+ |
| Bandwidth | 51.2 Tbps |

## Which side of the rack should face the ports?

Start with the patch panels and mark the preferred cable route. Confirm the airflow direction of the installed fans and power supplies against the cold aisle before choosing the mounting orientation. Add the expected optics load to the power worksheet only if the switch estimate excludes it. Leave enough room to remove a transceiver with adjacent ports populated.

## Which ports should a buyer check?

Cisco's installation guide identifies an RJ-45 copper management port alongside the QSFP-DD and SFP+ data ports. Request a port-face photograph and the model label.

## What does its power draw cost?

Typical draw is 980 W, our estimate, and idle draw is 520 W, our estimate. The catalog records a maximum of 1,650 W. Continuous operation at the typical estimate uses about 715 kWh a month, about €215 at €0.30/kWh.

## How does it compare with the N9348D-GX2A?

Cisco lists 48 fixed 400G QSFP-DD ports and 38.4 Tbps bandwidth for the N9348D-GX2A, compared with 64 ports and 51.2 Tbps here.

## What should be checked for a used rack installation?

The catalog lists a 650 mm depth and 18.2 kg weight. Check mounting depth and cable space for the 2U position. Cisco specifies NXA-ACC-QDD-DC dust covers for unused ports. Request the model label and photographs of the supplied components, including those covers.
