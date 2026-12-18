---
device: "server/dell/poweredge-r740"
title: "Dell PowerEdge R740 Specs: CPU, RAM, Storage and Power"
description: "Dell R740 is a two-socket 2U Xeon Scalable server with 24 DDR4 slots, BOSS boot options and typical draw of 280 W (our estimate), about €61 monthly."
aka: ["Dell R740", "PowerEdge R740"]
updated: "2026-12-18"
faq:
  - q: "Which CPUs does the Dell R740 support?"
    a: "Dell lists up to two 2nd Generation Intel Xeon Scalable processors, with up to 28 cores each."
  - q: "How much memory does it support?"
    a: "The R740 has 24 registered ECC DDR4 slots supporting RDIMM/LRDIMM, up to 2933 MT/s and 3 TB. Dell also lists NVDIMM and Intel Optane DC persistent memory options."
  - q: "What is the BOSS boot option?"
    a: "BOSS uses two M.2 SSDs in hardware RAID 1. Dell lists 240 GB or 480 GB SSDs."
  - q: "What rack depth do the sliding rails need?"
    a: "Minimum rail mounting depth is 714 mm without the cable management arm or 845 mm with it. The technical guide lists chassis depth with handles as 715.5 mm; the spec sheet gives 737.5 mm."
  - q: "What does typical continuous operation cost?"
    a: "Our estimate is 280 W at typical load, about 204 kWh a month running 24/7, or about €61 a month at €0.30/kWh."
  - q: "How many GPUs does the R740 support?"
    a: "Dell lists up to three 300 W GPUs or six 150 W GPUs. FPGA options reach three double-width or four single-width devices."
sources:
  - title: "Dell PowerEdge R740 Spec Sheet"
    url: "https://i.dell.com/sites/csdocuments/Shared-Content_data-Sheets_Documents/en/poweredge-r740-spec-sheet.pdf"
  - title: "Dell PowerEdge R740/R740xd Technical Guide"
    url: "https://i.dell.com/sites/csdocuments/Shared-Content_data-Sheets_Documents/en/aa/poweredge_r740_r740xd_technical_guide.pdf"
  - title: "Dell PowerEdge R730 Spec Sheet"
    url: "https://i.dell.com/sites/doccontent/shared-content/data-sheets/en/Documents/Dell-PowerEdge-R730-Spec-Sheet.pdf"
---
The Dell PowerEdge R740 is a two-socket 2U rack server and the successor to the R730 in Dell's comparison table. Dell lists up to two 2nd Generation Intel Xeon Scalable processors with up to 28 cores each, plus 24 DDR4 DIMM slots.

## What CPU and memory options does the Dell R740 offer?

The two sockets talk over UPI (the R730 used QPI). Memory requires registered ECC DDR4, with RDIMM and LRDIMM support. Dell also lists up to 12 NVDIMMs totaling 192 GB, or up to 12 Intel Optane DC persistent memory modules totaling 6.14 TB. Combined persistent memory and LRDIMM capacity reaches 7.68 TB.

| Spec | Value |
| --- | --- |
| CPU | Up to 2 × Xeon Scalable, up to 28 cores each |
| DDR4 | 24 slots, up to 2933 MT/s, 3 TB maximum |
| Front storage | Up to 16 × 2.5-inch or 8 × 3.5-inch |
| PCIe | Up to 8 × Gen 3 slots, maximum 4 × x16 |
| Height × width | 86.8 × 434.0 mm, 482.0 mm wide with rack ears |
| Maximum weight | 28.6 kg, 3.5-inch chassis; 26.3 kg, 2.5-inch chassis |

## Will the R740 fit with the rear door closed?

Measure between the front and rear mounting posts for the rail kit. Then measure from the front mounting plane to the closed rear door for the chassis, plugs and cable bends. These measurements start at the same place but answer different questions. Mark the vertical power strips on the drawing and check that a technician can slide out a power supply without moving a strip.

## Which drive bays and boot options are available?

The 2.5-inch configuration supports SAS/SATA HDDs or SSDs up to 122.88 TB. The 3.5-inch configuration lists SAS/SATA HDDs up to 128 TB. The R740 spec sheet does not list NVMe front bays; the R740xd has separate storage specifications.

BOSS provides two M.2 SSDs, either 240 GB or 480 GB, in hardware RAID 1. An internal dual SD module is optional. Internal storage controller choices include H330, H730P, H740P, HBA330 and S140 software RAID.

## What GPU, network and management options are listed?

GPU support reaches three 300 W or six 150 W devices. FPGA options reach three double-width or four single-width devices.

Network daughter card options are four 1GbE ports, two 10GbE plus two 1GbE ports, four 10GbE ports, or two 25GbE ports. Management uses iDRAC9 with Redfish and optional Quick Sync 2. Server Lockdown requires an Enterprise or Datacenter license.

## Which power supplies are available, and what does it cost to run?

AC options include Titanium 750 W and Platinum 495 W, 750 W, 1100 W, 1600 W, 2000 W or 2400 W supplies. DC options are Gold 1100 W at −48 VDC, plus 750 W at 240 VDC and 1100 W at 380 VDC, which Dell sells in China and Japan only.

Our estimates are about 85 W idle, 280 W typical and 750 W at most. Running 24/7 at typical draw that is about 204 kWh a month, or about €61 at €0.30/kWh. GPUs, a second CPU and a full set of drives move it up fast.

## How deep must the rack and rail mounting be?

The technical guide lists 715.5 mm depth with handles; the spec sheet gives 737.5 mm. Sliding rails require a minimum mounting depth of 714 mm without the cable management arm, or 845 mm with it.

## What changes from the R730?

- Xeon Scalable and UPI replace Xeon E5-2600 v3/v4 and QPI.
- Maximum DDR4 speed rises from 2400 to 2933 MT/s.
- iDRAC9 replaces iDRAC8; network options add 25GbE.
- Our estimate of typical draw rises from 240 W to 280 W.
