---
title: Homepage dashboard, HUD edition
kind: Dashboard
status: active
order: 5
image: img/homepage-dashboard.jpg
summary: The Homepage dashboard restyled to match the desktop gauges, with segmented SVG rings, glass panels, cyan digital rain and Home Assistant cards.
tags: [Homepage, CSS, JavaScript, Home Assistant]
---
**Homepage** is a great self-hosted start page. I wanted mine to feel like part of the same machine as my desktop, so it got the cyan HUD treatment.

## What changed
- Cyan glass panels with a thin white inner trim, and monospace text.
- Resource dials redrawn as **segmented SVG rings** to match the Conky gauges.
- The background "digital rain" recolored from green to cyan. You can see it behind this site too.
- A Home Assistant group with living room, lights, presence and weather cards.

## Gotcha worth knowing
I gave Homepage a **non-admin, local-only** Home Assistant user, which is the safe choice. But non-admin tokens can't use HA's template API, so some built-in widget fields don't work. Plain `state:` fields do.
