---
title: "DC Sim for M&E and MEP consultants — DC Sim"
description: "Turn power and cooling schedules into customer-facing failure studies. Show affected equipment, label assumptions and explain proposed remedial work."
h1: "Make the failure study easy to question"
directAnswer: "M&E and MEP consultants use DC Sim to connect facility schedules to the equipment and services they support. It helps them explain failure consequences, review remedial options and keep assumptions visible during a customer meeting."
navLabel: "M&E / MEP consultants"
section: "company"
order: 24
faq: [{"q": "Can projected temperatures support a cooling discussion?", "a": "Yes, with their limits stated: temperatures are estimates from a zonal model, not CFD. Modelled projections carry estimated labels."}, {"q": "Do we need measured power to start?", "a": "No. The catalog supplies estimated loads. Imported readings improve the load inputs, and estimated values remain labelled."}, {"q": "Is the fire layer a compliance assessment?", "a": "No. It shows a modelled sequence and affected racks and services. It does not replace a fire engineer’s design or an authority’s approval."}, {"q": "Can a study use the client’s existing schedules?", "a": "Yes. Import Excel or CSV data into the template sheets and inspect the report for missing information, skipped rows and assumptions."}]
---

## A spare unit is only part of the answer

The schedule shows redundant capacity. Your client asks which services remain available when a particular UPS or cooling unit stops. Answering requires the actual dependency chain, including the cords and downstream loads that a capacity total can hide.

DC Sim gives consultants a way to make that chain visible. Map the facility equipment to racks and devices, then examine failures with the client. A competing consultant may answer with a floor plan and a spreadsheet. Showing the affected equipment and explaining the assumptions directly can help you win the study and retain the next phase of advisory work.

## Where the engineering hours go

| Job | Today, by hand | With DC Sim |
|---|---|---|
| Complete the survey handover | Reconcile electrical schedules with rack notes and flag unknown connections in separate documents. | Import the records, review assumptions and inspect missing power paths and same-feed device checks. |
| Produce a UPS impact study | Trace downstream devices, surviving capacity and service dependencies across sheets. | Fail the UPS and read the dark devices, devices left on a feed, stopped services and overloaded surviving nodes. |
| Review a cooling-loss scenario | Combine cooling schedules with rack loads and explain the likely affected area verbally. | Fail the cooling unit and inspect estimated temperature thresholds by rack alongside the unchanged baseline. |
| Discuss remedial options | Revise the calculations and annotate drawings for each proposed change. | Change cords, equipment or layout in the model and repeat the checks and failure scenario during the review. |

## How many times faster? Do the sum

The [UPS analysis guide](/dc/resources/guides/ups-failure-impact-analysis/) gives about 20 minutes per UPS when the device cords and power chain are documented. Compare that method with your own time for the same scope of analysis.

| By hand, if it takes you | DC Sim guide method | Arithmetic |
|---|---|---|
| 2 hours | About 20 minutes per UPS | 2 hours / 20 minutes = 6 times |
| 4 hours | About 20 minutes per UPS | 4 hours / 20 minutes = 12 times |
| 8 hours | About 20 minutes per UPS | 8 hours / 20 minutes = 24 times |

These are examples, not measured benchmarks. Use your own hours. Missing survey data and engineering verification add work; the table supplies no duration for those tasks or for a cooling study.

## Keep professional judgement in the review

Temperatures are estimates from a zonal model, not CFD. Runtime and liquid projections are also labelled estimates. Power and network consequences follow the connections described in the model. An assumed path needs checking at the site before it can support a firm conclusion.

The [simulation workflow](/dc/product/simulate/) runs each scenario beside an untouched baseline. Use that comparison to discuss why a proposed fix changes the outcome. The incident log exports today; diagram export as PDF or SVG is on the roadmap.

Zabbix and NetBox are the live connectors. Other tools are read through exports, including sensor history supplied in the Readings sheet. That lets you begin with the client's existing records and improve the inputs as the survey resolves uncertainties.

## Start

Review the [partner program](/dc/partners/) and contact Mustard Seed Solutions at [da@mustardseedmt.com](mailto:da@mustardseedmt.com). Bring the facility schedules and the failure question your client needs the study to settle.
