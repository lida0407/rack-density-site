---
title: "DC Sim for Zabbix partners and consultancies — DC Sim"
description: "Add room context and failure studies to Zabbix services. Place readings and problems on equipment and explain the impact to the customer."
h1: "Turn the monitoring review into a room discussion"
directAnswer: "Zabbix partners and monitoring consultancies use DC Sim to put readings and problems on the equipment in a room model. It adds failure studies to the monitoring conversation, helping customers understand which services depend on the device under discussion."
navLabel: "Zabbix partners"
section: "company"
order: 26
faq: [{"q": "Does DC Sim write changes into Zabbix?", "a": "No. The live connector reads hosts, items and open problems with read-only credentials. Nothing is written back."}, {"q": "How are hosts and items matched?", "a": "Hosts match devices by name. Item mapping uses keys and units, and the preview shows the matches before import."}, {"q": "Will it place racks from Zabbix inventory automatically?", "a": "Automatic rack positioning from Zabbix host inventory is on the roadmap. Build the room from an inventory file or NetBox and check the host matches."}, {"q": "Can we connect a customer’s private Zabbix instance?", "a": "Yes. The connector can run in an agent inside the network that dials out. Its token stays in the agent configuration."}]
---

## The alert identifies a device. The client asks who is affected.

A UPS problem reaches the monitoring team. The customer wants to know which applications would stop if that UPS failed, including equipment that currently looks healthy. Answering means joining the monitoring data to the physical power paths and the services on the servers.

DC Sim adds that room context to your Zabbix service. Match hosts to the twin, place readings and open problems on devices and test failure consequences. When another consultancy answers the impact question with a floor plan and a spreadsheet, you can walk through the dependencies with the customer. That can help win a monitoring engagement or give an existing account a reason to keep your advisory work.

## Extend the jobs around the monitoring contract

| Job | Today, by hand | With DC Sim |
|---|---|---|
| Onboard a monitored room | Match host names to rack notes and record missing physical context in separate sheets. | Import the room from inventory or NetBox, then preview Zabbix host matches and resolve gaps before importing readings. |
| Scope a resilience proposal | Describe monitoring coverage, then reconstruct power dependencies to explain the remaining risk. | Show problems on equipment and fail the modelled UPS to discuss the affected services and surviving load. |
| Deliver a UPS impact study | Combine item values with manually traced power schedules and application notes. | Use readings on the power chain, fail the UPS and inspect dark devices, surviving paths and overloads. |
| Run the monthly service review | Explain an alert list while translating host names into locations for the customer. | Discuss problems on the room view and use Report for incidents and capacity runway, with modelled values labelled. |

## How many times faster? Do the sum

For the impact study, the [UPS guide](/dc/resources/guides/ups-failure-impact-analysis/) describes about 20 minutes per UPS with device cords and the power chain documented. Connecting Zabbix alone does not establish those physical dependencies.

| By hand, if it takes you | DC Sim guide method | Arithmetic |
|---|---|---|
| 2 hours | About 20 minutes per UPS | 2 hours / 20 minutes = 6 times |
| 4 hours | About 20 minutes per UPS | 4 hours / 20 minutes = 12 times |
| 8 hours | About 20 minutes per UPS | 8 hours / 20 minutes = 24 times |

These are examples, not measured benchmarks. Use your own hours and account for missing inventory or cabling data. No timed saving is claimed for connector setup or monthly review preparation.

## Sell the available connection

The live [Zabbix connector](/dc/integrations/zabbix/) reads hosts, latest values and open problems using read-only credentials. Preview the device matches before import. DC Sim has no sensors or polling of its own; Zabbix continues to perform that monitoring work.

[NetBox](/dc/integrations/netbox/) is also a live connector. Other tools are read through exports. Automatic rack positioning from Zabbix inventory is on the roadmap. Live port counters through connectors are on the roadmap too.

Power and network results follow the recorded chain. Temperatures are estimates from a zonal model, not CFD. Keep those limits in the service proposal so the customer can distinguish readings from projections. The partner agreement offers a 30% margin on the Design licenses and Monitor subscriptions you bring.

## Start

Review the [partner program](/dc/partners/) and contact Mustard Seed Solutions at [da@mustardseedmt.com](mailto:da@mustardseedmt.com). Bring a customer room inventory and a Zabbix problem whose wider impact needs explaining.
