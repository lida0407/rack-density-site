---
title: "DC Sim for MSPs — DC Sim"
description: "Answer customer room, capacity and failure questions with a shared model. Use DC Sim for onboarding, maintenance reviews and monthly service reports."
h1: "Keep the room in the service conversation"
directAnswer: "MSPs use DC Sim to connect customer equipment to its power and network paths. It helps explain what a failure or proposed change would affect, and gives account reviews a room view alongside the monitoring data."
navLabel: "MSPs"
section: "company"
order: 21
faq: [{"q": "Can we start with a customer spreadsheet?", "a": "Yes. Import Excel or CSV inventory, then add the power chain and cables needed for the questions you want to answer. Missing data and assumptions appear in the import report."}, {"q": "Is there a console for all our customers?", "a": "A multi-customer console is on the roadmap. Scope the service around individual customer twins today."}, {"q": "Can we keep our current monitoring tools?", "a": "Yes. Zabbix has a live read-only connector. Other monitoring tools supply exports through the Readings sheet; their live connectors are on the roadmap."}, {"q": "Who handles customer support?", "a": "You provide first-line support. Mustard Seed Solutions provides second-line support under the partner agreement."}]
---

## The renewal question is about the room

A customer with a server room, edge site or colo cage asks what happens if the UPS fails during maintenance. Your engineer may know the answer. Your account manager needs to explain it without arranging another survey.

DC Sim puts equipment and its dependencies in a room model. Import the inventory, describe the power chain and record what runs on each device. You can then show which services lose power and which devices keep a surviving path. That gives the customer something concrete to review when a competing proposal contains a floor plan and a spreadsheet. It can help you win the service contract or show why the existing service deserves renewal.

## Jobs your service desk can carry into the meeting

| Job | Today, by hand | With DC Sim |
|---|---|---|
| Onboard a customer room | Reconcile the asset sheet with rack notes and ask the outgoing provider about gaps. | Import the inventory, read the skipped-row report and inspect checks pinned in the room. Record unresolved assumptions before accepting the handover. |
| Prepare a maintenance impact review | Trace UPS and PDU connections across sheets, then check which services sit on the affected servers. | Fail the proposed power node and read the devices that go dark, those left on a feed and the services affected. |
| Answer a capacity request | Rework rack space and power sums when the customer asks to add equipment. | Add the proposed devices in Design and inspect rack weight, available U, breaker load and cooling checks. |
| Prepare the monthly review | Assemble readings and incident notes into a separate account presentation. | Use Report for energy, cost, capacity runway and incidents, with estimated values labelled. Use Replay to discuss the recorded alarm sequence. |

## How many times faster? Do the sum

For the UPS impact job, the [UPS failure guide](/dc/resources/guides/ups-failure-impact-analysis/) describes about 20 minutes per UPS with the device cords and power chain documented. It does not time the full customer onboarding process.

| By hand, if it takes you | DC Sim guide method | Arithmetic |
|---|---|---|
| 2 hours | About 20 minutes per UPS | 2 hours / 20 minutes = 6 times |
| 4 hours | About 20 minutes per UPS | 4 hours / 20 minutes = 12 times |
| 8 hours | About 20 minutes per UPS | 8 hours / 20 minutes = 24 times |

These are examples, not measured benchmarks. Use your own hours and allow for collecting missing data. No timed comparison is claimed for the other jobs above.

## Make the service scope visible

[Zabbix](/dc/integrations/zabbix/) supplies readings and open problems through its live connector. [NetBox](/dc/integrations/netbox/) supplies inventory and connections through its live connector. Other tools are read through exports. Check the mapping before presenting customer conclusions.

Temperatures are estimates from a zonal model, not CFD. Power and network results depend on the chain you describe. Keep uncertain cabling visible in the handover so the customer knows what still needs checking.

Monitor is $5 per rack per month, with a $49 monthly minimum. Use [pricing](/dc/pricing/) to scope the recurring service alongside your engineering work.

## Start

Review the [partner program](/dc/partners/) and email [da@mustardseedmt.com](mailto:da@mustardseedmt.com) at Mustard Seed Solutions. Bring a customer inventory and the maintenance or growth question you need to answer.
