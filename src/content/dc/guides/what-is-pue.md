---
title: "What is PUE? Meaning, formula and data center calculator"
description: "Learn how to calculate PUE and DCiE from meter readings, set the measurement boundary, interpret partial PUE and estimate annual energy savings."
h1: "What is PUE in a data center?"
directAnswer: "PUE means power usage effectiveness. Divide total data center energy by the energy used by IT equipment over the same period. A PUE of 1.50 means that for every 1 kWh used by IT, the facility uses another 0.50 kWh for cooling, power losses, lighting and other support."
calculator: "pue"
section: "guides"
order: 30
related:
  - { href: "resources/calculators/pue/", label: "PUE calculator", kind: "Calculator" }
  - { href: "resources/guides/rack-power-capacity-planning/", label: "Rack power capacity planning", kind: "Guide" }
  - { href: "resources/guides/hot-aisle-cold-aisle-layout/", label: "Hot aisle and cold aisle layout", kind: "Guide" }
faq:
  - q: "What is a good PUE for a data center?"
    a: "At a fixed IT load, a lower PUE means less overhead. Start with your own annual readings and set a target based on the kWh you can identify in cooling and power losses."
  - q: "Can PUE be less than 1?"
    a: "No. IT energy is part of total facility energy. Check the meter coverage, dates and units if the facility total looks smaller."
  - q: "Does PUE include cooling?"
    a: "Yes. Electricity used by the facility’s cooling equipment counts in the total. The IT denominator covers the equipment doing the computing, storage and networking."
  - q: "Can I calculate PUE from a UPS display?"
    a: "A UPS reading alone cannot tell you the facility total. Check what the UPS serves and get matching readings for the entire data center, including cooling outside the UPS."
  - q: "Is PUE the same as DCiE?"
    a: "They express the same energy split in opposite directions. PUE divides total energy by IT energy. DCiE divides IT energy by total energy and expresses the result as a percentage."
---

## The PUE formula and what the number means

