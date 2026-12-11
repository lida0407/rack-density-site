---
device: server/nvidia/dgx-h100
title: 'NVIDIA DGX H100 Specs: Memory, Rack Space and Power'
description: "See NVIDIA DGX H100 specs for eight H100 GPUs, 640 GB of total GPU memory and an 8U chassis, plus the estimated 7,500 W typical power draw."
aka:
- DGX H100 640 GB
- NVIDIA DGXH100
updated: '2026-12-01'
cover:
  kind: rack
  u: 8
  front: vents
  lines:
  - 8 x NVIDIA H100 GPUs
  - 640 GB total GPU memory
  - 2 TB system memory
  - Intel Xeon 8480C CPUs
  - 7500 W typical (our estimate)
faq:
- q: How much GPU memory does DGX H100 have?
  a: NVIDIA lists 640 GB total GPU memory across eight H100 GPUs.
- q: How does DGX H200 differ in GPU memory?
  a: The same NVIDIA guide lists 1,128 GB total GPU memory for DGX H200, compared with 640 GB for DGX H100.
- q: What is the estimated monthly electricity cost?
  a: Typical consumption is 7,500 W, our estimate. See the running cost section for the monthly electricity estimate.
- q: How large and heavy is it?
  a: The catalog lists 8U, 897.1 mm depth and 130.45 kg weight.
- q: Can GPU power be capped?
  a: NVIDIA documents power limits through nvidia-smi and the out-of-band SMBPBI channel. The GPU PMU chooses the most conservative policy.
sources:
- title: 'NVIDIA DGX H100/H200 User Guide: Introduction'
  url: https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html
- title: 'NVIDIA DGX H100/H200 User Guide: Managing Power Capping'
  url: https://docs.nvidia.com/dgx/dgxh100-user-guide/power-capping.html
---

The NVIDIA DGX H100 is an 8U rack server with eight H100 GPUs and 640 GB total GPU memory. NVIDIA lists Intel Xeon 8480C CPUs and 2 TB system memory, while typical power draw is 7,500 W, our estimate.

## What are its main specifications?

| Spec | Value |
| --- | --- |
| GPUs | 8 x NVIDIA H100 |
| Total GPU memory | 640 GB |
| System memory | 2 TB |
| Rack space | 8U |

## What does the catalog say about rack planning?

The catalog records a depth of 897.1 mm, height of 356 mm and weight of 130.45 kg. Its airflow entry specifies front-to-back cooling and 1,105 CFM at 80% fan PWM.

## How much electricity does it use?

Idle draw is 1,800 W, our estimate, and typical draw is 7,500 W, our estimate. The catalog records a 10,200 W maximum. Continuous typical operation uses about 5,475 kWh a month, about €1,643 at €0.30/kWh.

## How does it compare with DGX H200?

NVIDIA's combined guide lists 1,128 GB total GPU memory for DGX H200 and 640 GB for DGX H100. Check the exact model if a listing uses an H100/H200 family label.

## What should be checked on a used system?

Ask for the current power-limit settings. NVIDIA documents host control through nvidia-smi and out-of-band control through SMBPBI. The GPU PMU selects the most conservative power policy.
