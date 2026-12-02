---
title: "From Discrete VLAs to World Action Models: Why LLMs Struggle to Fold a Towel"
date: "2026-12-01"
category: "Robotics & VLA"
readTime: "7 min read"
summary: "Dissecting the physical dynamics bottleneck of autoregressive token VLAs on deformable manipulation—and how joint video-action diffusion models turn predictive world modeling directly into robot control."
seoDescription: "Why token-based vision-language-action models struggle to fold a towel, and how World Action Models predict video and robot actions together."
tags: ["Robotics", "World Action Models", "VLA", "Embodied AI", "Reinforcement Learning"]
---

Recent Vision-Language-Action (VLA) models have demonstrated impressive semantic generalization across tabletop pick-and-place benchmarks by co-fine-tuning internet-scale Vision-Language Models (VLMs) on robot teleoperation trajectories. Yet when tasked with **contact-rich, deformable manipulation**—such as folding a crumpled towel or routing a flexible cable—purely token-autoregressive VLAs hit a fundamental ceiling.

> **Core Thesis:** High-level language reasoning tells an agent *what* sub-goal to pursue, but physical dexterous control requires predicting *how the world state evolves* under continuous force and geometry.

## 1. The Bottleneck of Autoregressive Action Tokenization

In standard VLM-to-VLA recipes, continuous end-effector deltas $\mathbf{a}_t \in \mathbb{R}^7$ are quantized into discrete bins (or compressed via residual vector quantization) and predicted next-token style:

$$p_\theta(\mathbf{a}_{t:t+H} \mid \mathbf{o}_t, \ell) = \prod_{k=0}^{H-1} p_\theta(a_{t+k} \mid \mathbf{o}_t, \ell, a_{t:t+k-1})$$

Two structural limitations arise in deformable scenes:

1. **Implicit Dynamics Blindness:** Supervised behavior cloning maps current observation $\mathbf{o}_t$ directly to action $a_t$ without explicitly supervising the resulting future visual geometry $\mathbf{o}_{t+H}$. When a towel folds unpredictably due to friction, small compounding errors push the policy out-of-distribution.
2. **Imitation Ceiling Without RL Post-Training:** Pure BC inherits suboptimal human teleoperation pauses and cannot discover corrective recovery primitives without interactive Reinforcement Learning or world-model rollouts.

## 2. World Action Models: When the Robot Policy *Is* a Video Model

Video diffusion backbones pre-trained on millions of human and physical interaction clips already encode rich priors over **3D consistency, cloth deformation, occlusion, and object permanence**. **World Action Models (WAMs)** unify predictive visual imagination and continuous control inside a joint denoising objective:

$$\mathcal{L}_{\mathrm{WAM}}(\theta) = \mathbb{E}_{\tau, \epsilon} \Big[ \big\| \epsilon_\theta(\widetilde{\mathbf{o}}_{t+1:t+K}, \widetilde{\mathbf{a}}_{t:t+K}, \mathbf{o}_t, \ell, \tau) - \epsilon \big\|_2^2 \Big]$$

Instead of treating video generation as an expensive external planner, shared spatiotemporal attention layers allow future visual latents and continuous action chunks (via flow matching) to condition on one another at every denoising step.

## 3. Companion Percept2Act Video Breakdowns

I explored these ideas across a 3-part visual deep dive on **[@Percept2Act](https://www.youtube.com/@Percept2Act)**:

- **Next-Gen VLA Models:** How RL post-training and world models break the imitation ceiling.
- **World Action Models (Part 1/2):** Why discrete LLM representations struggle with deformable dynamics.
- **World Action Models (Part 2/2):** Architectural synthesis of unified video-action policies.

## 4. Open Research Questions I Am Exploring

As I prepare for doctoral research in Embodied AI, three questions stand out as particularly exciting:

- **Spatially Anchored Visual Tokens for Control:** Can region-grounded cross-attention (similar in spirit to how we anchor FACS queries in [SAGE-AU](../papers/sage-au.html)) reduce background distraction in visuomotor policies under camera pose shifts?
- **Compute-Adaptive Inference:** Decoupling slow video imagination horizons from fast reactive flow-matching control loops (`50 Hz+`).
- **Self-Supervised Failure Recovery:** Leveraging world-model prediction error as an intrinsic uncertainty signal during real-world deployment.
