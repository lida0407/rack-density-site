---
title: "DC Sim for value-added resellers — DC Sim"
description: "Show proposed servers, racks, UPS, PDUs and cooling in the customer room before the order, then attach a recurring monitoring and review service."
h1: "Show the equipment in the room before the order"
directAnswer: "Value-added resellers use DC Sim to place proposed equipment in a customer room, check its power and cooling consequences and explain failure paths. The same model supports a recurring review service after installation."
navLabel: "Resellers (VARs)"
section: "company"
order: 27
faq: [{"q": "Can we show equipment before the customer orders?", "a": "Yes. Import the existing room, add proposed devices in Design and review space, weight, power and cooling checks with the customer."}, {"q": "Does it export a bill of materials?", "a": "A bill of materials export is on the roadmap. Today you can export the model as the filled Excel template."}, {"q": "Can we attach a recurring service?", "a": "Yes. Monitor supports room reviews and reporting. It costs $5 per rack per month, with a $49 monthly minimum."}, {"q": "What is the partner margin?", "a": "The partner agreement offers a 30% margin on Design licenses and Monitor subscriptions you bring."}]
---

## The quote needs a place in the room

A customer asks for servers, racks, UPS capacity, PDUs or cooling. The equipment list explains what you sell. It leaves another question open: where will it go, and what happens to the rest of the room when it arrives?

DC Sim lets you put the proposed equipment in the customer's room model before the order. Import the existing inventory, add devices in Design and review the checks together. Show the rack space, load and power paths behind the quote. If the discussion exposes a cabling problem, the customer can see why a different connection matters before buying more hardware.

## Jobs around the equipment order

| Job | Today, by hand | With DC Sim |
|---|---|---|
| Prepare the proposal | Combine rack elevations, equipment specifications and load sheets for the customer. | Place proposed devices in Design and inspect available U, rack weight, breaker load and cooling checks. |
| Explain the UPS choice | Trace power schedules and describe the consequences in the quote notes. | Fail the modelled UPS and show dark devices, surviving feeds, stopped services and overloads. |
| Review installation changes | Compare the ordered list with site notes and revised cable schedules. | Re-import the as-built file, read the change list and inspect the recorded connections with the installer. |
| Attach a recurring service | Build a separate monthly presentation from readings and maintenance notes. | Use Monitor and Report for energy, cost, incidents and capacity runway, keeping estimates labelled. |

## How many times faster? Do the sum

The [UPS failure guide](/dc/resources/guides/ups-failure-impact-analysis/) describes about 20 minutes per UPS with device cords and the power chain documented. Compare that study with your own engineering time, rather than the whole quotation process.

| By hand, if it takes you | DC Sim guide method | Arithmetic |
|---|---|---|
| 2 hours | About 20 minutes per UPS | 2 hours / 20 minutes = 6 times |
| 4 hours | About 20 minutes per UPS | 4 hours / 20 minutes = 12 times |
| 8 hours | About 20 minutes per UPS | 8 hours / 20 minutes = 24 times |

These are examples, not measured benchmarks. Use your own hours and allow for collecting missing data. No timed saving is claimed for proposal preparation, installation or monthly reviews.

## Put a service behind the sale

Use the model after delivery to review proposed additions and maintenance impact. Agree who updates the inventory when equipment moves, and which readings the customer supplies. That gives the recurring service a defined job alongside the hardware warranty and support contract.

[Zabbix](/dc/integrations/zabbix/) supplies readings and open problems through a live read-only connector. [NetBox](/dc/integrations/netbox/) supplies inventory and connections through its live read-only connector. Other tools supply exports. A multi-customer console is on the roadmap, so scope the service around individual twins today.

Power results follow the recorded chain. Temperatures are estimates from a zonal model, not CFD. Monitor is $5 per rack per month, with a $49 monthly minimum. See [pricing](/dc/pricing/) when costing the service.

## Start

Review the [partner program](/dc/partners/) and email [da@mustardseedmt.com](mailto:da@mustardseedmt.com) at Mustard Seed Solutions. Bring a customer inventory and an equipment proposal to place in the room.
