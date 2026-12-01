---
device: server/huawei/atlas-800t-a2
title: 'Huawei Atlas 800T A2 Specs: Storage, Ports and Power'
description: 4U training server with eight 200GE RoCE ports and SATA/NVMe storage configurations. Typical draw is 3,800 W, our estimate.
aka:
- Atlas 800T A2 Training Server
- Huawei 800T A2
updated: '2026-12-01'
cover:
  kind: rack
  u: 4
  front: bays
  lines:
  - 8 x 200GE RoCE ports
  - 7 SATA + 3 NVMe option
  - 447 mm wide, 790 mm deep
  - 200 to 240 V AC input
  - 3800 W typical (our estimate)
faq:
- q: How many network ports does Huawei list?
  a: Huawei lists eight 200GE QSFP interfaces using RoCE.
- q: Which local storage layouts are listed?
  a: Huawei lists seven SATA plus three NVMe, eight SATA plus two NVMe, or four SATA plus six NVMe drives. These are alternative 2.5-inch layouts.
- q: What is the estimated monthly electricity cost?
  a: Typical consumption is 3,800 W, our estimate. See the running cost section for the monthly electricity estimate.
- q: How much rack space does it need?
  a: The catalog lists 4U and 70 kg. Huawei specifies 175 mm height, 447 mm width and 790 mm depth.
sources:
- title: 'Huawei Atlas 800T A2 Training Server: Product Specifications'
  url: https://e.huawei.com/cn/products/computing/ascend/atlas-800t-a2
---

The Huawei Atlas 800T A2 is a 4U training server with eight 200GE QSFP interfaces using RoCE. Huawei lists alternative local SATA and NVMe drive layouts, while the catalog's typical power draw is 3,800 W, our estimate.

## What are the main rack specifications?

Huawei specifies a chassis measuring 175 mm high, 447 mm wide and 790 mm deep. The catalog lists a 70 kg weight.

| Spec | Value |
| --- | --- |
| Rack space | 4U |
| Chassis depth | 790 mm |
| Network | 8 x 200GE QSFP, RoCE |
| AC supply range | 200 to 240 V |

## Which storage configurations are available?

Huawei lists three alternative local storage arrangements: seven SATA plus three NVMe drives, eight SATA plus two NVMe drives, or four SATA plus six NVMe drives. The listed drives are 2.5-inch. Ask which layout and drives are installed.

## What does its power draw cost?

Idle draw is 950 W, our estimate, and typical draw is 3,800 W, our estimate. The catalog records a maximum of 5,800 W. Continuous typical operation uses about 2,774 kWh a month, about €832 at €0.30/kWh.

## What should be checked for network planning?

The eight 200GE interfaces use QSFP connections and RoCE. Request photographs of the connections and a configuration inventory.

## What matters when buying a used unit?

Check the model, storage layout and supplied components. Compare rack depth and weight allowance with the documented dimensions and catalog weight. The catalog estimates front-to-back airflow; confirm the cooling arrangement. Check the AC supply against the manufacturer specification.
