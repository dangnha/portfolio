---
title: "Connecting the Dots: From Representation Learning to Embodied Intelligence"
date: "2026-11-24"
category: "PhD Journey"
readTime: "5 min read"
summary: "Reflecting on how seemingly distinct projects—self-supervised time-series augmentation, multi-objective optimization, and spatially grounded VLMs—converge toward generalist robotics."
seoDescription: "How time-series augmentation, spatially grounded vision-language models, and rail optimization shaped my research in embodied AI."
tags: ["PhD Journey", "Research Philosophy", "Embodied AI", "Representation Learning"]
---

Looking at an undergraduate researcher's publication list from the outside, early projects can sometimes appear eclectic: **long-horizon time-series augmentation** ([IMA @ AAAI'25 AI4TS](../papers/ima.html)), **combinatorial multi-objective optimization** ([MOTS & NSGA-II @ JIEM](../papers/optimization.html)), and **spatially grounded vision-language learning** ([SAGE-AU](../papers/sage-au.html)).

Yet as my focus crystallized around **Robotics and Embodied AI**, I realized each of these threads taught me a foundational pillar of autonomous physical systems.

## Pillar 1: Temporal Structure & Manifold Continuity

Robot sensorimotor trajectories—proprioception, force-torque readings, and action chunks—are inherently **multivariate time series**. Working on **IMA (IBMA)** taught me why naive data perturbations break temporal autocorrelation and phase dynamics, and how self-supervised masked reconstruction can capture underlying temporal manifolds before generative interpolation.

## Pillar 2: Spatial Grounding Beyond Global Captions

Pretrained Vision-Language Models like CLIP and SigLIP2 excel at holistic semantic matching, but embodied manipulation and human-robot interaction require knowing **where** specific functional parts or cues live in pixel space.

In **SAGE-AU**, we found a striking empirical phenomenon:

$$\text{Language-only CLIP Query Mass} = 0.098 \quad \xrightarrow{\text{Spatial Supervision}} \quad 0.663$$

Prompt engineering alone does not localize CLIP queries; explicit spatial alignment paired with geometry-preserving query separation (`Double-Margin Loss`) does—and crucially, all auxiliary supervision machinery can be discarded at inference for fast single-pass execution.

## Pillar 3: Multi-Objective Trade-Offs Under Real Constraints

Real-world deployment rarely optimizes accuracy in isolation. Whether planning national transit hubs under strict capacity limits or running an interactive multi-cue retrieval agent under live competition latency budgets (**MARVIS**), engineering intelligent systems means reasoning explicitly about the **Pareto frontier** between compute latency, memory footprint, and task quality.

> Moving forward, my goal is to synthesize **grounded multimodal perception** and **predictive temporal world models** into sample-efficient, interpretable robot policies.
