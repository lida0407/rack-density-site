---
device: "sbc/radxa/rock-5b"
title: "Radxa ROCK 5B (ROCK 5 Model B) Specs, Power and Storage"
description: "Radxa ROCK 5B (ROCK 5 Model B) specs: RK3588 with 8 cores, up to 16 GB RAM, M.2 NVMe, 2.5GbE, 30 W+ USB-C power and about 7 W typical draw (our estimate)."
aka: ["ROCK 5 Model B", "Rock 5B"]
updated: "2026-12-01"
faq:
  - q: "Is ROCK 5B the same as ROCK 5 Model B?"
    a: "Yes. ROCK 5B and ROCK 5 Model B are names for the same board."
  - q: "What changes on the ROCK 5B+?"
    a: "The ROCK 5B+ offers up to 32 GB LPDDR5, onboard eMMC options and onboard Wi-Fi. Its two M.2 M Key slots each have two PCIe 3.0 lanes."
  - q: "Which storage options does ROCK 5B have?"
    a: "It has microSD, an eMMC module connector and an M.2 M Key slot for a 2280 NVMe SSD. M.2 SATA SSDs do not work."
  - q: "Which power supply does Radxa recommend?"
    a: "A USB-C supply rated above 30 W. Radxa recommends its own PD 30W adapter and names a 12 V / 4 A USB-C adapter as a suitable example."
  - q: "How much electricity does ROCK 5B use continuously?"
    a: "At our estimated typical draw of 7 W, running 24/7 uses about 5 kWh a month. That is about €2 a month at €0.30/kWh."
  - q: "Which operating systems does Radxa list?"
    a: "Radxa lists Debian-based Radxa OS and Android, plus third-party systems including Armbian and FydeOS."
sources:
  - title: "Radxa ROCK 5B Introduction"
    url: "https://docs.radxa.com/en/rock5/rock5b/getting-started/introduction"
  - title: "Radxa ROCK 5B Power Supply"
    url: "https://docs.radxa.com/en/rock5/rock5b/getting-started/power-supply"
---
Radxa ROCK 5B is a single-board computer based on the Rockchip RK3588, with eight CPU cores and up to 16 GB LPDDR4X memory. It combines 2.5 Gigabit Ethernet, an NVMe storage slot and multiple display outputs on a 100 × 75 mm board.

## Is ROCK 5B the same as ROCK 5 Model B?

ROCK 5B and ROCK 5 Model B are the same board. Radxa documents it alongside the newer ROCK 5B+, which has different memory, storage and wireless options.

## What are the CPU, GPU and memory specs?

| Spec | Value |
| --- | --- |
| CPU | 4 × Cortex-A76 up to 2.4 GHz + 4 × Cortex-A55 up to 1.8 GHz |
| GPU | Mali G610MP4 |
| NPU | Up to 6 TOPS |
| RAM | 4, 8 or 16 GB, 64-bit LPDDR4X |
| Ethernet | 2.5 Gigabit Ethernet |
| Size | 100 × 75 mm |

The GPU supports OpenGL ES 3.2, OpenCL 2.2 and Vulkan 1.2. Hardware video decoding covers H.265, H.264, AV1 and AVS2 up to 8K@60. H.265 and H.264 encoding reaches 8K@30.

## What differs between ROCK 5B and ROCK 5B+?

ROCK 5B+ offers 4, 8, 12, 16 or 32 GB LPDDR5 and onboard eMMC options from 32 to 256 GB. ROCK 5B uses an eMMC module connector and has no onboard Wi-Fi. The Plus includes Realtek 8852BE Wi-Fi.

The original board has one M.2 M Key slot with four PCIe 3.0 lanes. The Plus has two M Key slots with two lanes each, an M.2 B Key for 4G modules and two MIPI CSI ports instead of one.

## Which storage, ports and displays are available?

ROCK 5B provides a microSD slot, an eMMC module connector and support for a 2280 NVMe SSD. M.2 SATA SSDs do not work. Its M.2 E Key slot supports Wi-Fi 6 modules.

Ports include two USB 2.0 and two USB 3 connections, two HDMI outputs, DisplayPort over USB-C, MIPI DSI and a 40-pin GPIO header. Display combinations include three 4K@60 outputs plus one 1080p@60 output. The micro HDMI input accepts up to 4Kp60. PoE requires an optional HAT.

## Which power supply does it need?

USB-C power supports PD 2.0 at 9 V, 12 V, 15 V or 20 V with 2 A, or a fixed 5 to 20 V supply. Radxa says ROCK 5B needs more than 30 W, recommends its PD 30W adapter and gives a 12 V / 4 A USB-C adapter as suitable. For ROCK 5B+, it specifies more than 40 W and recommends PD 65W.

## What does it cost to run 24/7, and which systems run on it?

Our estimates are about 2.2 W idle, 7 W typical and 18 W at most. At typical draw, running 24/7 uses about 5 kWh a month, roughly €2 at €0.30/kWh.

Radxa lists Debian-based Radxa OS and Android, alongside third-party Armbian and FydeOS.