**PUE = total data center energy ÷ IT equipment energy.** Both readings use the same unit, usually kilowatt-hours (kWh). The units cancel, so PUE is a ratio. [ISO/IEC 30134-2](https://www.iso.org/standard/63451.html), the international standard for PUE, defines it as the ratio of the data centre's total energy consumption to the energy consumed by IT equipment.

Imagine a meter at the entrance to a dedicated data center and a second set of meters at the IT equipment. The gap between their totals is the energy spent supporting the IT load. To see the size of that gap on the electricity bill, reverse the division.

- **Data center infrastructure efficiency (DCiE)** = IT kWh ÷ facility kWh × 100 %, or 100 ÷ PUE in percent.
- **Overhead share** = (1 − 1 ÷ PUE) × 100 %.
- **Overhead energy** = facility kWh − IT kWh.

At PUE 1.50, overhead is 50 % of IT energy. Its share of the facility bill at a flat price is only one third. The difference comes from which number you divide by.

## How to calculate PUE from meter readings

### Draw the measurement boundary

Mark the meters on a drawing of the power path. Start with the rooms and equipment you intend to cover. For a dedicated, all-electric site, check that the incoming meters cover every supply to the data center. Include the IT equipment itself, cooling, lighting and losses between the incoming supply and the IT equipment.

Now trace the IT side. Include servers, storage and network equipment. If a rack takes power from two feeds, add the actual energy delivered by both. Count each kWh once. Adding the reading at the UPS output to readings from the racks it supplies counts some energy twice.

A shared building takes more care. Suppose the main meter covers offices and a server room, while the room panel misses a central chiller. The building meter includes unrelated loads and the panel misses part of the cooling cost. Record which loads each meter covers and how you attributed shared services. [ISO/IEC 30134-2](https://www.iso.org/standard/63451.html) defines the PUE key performance indicator and covers measurement categories, mixed-use buildings, on-site generation and reporting.

### Match the dates and add the energy first

For cumulative meters, subtract the starting reading from the ending reading at each point. Use the same start and end times. For annual PUE, collect a full year so that changes in IT demand and seasonal cooling are represented. The [US Department of Energy design guide, section 8.1](https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf#page=38), explains the annual calculation.

Consider two hypothetical months. In the first, the facility uses 200 kWh and IT uses 100 kWh, giving PUE 2.00. In the second, the facility uses 360 kWh and IT uses 300 kWh, giving PUE 1.20.

A simple average gives 1.60. But the second month delivered three times as much IT energy. Add both meter columns first. The combined PUE is **560 ÷ 400 = 1.40**. Use the same approach for twelve months.

## How it is calculated

Suppose the facility meter records **1,500,000 kWh** over a year. The IT meters add up to **1,000,000 kWh** for those dates. Enter both values in the [PUE calculator](/dc/resources/calculators/pue/) and set the target to 1.30.

1. Divide 1,500,000 by 1,000,000 to get **PUE 1.50**.
2. Divide 100 by 1.50 to get **DCiE 66.7 %**. Overhead accounts for the remaining **33.3 %**.
3. Subtract the meter totals to get 500,000 kWh of overhead. At an example price of USD 0.12 per kWh, that costs USD 60,000.
4. Hold IT energy constant. At the target, estimated facility energy is 1,000,000 × 1.30 = 1,300,000 kWh.

Estimated annual savings are **IT kWh × (current PUE − target PUE)**. Here that is 1,000,000 × (1.50 − 1.30) = **200,000 kWh**, worth **USD 24,000**. That is how much overhead you would have to remove. The two meters alone cannot tell you whether the cooling system can deliver that reduction.

If you only have load estimates, start with average electrical power. For example, 100 kW of IT, 35 kW of cooling, 10 kW of power losses and 5 kW of other loads give 150 kW in total. Estimated PUE is 150 ÷ 100 = 1.50. The calculator assumes those loads continue for 8,760 hours when estimating annual energy.

## What is partial PUE?

Partial PUE (pPUE) narrows the measurement boundary to part of the facility, for example the cooling system; [ISO/IEC 30134-2](https://www.iso.org/standard/63451.html) lists it among the derivatives of PUE. Write down exactly which equipment you included before comparing the result with another reading.

Suppose a room uses 100,000 kWh for IT and its dedicated cooling equipment uses 20,000 kWh. A cooling-only partial PUE is (100,000 + 20,000) ÷ 100,000 = **1.20**. You can use that number to track changes to the room’s cooling. It leaves out upstream electrical losses and lighting, so label it as partial wherever you report it.

## What PUE can miss

A lower ratio can accompany a bigger electricity bill. Hold overhead at 50 kWh and increase IT energy from 100 to 200 kWh. PUE falls from 1.50 to 1.25, yet facility energy rises from 150 to 250 kWh. Track total kWh alongside PUE and record useful work, such as completed jobs per kWh, to see whether IT productivity improved.

Neither meter measures water use. For on-site water usage effectiveness, divide annual site water use in liters by annual IT kWh. The [Department of Energy’s benchmarking guidance](https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf#page=39) covers water and carbon metrics separately. To estimate avoided grid emissions in the calculator, enter a factor for your electricity supply in kg CO₂ per kWh.

## How to improve PUE and check the savings

Start with the overhead kWh. Break that number down with meters on cooling equipment and readings on both sides of the power conversion equipment. Compare those totals with the gap between the facility and IT meters. Keep unexplained energy visible until you can trace it.

If cooling accounts for most of the gap, look for hot exhaust returning to server inlets or supply air bypassing the racks. Check whether fan speeds follow cooling demand. If electrical losses dominate, compare UPS input and output energy under the loads you actually run. The [US Department of Energy’s Best Practices Guide for Energy-Efficient Data Center Design](https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf) covers air management in chapter 4 and electrical systems in chapter 6.

After a change, repeat the readings with the same meters. Compare periods with similar weather and IT demand, then check the next full year. Report the change in overhead kWh alongside the change in PUE so readers can see how much electricity the project saved.
