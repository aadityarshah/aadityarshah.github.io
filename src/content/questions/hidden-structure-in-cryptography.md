---
title: "When does incomplete evidence determine hidden structure?"
summary: "Enigma indicators reveal strong algebraic constraints, but two months of them provably determine the wiring only up to a shared shift. I am studying which observations turn constraints into a unique recovery."
status: "active investigation"
domains: ["Cryptography", "Mathematics", "Algorithms"]
started: 2026-05-07
featuredOrder: 1
relatedInvestigations: ["enigma-cryptanalysis"]
relatedPosts: ["srip-experience"]
---

The Enigma machine makes this question concrete: what can intercepted indicators determine about the rotor wirings, and which ambiguities remain when the evidence reveals only a conjugacy relation or a wiring up to twist?

The investigation has now followed this question to an answer for Rejewski's setting. Chaining his right-rotor method with right-twist recovery, notch detection, a turnover-based middle-rotor method and left-rotor recovery reconstructs every component up to a single shared shift. That shift is a symmetry of the data, not a gap in the methods: in each rotor-order case, a one-parameter family of different machines reproduces both months of intercepts exactly, so two months always leave at least 26 candidates. A third rotor order, such as the one in the Enigma manual's test message, breaks the symmetry.

The details are in the [working draft](/enigma/determining-rotor-wirings.pdf) and the [Enigma investigation](/projects/enigma-cryptanalysis/).

The broader question is when algebraic constraints identify a hidden system uniquely, when they identify only an equivalence class, and what additional evidence closes the gap.
