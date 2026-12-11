---
device: switch/dell/s5248f-on
title: Dell PowerSwitch S5248F-ON Specs, Ports and Power
description: 'Dell PowerSwitch S5248F-ON is a 1U switch with 48 25GbE SFP28 ports, four 100GbE QSFP28 ports and two 200GbE ports. Typical draw: 340 W, our estimate.'
aka:
- Dell S5248F-ON
- Dell EMC Networking S5248F-ON
- PowerSwitch S5248F
updated: '2026-12-01'
cover:
  kind: rack
  u: 1
  front: ports
  lines:
  - 1U multilayer switch
  - 48 x 25GbE SFP28
  - 4 x 100GbE QSFP28
  - 2 x 200GbE QSFP28-DD
  - 340 W typical (our estimate)
faq:
- q: How many 25GbE ports does the S5248F-ON have?
  a: It has 48 25GbE SFP28 ports, plus four 100GbE QSFP28 ports and two QSFP28-DD ports.
- q: What do the QSFP28-DD ports provide?
  a: Dell describes two 100GbE connections per QSFP28-DD port, or 200GbE per port in total.
- q: Can it run with one power supply?
  a: Yes. Dell requires two PSUs for full redundancy and a blank plate in the unused slot when running one PSU.
- q: What is the estimated monthly electricity cost?
  a: At 340 W typical, our estimate, continuous operation uses 248 kWh monthly. That costs about €74 at €0.30/kWh.
- q: Can fan airflow directions be mixed?
  a: No. Dell requires every fan and PSU in the configuration to use the same airflow direction.
sources:
- title: Dell EMC SmartFabric OS10 Switch Configuration Guide for VxRail 4.7
  url: https://dl.dell.com/manuals/common/dell_emc_vxrail_47_os10_switch_configuration_guide_august_2019.pdf
- title: Dell PowerSwitch SmartFabric OS10 with Cisco ACI Deployment Guide
  url: https://www.dell.com/en-us/infohub/articles/dell-powerswitch-smartfabric-os10-with-cisco-aci-deployment-guide
- title: 'S5200F-ON Series Installation Guide: Power supplies'
  url: https://www.dell.com/support/manuals/en-ca/networking-s5248f-on/s5200-on_install_pub/power-supplies?guid=guid-3027a575-3800-4d15-b96a-bb328319f656&lang=en-us
- title: 'S5200F-ON Series Installation Guide: Fans'
  url: https://www.dell.com/support/manuals/en-nz/networking-s5232f-on/s5200-on_install_pub/fans?guid=guid-e31cf0ff-66d2-49d4-a5b9-62cdf0553388&lang=en-us
- title: 'S5200F-ON Series Setup Guide: Unpack'
  url: https://www.dell.com/support/manuals/en-us/networking-s5248f-on/s5200f-on_setup_pub/unpack?guid=guid-5c2c1b56-76a2-43d2-85c8-992187c0d202&lang=en-us
---

The Dell PowerSwitch S5248F-ON is a 1U multilayer switch with 48 25GbE SFP28 ports. It also has four 100GbE QSFP28 ports and two 200GbE QSFP28-DD ports, which Dell describes as two 100GbE connections per port.

## What are the main port and chassis specifications?

| Spec | Value |
| --- | --- |
| Rack space | 1U |
| SFP28 ports | 48 x 25GbE |
| QSFP28 ports | 4 x 100GbE |
| QSFP28-DD ports | 2 x 200GbE total per port |
| Catalog chassis depth | 460 mm |

Keep the connector types alongside the speeds when comparing listings. Ask the seller to identify which cables and modules are included before building the purchase list for your installation.

## How much power does it draw and cost to run?

The catalog estimates 190 W idle and 340 W typical. Dell lists a 647 W maximum in its [S5200 series specification sheet](https://i.dell.com/sites/csdocuments/Product_Docs/en/Dell-EMC-Networking-s5200-series-specsheet.pdf). For continuous operation, 340 W × 730 hours / 1000 equals 248.2 kWh per month. At €0.30/kWh, allow about €74 monthly.

Use that figure for an initial budget. Measure the installed switch to replace the estimate with a reading for your configuration.


## What should you check on a used switch?

Dell's unpacking checklist includes two hot-swappable PSUs, four hot-swappable fan units and rail kits. Ask the seller to show these items. The switch can operate with one PSU, but two are required for full redundancy. Dell also requires a blank plate in the unused PSU slot when running one supply.

## Which airflow direction fits your rack?

The catalog lists I/O-to-PSU and PSU-to-I/O airflow variants. Dell requires all fans and PSUs in a configuration to share the same direction. Check the installed modules together before ordering replacements. Plan the rack position around that direction and check the available depth against the catalog dimensions, including space for your connections.
