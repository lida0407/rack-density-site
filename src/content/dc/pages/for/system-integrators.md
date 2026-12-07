---
title: "DC Sim for system integrators — DC Sim"
description: "Put the customer room and its failure paths in your proposal. Carry the design through installation checks and into an operational twin."
h1: "Show how the proposed system survives a failure"
directAnswer: "System integrators use DC Sim to demonstrate how proposed equipment fits and connects before the customer orders it. The model supports failure questions during the bid and carries the agreed design into the installation handover."
navLabel: "System integrators"
section: "company"
order: 22
faq: [{"q": "Can we model equipment before it is installed?", "a": "Yes. Design mode supports rack and cooler placement, device selection, live checks and failure scenarios on an unbuilt design."}, {"q": "What can the installer take away?", "a": "The model exports as the filled Excel template, including devices, cables and the power chain. A BOM export is on the roadmap."}, {"q": "Can we compare the installation with the proposal?", "a": "Yes. Publish a design version, then re-upload the as-built file and review the change list."}, {"q": "Can the customer continue using the model?", "a": "Yes. The same model can move from Design to Monitor after handover. See the partner program for the commercial terms."}]
---

## A bill of equipment leaves questions open

The proposed servers fit the budget. The customer still asks whether losing a feed will stop the application, and where the new storage will connect. Answering those questions during the proposal helps the buyer assess your engineering before installation starts.

DC Sim gives the bid team a model they can inspect with the customer. Place the proposed equipment, describe its connections and test the failure paths. A competitor answering with a floor plan and a spreadsheet leaves more of that explanation to the reader. Showing the consequences directly can help your team win the project and retain the operational relationship afterwards.

## From bid revision to accepted installation

| Job | Today, by hand | With DC Sim |
|---|---|---|
| Build a technical proposal | Update the equipment sheet and rack drawing separately after each scope change. | Place devices in Design, inspect fit and load checks, then walk through the proposed room in the same model. |
| Resolve a resilience objection | Trace redundant power and network paths manually before answering the buyer. | Fail a UPS, feed or switch and show which devices lose power or every network path. |
| Hand over the site survey | Translate rack positions and cable notes into another engineer's working documents. | Import the survey inventory and cables, review missing or invalid rows and trace recorded cable runs in the room. |
| Reconcile the as-built handover | Compare installation sheets against the proposal line by line. | Publish the design, re-upload the as-built file and review the change list before applying it. Export the filled template for the installer. |

## How many times faster? Do the sum

The [UPS failure impact method](/dc/resources/guides/ups-failure-impact-analysis/) gives about 20 minutes per UPS when device cords and the power chain are documented. Use it to compare the UPS study within your bid, rather than the whole integration project.

| By hand, if it takes you | DC Sim guide method | Arithmetic |
|---|---|---|
| 2 hours | About 20 minutes per UPS | 2 hours / 20 minutes = 6 times |
| 4 hours | About 20 minutes per UPS | 4 hours / 20 minutes = 12 times |
| 8 hours | About 20 minutes per UPS | 8 hours / 20 minutes = 24 times |

These are examples, not measured benchmarks. Use your own hours. Survey work and correcting incomplete connection records can add time. The table makes no speed claim for proposals or installation reconciliation.

## Keep the evidence with the design

The [Design workflow](/dc/product/design/) includes live checks and a resilience audit. Simulate runs a failure beside an untouched baseline, so a customer discussion does not alter the proposed room. Power and network conclusions follow the recorded connections. Temperatures are estimates from a zonal model, not CFD.

Zabbix and NetBox are the live connectors. Read data from other tools through exports. NetBox import is read-only; pushing planned objects back into NetBox is on the roadmap. A BOM export is also on the roadmap, so scope the installer handover around the available Excel export.

The partner program offers a 30% margin on Design licenses and Monitor subscriptions you bring, under the partner agreement. Review [pricing](/dc/pricing/) when costing the project and ongoing service.

## Start

See the [partner program](/dc/partners/) and contact Mustard Seed Solutions at [da@mustardseedmt.com](mailto:da@mustardseedmt.com). Bring the proposed inventory and the resilience objection holding up the customer's decision.
