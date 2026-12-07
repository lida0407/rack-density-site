---
title: "DC Sim for facility management firms — DC Sim"
description: "Prepare maintenance windows, review room changes and explain monthly operations to the owner with a model of equipment, dependencies and incidents."
h1: "Make the maintenance impact clear to the owner"
directAnswer: "Facility management and critical-facilities operations firms use DC Sim to review maintenance impact, proposed changes and monthly room performance. The model connects equipment to its power and network paths so the owner can see what depends on the work."
navLabel: "Facility management"
section: "company"
order: 29
faq: [{"q": "Can we use it before a maintenance window?", "a": "Yes. Fail the modelled UPS, feed or cooling unit to inspect affected devices and services before reviewing the work with the owner."}, {"q": "Does it control facility equipment?", "a": "No. The live Zabbix and NetBox connectors are read-only. Failure studies run against the model."}, {"q": "What can we use in monthly reporting?", "a": "Report covers energy, cost, capacity runway and incidents, with estimated values labelled. Replay shows the recorded critical and major alarm sequence."}, {"q": "Can we manage every owner from one console?", "a": "A multi-customer console is on the roadmap. Scope the service around individual customer twins today."}]
---

## The owner asks what the work puts at risk

Your team runs the room, but the owner approves the maintenance window. Taking a UPS out of service looks straightforward on the schedule. The owner asks which equipment loses redundancy, which services could stop and whether the surviving path carries the load.

DC Sim connects the room inventory to its power and network paths. Fail the proposed maintenance node in the model and review the consequences before the work. The room view gives the owner a way to follow the discussion without learning equipment labels. Keep the approved work method and site checks alongside that discussion, with unresolved connections marked for verification.

## Jobs across the operating month

| Job | Today, by hand | With DC Sim |
|---|---|---|
| Prepare a maintenance window | Trace UPS and PDU schedules, then ask application owners about affected servers. | Fail the recorded power node and inspect dark devices, surviving feeds, stopped services and overloads. |
| Review a room change | Recalculate rack space and loads across separate asset and capacity sheets. | Add proposed equipment in Design and inspect U, rack weight, breaker load and cooling checks. |
| Explain an incident | Join alarm timestamps to room drawings and separate engineer notes. | Use Replay to discuss the recorded critical and major alarm sequence against the room view. |
| Report to the owner | Assemble readings, capacity calculations and incident notes into a monthly pack. | Use Report for energy, cost, capacity runway and incidents, with estimated values labelled for review. |

## How many times faster? Do the sum

The [UPS failure guide](/dc/resources/guides/ups-failure-impact-analysis/) describes about 20 minutes per UPS with device cords and the power chain documented. That covers the impact study, rather than the full maintenance planning and approval process.

| By hand, if it takes you | DC Sim guide method | Arithmetic |
|---|---|---|
| 2 hours | About 20 minutes per UPS | 2 hours / 20 minutes = 6 times |
| 4 hours | About 20 minutes per UPS | 4 hours / 20 minutes = 12 times |
| 8 hours | About 20 minutes per UPS | 8 hours / 20 minutes = 24 times |

These are examples, not measured benchmarks. Use your own hours and allow for collecting missing data. No timed saving is claimed for maintenance execution, change approval or monthly reporting.

## Keep the operating record current

Agree with the owner who updates device positions, power cords and service assignments after a change. Re-import the revised file and read the change list before the next review. A room model with an old connection can give the wrong answer about the next isolation.

[Zabbix](/dc/integrations/zabbix/) supplies readings and open problems through its live read-only connector. [NetBox](/dc/integrations/netbox/) supplies inventory and connections through its live read-only connector. Other monitoring tools supply exports through the Readings sheet. Building-management alarms are not read directly today.

Power and network results follow the documented chain. Temperatures are estimates from a zonal model, not CFD. Monitor is $5 per rack per month, with a $49 monthly minimum. Use [pricing](/dc/pricing/) to cost the room view alongside your operations contract.

## Start

Review the [partner program](/dc/partners/) and email [da@mustardseedmt.com](mailto:da@mustardseedmt.com) at Mustard Seed Solutions. Bring the owner's room inventory and a planned maintenance window to review.
