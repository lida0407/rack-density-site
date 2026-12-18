---
device: server/nvidia/dgx-h200
title: 'NVIDIA DGX H200 Specs: GPUs, Memory and Power'
description: 'NVIDIA DGX H200: eight H200 GPUs, 1,128GB GPU memory and an 8U chassis. Standard configuration maximum power is 10.2 kW.'
aka:
- DGX H200 system
- NVIDIA DGX H200 server
updated: "2026-12-18"
cover:
  kind: rack
  u: 8
  front: vents
  lines:
  - 8 x NVIDIA H200 GPUs
  - 1,128 GB total GPU memory
  - 2 TB system memory
  - 897.1 mm maximum depth
  - 7,500 W typical (our estimate)
faq:
- q: How much GPU memory does DGX H200 have?
  a: It has eight H200 GPUs with 141GB each, giving 1,128GB total GPU memory. System memory is a separate 2TB.
- q: What is its maximum power draw?
  a: NVIDIA lists 10.2 kW for the standard configuration. The CTS custom thermal solution variant supports up to 14.3 kW.
- q: What is the monthly electricity cost?
  a: Typical consumption is 7,500 W, our estimate. See the running cost section for the monthly electricity estimate.
- q: How much rack space does it need?
  a: The system is 8U with a maximum depth of 897.1 mm and maximum weight of 130.45 kg.
- q: How does it compare with DGX H100?
  a: The shared user guide lists eight GPUs in each system. Total GPU memory increases from 640GB in DGX H100 to 1,128GB in DGX H200.
sources:
- title: 'NVIDIA DGX H100/H200 User Guide: Introduction'
  url: https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html
- title: NVIDIA DGX H200 Datasheet
  url: https://dam-cdn.nvd.orangelogic.com/AssetLink/2kadwg5l260j3f07hlngs58an1r5ga2k.pdf
---

The NVIDIA DGX H200 is an 8U system with eight H200 GPUs and 1,128GB of total GPU memory. It pairs those GPUs with two Intel Xeon 8480C processors and 2TB of system memory; NVIDIA lists 10.2 kW maximum power for the standard configuration.

## What are the main compute specifications?

Each H200 GPU has 141GB of memory. The two host processors have 56 cores each, and system memory uses 32 DIMMs.

| Spec | Value |
| --- | --- |
| GPUs | Eight NVIDIA H200 |
| Total GPU memory | 1,128 GB |
| System memory | 2 TB |
| Rack height | 8U |
| Standard configuration maximum | 10.2 kW |

## What belongs on a DGX H200 delivery plan?

Mark the intended rack position and record the loaded rack weight with the system installed. Ask the facility team to check the delivery route, lift access and floor rating at that position. For the power review, map each cord to its outlet and upstream feed. Compare the load remaining on each feed after a loss with the site limit. Keep the system maximum separate from the measured draw used for energy budgeting.

## What storage and network connections are included?

The shared H100/H200 user guide lists two 1.92TB NVMe M.2 SSDs in RAID 1 for the operating system. Data-cache storage uses eight 3.84TB NVMe U.2 self-encrypting drives in RAID 0.

For cluster networking, four OSFP ports serve eight single-port ConnectX-7 adapters. NVIDIA lists InfiniBand speeds up to 400Gbps.

## How much electricity does it use?

The catalog's 7,500 W typical draw is our estimate. Continuous typical operation uses about 5,475 kWh a month, about €1,643 at €0.30/kWh.

NVIDIA lists a 10.2 kW maximum for the standard configuration and up to 14.3 kW for the CTS custom thermal solution variant. Check the variant for power planning.

## How does it compare with DGX H100?

NVIDIA's shared guide lists eight GPUs in both systems. DGX H100 has 640GB total GPU memory, while DGX H200 has 1,128GB. Both use the guide's 8U mechanical specification.

## What should you check before placing it in a rack?

Allow for a maximum depth of 897.1 mm and maximum system weight of 130.45 kg. NVIDIA specifies 200 to 240 V AC input. The system has six power supplies configured for 4+2 redundancy and ships with six qualified locking power cords. Check the supplied cords, power arrangement and standard or CTS variant.
