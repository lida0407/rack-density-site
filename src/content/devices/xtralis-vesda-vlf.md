---
device: fire_detection/xtralis/vesda-vlf
title: Xtralis VESDA LaserFocus VLF-500 Specs and Power
description: Xtralis VESDA VLF-500 covers up to 500 m² and accepts 24 V DC. The datasheet lists 410 mA nominal, equivalent to 9.84 W.
aka:
- Xtralis VLF-500
- VESDA VLF-500
- VESDA LaserFocus 500
updated: '2026-12-01'
cover:
  kind: panel
  lines:
  - Up to 500 m² coverage
  - 24 V DC nominal input
  - 410 mA nominal current
  - Three changeover relays
  - 4 W typical (our estimate)
faq:
- q: How much area can it cover?
  a: Xtralis lists coverage up to 500 m², depending on local codes and standards. Confirm the pipe design for the intended installation.
- q: What supply does it require?
  a: The datasheet specifies 24 V DC nominal, with an 18 to 30 V DC input range.
- q: Is typical consumption really 4 W?
  a: The catalog lists 4 W typical, our estimate. The datasheet specifies 410 mA nominal at 24 V, equivalent to 9.84 W, so use the vendor current for supply planning.
- q: How does it compare with VLF-250?
  a: Xtralis lists up to 250 m² for VLF-250 and up to 500 m² for VLF-500. Coverage depends on local codes and standards.
- q: Is VESDAnet included as standard?
  a: The datasheet lists the VIC-010 VESDAnet Interface Card as an option. Check whether it is fitted to a used detector.
sources:
- title: VESDA VLF-500 Data Sheet, document 10046_24
  url: https://xtralis.com/file/475
- title: VESDA VLF-250 Data Sheet, document 07854_20
  url: https://xtralis.com/file/474
- title: VESDA LaserFocus Aspirating Smoke Detector product page
  url: https://www.xtralis.com/product/1/vesda-laserfocus-aspirating-smoke-detector-vlf
---

Xtralis VESDA LaserFocus VLF-500 is an aspirating smoke detector with coverage up to 500 m², subject to local codes and standards. It draws air through a sampling pipe network and uses a nominal 24 V DC supply.

## What specifications matter for installation?

Coverage depends on installation design and local requirements.

| Spec | Value |
| --- | --- |
| Coverage | Up to 500 m², subject to local requirements |
| Supply | 24 V DC nominal, 18 to 30 V DC |
| Nominal current | 410 mA |
| Alarm current | 490 mA |
| Relay outputs | Three changeover relays |

## Which connections and options should you check?

The datasheet lists Fire 1, Action and Fault changeover relays, an RS232 programming port and the optional VIC-010 VESDAnet Interface Card. Check whether the card is installed.

The metric sampling inlet accepts 25 mm pipe. Request the existing pipe design and compare it with the manufacturer installation documents before reuse.

## How much power does it use?

The catalog lists 4 W typical, our estimate. The vendor specifies 410 mA nominal at 24 V, equivalent to 9.84 W. Use the vendor current for supply planning. At that nominal draw, continuous operation uses about 7 kWh a month, about €2 at €0.30/kWh.

## How does it compare with VLF-250?

The VLF-250 covers up to 250 m², while VLF-500 covers up to 500 m². Both depend on local codes and standards. Check the sampling layout for the required coverage.

## What should you check when buying used?

Check the model label, interface card and relay wiring requirements. The VLF-500 datasheet gives 256 x 183 x 92 mm in width, height and depth, which differs from the catalog dimensions. Check the actual enclosure and mounting arrangement. The datasheet lists upright, inverted or horizontal mounting.
