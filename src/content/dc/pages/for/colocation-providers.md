---
title: "DC Sim for colocation and hosting pre-sales — DC Sim"
description: "Show prospects their equipment in the proposed cage. Answer fit, capacity and failure questions during pre-sales and carry the model into handover."
h1: "Let the prospect inspect their future cage"
directAnswer: "Colocation and hosting pre-sales teams use DC Sim to place a prospect’s equipment in the proposed room and explain its dependencies. It helps answer capacity and failure questions during the sale and gives operations a model to reconcile at handover."
navLabel: "Colocation providers"
section: "company"
order: 25
faq: [{"q": "Can we use the prospect’s equipment list?", "a": "Yes. Excel or CSV inventory can populate the model. Known models receive catalog properties; unknown models remain visible as boxes marked to identify later."}, {"q": "Can we show a proposed cage before installation?", "a": "Yes. Place the proposed racks and equipment in Design, then inspect the room and run failure scenarios using the recorded connections."}, {"q": "Does this provide a tenant self-service portal?", "a": "No. DC Sim is for modelling the cage and presenting it to the customer. Shared links are on the roadmap, so plan the sales discussion around a guided walkthrough."}, {"q": "Can operations update the proposal model?", "a": "Yes. Re-upload the installed inventory and inspect the change list. NetBox can also supply site inventory through its live read-only connector."}]
---

## The prospect sends an equipment list

They want to know whether it fits the cage, what power it needs and what happens when a feed fails. Your pre-sales team has to answer while the customer is still comparing locations. Passing the question between sales and engineering can leave the proposal waiting for another meeting.

DC Sim turns that equipment list into a model for the discussion. Show the planned placement, inspect load checks and test the recorded failure paths. A competing provider that answers with a floor plan and a spreadsheet asks the prospect to assemble the implications themselves. A walkthrough can help your team win the cage or hosting contract and support later expansion conversations.

## Questions that move the opportunity forward

| Job | Today, by hand | With DC Sim |
|---|---|---|
| Prepare a cage proposal | Transfer the prospect's device list into a rack plan and separate load calculation. | Import the list, place equipment and inspect U fit, rack weight and power budgets in the proposed room. |
| Answer a failure objection | Ask engineering to trace the proposed feed and device dependencies for a written response. | Fail the modelled UPS or feed and show affected devices, surviving paths and overloads. |
| Assess an expansion request | Revise capacity sums after the prospect changes the equipment mix. | Add the proposed devices in Design and inspect breaker load, cooling and rack capacity checks. |
| Hand the won deal to operations | Explain differences between the sales layout and installation records during the handover meeting. | Keep the published proposal version, import the as-built inventory and review the change list together. |

## How many times faster? Do the sum

The timed example applies to a UPS impact study, not to the whole sales cycle. The [UPS failure guide](/dc/resources/guides/ups-failure-impact-analysis/) describes about 20 minutes per UPS with power cords and the upstream chain documented.

| By hand, if it takes you | DC Sim guide method | Arithmetic |
|---|---|---|
| 2 hours | About 20 minutes per UPS | 2 hours / 20 minutes = 6 times |
| 4 hours | About 20 minutes per UPS | 4 hours / 20 minutes = 12 times |
| 8 hours | About 20 minutes per UPS | 8 hours / 20 minutes = 24 times |

These are examples, not measured benchmarks. Use your own hours. Collecting prospect data or verifying facility connections adds time. No duration is claimed for proposal preparation or the customer's purchasing decision.

## Put boundaries around the promise

Use the model to explain the proposed supply and customer equipment paths. Power and network results depend on those recorded paths. Confirm unknown connections with operations before turning the walkthrough into a contractual statement.

[Design checks](/dc/product/design/) flag fit, weight, electrical load and cooling issues. Temperatures are estimates from a zonal model, not CFD. Catalog power is labelled estimated until measured readings are supplied.

Zabbix and NetBox are the live connectors. Other tools are read through exports. NetBox imports a site into the model, so review the imported scope before a customer presentation. Shared scenario links are on the roadmap; use a guided walkthrough today. See [pricing](/dc/pricing/) when deciding how to carry the model into the ongoing customer service.

## Start

Read the [partner program](/dc/partners/) and email [da@mustardseedmt.com](mailto:da@mustardseedmt.com) at Mustard Seed Solutions. Bring a prospect's equipment list and the cage proposal your team needs to explain.
