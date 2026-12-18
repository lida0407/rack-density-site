---
device: "mini_pc/dell/optiplex-7060-micro"
title: "Dell OptiPlex 7060 Micro Specs: CPU, RAM, Ports, Power"
description: "Dell OptiPlex 7060 Micro specs include 8th-gen Core T-series CPUs, up to 32 GB RAM, M.2 plus 2.5-inch storage and typical draw of 27 W (our estimate)."
aka: ["OptiPlex 7060 Micro", "OptiPlex 7060 MFF"]
updated: "2026-12-18"
faq:
  - q: "Which processors are available in the OptiPlex 7060 Micro?"
    a: "Options range from the four-core i3-8100T and i3-8300T to six-core i5-8400T, i5-8500T, i5-8600T and i7-8700T. The i7 has 12 threads."
  - q: "What is the maximum RAM?"
    a: "The Micro supports up to 32 GB across two SODIMM slots. Memory is non-ECC dual-channel DDR4-2666, running at 2400 on Core i3."
  - q: "Can it hold two storage drives?"
    a: "It has one internal 2.5-inch bay and one M.2 2280/2230 storage slot. Dell offered M.2 SATA and M.2 PCIe NVMe SSDs."
  - q: "Does it have Wi-Fi?"
    a: "Wi-Fi was optional, with Qualcomm QCA61x4A or Intel Wireless-AC 9560 choices. Wired networking is Intel I219-LM Gigabit Ethernet."
  - q: "Which power adapter does it use?"
    a: "Dell specifies an external 90 W adapter for the Micro's 35 W processors. Our estimate of typical system draw is 27 W."
  - q: "What does it cost to run continuously?"
    a: "At our estimate of 27 W typical draw, running 24/7 uses about 20 kWh a month, about €6 at €0.30/kWh."
sources:
  - title: "Dell OptiPlex 7060 Spec Sheet"
    url: "https://i.dell.com/sites/csdocuments/Shared-Content_data-Sheets_Documents/en/OptiPlex_7060_Spec_Sheet.pdf"
---
The Dell OptiPlex 7060 Micro is a compact desktop with 8th-generation Intel Core T-series processors rated at 35 W. It supports up to 32 GB of RAM and combines an internal 2.5-inch drive bay with an M.2 storage slot.

## What CPU options appear in the Dell OptiPlex 7060 Micro specs?

Dell lists Core i3, i5 and i7 T-series options for the Micro. The platform uses the Intel Q370 chipset and integrated Intel HD Graphics 630.

| Spec | Value |
| --- | --- |
| Core i3-8100T | 4 cores, 4 threads, 3.1 GHz |
| Core i3-8300T | 4 cores, 4 threads, 3.2 GHz |
| Core i5-8400T | 6 cores, 6 threads, up to 3.3 GHz |
| Core i5-8500T | 6 cores, 6 threads, up to 3.5 GHz |
| Core i5-8600T | 6 cores, 6 threads, up to 3.7 GHz |
| Core i7-8700T | 6 cores, 12 threads, up to 4.0 GHz |
| Memory | 2 × SODIMM, up to 32 GB |
| Storage | 1 × 2.5-inch bay + 1 × M.2 storage slot |

## What do I need to add a second drive?

If the installed system boots from M.2, ask for a photo of the empty drive area. Check whether the seller includes the carrier and cable for a SATA drive. Put those items on the parts list before comparing used systems. If the node will use shared storage instead, plan the network path for backups alongside normal workload traffic.

## What RAM and storage can it hold?

Memory is non-ECC dual-channel DDR4-2666, with Core i3 configurations using 2400. Maximum capacity is 32 GB across the two SODIMM slots.

The M.2 storage slot accepts 2280/2230 devices. Dell offered both M.2 SATA and M.2 PCIe NVMe SSDs. A separate M.2 2230 slot serves wireless modules. Intel Optane Memory at 16 GB was another listed option. That gives two drives: for example an NVMe SSD for the system and a 2.5-inch SSD or disk for data.

## Which front and rear ports does it have?

The front has USB-C 3.1 Gen 2 and a USB 3.1 Gen 1 port with PowerShare. Four USB 3.1 Gen 1 ports are at the rear, including one with SmartPower On. That makes six USB ports overall.

Display connections include two DisplayPort outputs. An optional third video port can be VGA, DisplayPort, HDMI 2.0b or USB-C Alt Mode. The Micro also lists RJ-45, a universal audio jack and line-out.

## What networking and Wi-Fi options are available?

Wired networking uses Intel I219-LM Gigabit Ethernet. Optional wireless choices are Qualcomm QCA61x4A with 802.11ac and Bluetooth 4.2, or Intel Wireless-AC 9560 with 802.11ac and Bluetooth 5.

## Which adapter does it need, and what does continuous operation cost?

The Micro's 35 W CPUs use an external 90 W adapter. Our estimate is about 9.2 W idle and 27 W at typical load, with a catalogue maximum of 76 W.

At typical draw, running 24/7 uses about 20 kWh a month, about €6 at €0.30/kWh.

## How large is it, and why consider it as a small homelab node?

Dell gives the size as 18.2 × 3.6 × 17.8 cm (height × width × depth, standing upright), so lying flat it is 3.6 cm tall. Mounting options include a vertical stand, VESA mount, dual VESA mount and all-in-one stand.

For a small homelab node the useful numbers are six cores on the i5 and i7 models, 32 GB of memory, two drives and a typical draw near 27 W by our estimate. Dell shipped it with Windows 10 or Ubuntu 16.04 LTS.
