---
title: "Paper Reading List: From Robotics to World-Action Models"
date: "2026-12-05"
category: "Robotics & VLA"
summary: "A paper-only reading list of 41 papers in dependency order—starting from core robot policies and self-supervised vision, narrowing straight into latent world models, JEPA planning, and World-Action Models."
deck: "41 papers in reading order: start from robot policies and visual features, converge on latent world models and World-Action Models."
seoDescription: "Read 41 robotics papers in dependency order, from robot policies and vision-language-action models to JEPA, latent planning, and world-action models."
tags: ["Reading List", "World-Action Models", "JEPA", "VLA", "Robotics"]
readTime: "12 min read"
format: "html"
seoTitle: "World-Action Models Reading List: 41 Robotics Papers"
image: "blog/images/robotics-and-world-action-models-reading-list.jpg"
---

<div class="academic-article" id="top">
<svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">
  <defs>
    <marker id="arr" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#222222"/></marker>
    <marker id="arr-g" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#777777"/></marker>
    <marker id="arr-hi" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#C46A00"/></marker>
    <marker id="arr-bl" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#5B7FB0"/></marker>
    <marker id="arr-gr" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#6FA36A"/></marker>
    <marker id="arr-rd" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#B04A45"/></marker>
  </defs>
</svg>

<p>If you jump straight into 2025–2026 World-Action Model (WAM) papers like UniVLA, Motus, or VLA-JEPA, half the design choices look arbitrary: why freeze DINOv2 patches instead of a CLS token, why use SIGReg instead of an EMA teacher, why predict latent actions instead of pixels, and why pair a VLM with a flow-matching head.</p>

<p>Every one of those choices comes from an earlier paper. This post is a <b>paper-only reading list</b> of 41 papers arranged in dependency order: start from two parallel entry tracks (robot policies and self-supervised visual representations), follow them into VLAs and latent world models, and converge on latent planning and World-Action Models.</p>

<figure class="wide" id="fig-funnel">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 220" role="img" aria-label="Six-track paper dependency map from core robotics and visual SSL to World-Action Models">
      <!-- Top stream label -->
      <text class="fs" x="18" y="20" fill="#5B7FB0">Action &amp; robotics stream</text>
      <!-- Bottom stream label -->
      <text class="fs" x="18" y="208" fill="#3B6E36">Representation &amp; world-model stream</text>

      <!-- Track 1 -->
      <a class="fig-link" href="#track-1">
        <rect class="n-bl" x="18" y="30" width="174" height="62" rx="4"/>
        <text class="fl-b" x="105" y="54" text-anchor="middle">1. Policies &amp; data</text>
        <text class="fs" x="105" y="73" text-anchor="middle">ACT · DP · Open X · UMI</text>
      </a>
      <line class="edge" x1="192" y1="61" x2="224" y2="61" marker-end="url(#arr)"/>

      <!-- Track 2 -->
      <a class="fig-link" href="#track-2">
        <rect class="n-bl" x="224" y="30" width="184" height="62" rx="4"/>
        <text class="fl-b" x="316" y="54" text-anchor="middle">2. VLAs</text>
        <text class="fs" x="316" y="73" text-anchor="middle">RT-2 · OpenVLA · π₀ · GR00T</text>
      </a>

      <!-- Track 3 -->
      <a class="fig-link" href="#track-3">
        <rect class="n-gr" x="18" y="128" width="174" height="62" rx="4"/>
        <text class="fl-b" x="105" y="152" text-anchor="middle">3. Visual SSL</text>
        <text class="fs" x="105" y="171" text-anchor="middle">BYOL · VICReg · DINOv2</text>
      </a>
      <line class="edge" x1="192" y1="159" x2="224" y2="159" marker-end="url(#arr)"/>

      <!-- Track 4 -->
      <a class="fig-link" href="#track-4">
        <rect class="n-gr" x="224" y="128" width="184" height="62" rx="4"/>
        <text class="fl-b" x="316" y="152" text-anchor="middle">4. World models &amp; JEPA</text>
        <text class="fs" x="316" y="171" text-anchor="middle">DreamerV3 · TD-MPC2 · JEPA</text>
      </a>

      <!-- Track 4 -> Track 5 -->
      <line class="edge" x1="408" y1="159" x2="452" y2="159" marker-end="url(#arr)"/>

      <!-- Track 5 -->
      <a class="fig-link" href="#track-5">
        <rect class="n-hi" x="452" y="128" width="194" height="62" rx="4"/>
        <text class="fl-b" x="549" y="152" text-anchor="middle">5. Latent planning</text>
        <text class="fs" x="549" y="171" text-anchor="middle">DINO-WM · V-JEPA 2 · LeWM</text>
      </a>

      <!-- Merge Track 2 and Track 5 into Track 6 -->
      <path class="edge" d="M408,61 H678 V106 H700" marker-end="url(#arr)"/>
      <path class="edge-hi" d="M646,159 H678 V116 H700" marker-end="url(#arr-hi)"/>

      <!-- Track 6 -->
      <a class="fig-link" href="#track-6">
        <rect class="n-hi" x="700" y="68" width="204" height="86" rx="4"/>
        <text class="fl-b" x="802" y="96" text-anchor="middle">6. World-Action Models</text>
        <text class="fs" x="802" y="116" text-anchor="middle">Genie · LAPA · UniVLA · Seer</text>
        <text class="fs" x="802" y="134" text-anchor="middle">Motus · VLA-JEPA · La-JEPA</text>
      </a>
    </svg>
  </div>
  <figcaption><b>Figure 1. Reading map from general robotics to World-Action Models.</b> Click any track to jump straight to its table. Amber-highlighted rows across Tables 1–6 mark the 11-paper fast track if you only have two weeks.</figcaption>
</figure>

<p>Read Tracks 1–2 if you are new to robot policies, and Tracks 3–4 if you are new to self-supervised vision and world models. Amber-highlighted rows in the tables below mark the <b>11 load-bearing papers</b> you should read first before touching the rest.</p>

<section id="track-1">
<h2 data-toc="track-1">1. Core robot policies and data (7 papers)</h2>
<ol class="stage-bar" aria-label="Reading tracks">
  <li class="current"><a href="#track-1">1. Policies</a></li>
  <li><a href="#track-2">2. VLAs</a></li>
  <li><a href="#track-3">3. SSL</a></li>
  <li><a href="#track-4">4. WMs</a></li>
  <li><a href="#track-5">5. Planning</a></li>
  <li><a href="#track-6">6. WAMs</a></li>
</ol>

<p>Start here to understand why modern manipulation uses action chunks, diffusion heads, and robot-free data rigs instead of single-step regression.</p>

<figure class="wide" id="tbl-track-1">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Paper</th><th>Venue / Year</th><th>One idea to take away</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2204.01691">SayCan</a></td><td>CoRL 2022</td><td>Multiply an LLM's skill score with a learned affordance value function so language plans stay physically feasible.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2304.13705">ALOHA / ACT</a></td><td>RSS 2023</td><td>Predict chunks of future actions with a CVAE transformer to cut compounding error on fine bimanual tasks.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2303.04137">Diffusion Policy</a></td><td class="cell-hi">RSS 2023</td><td>Denoise action sequences conditioned on observations so multimodal demos do not average into obstacles.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2403.03954">3D Diffusion Policy (DP3)</a></td><td>RSS 2024</td><td>Feed a compact 3D point-cloud embedding into a diffusion head; solves manipulation from ~10 demos.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2310.08864">Open X-Embodiment</a></td><td>ICRA 2024 (Best Paper)</td><td>Pooling 60 datasets across 22 robot embodiments yields positive cross-robot transfer.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2403.12945">DROID</a></td><td>RSS 2024</td><td>76k trajectories across 564 real scenes on one standard Franka rig; scene diversity beats raw lab volume.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2402.10329">UMI</a></td><td>RSS 2024</td><td>Collect transferable manipulation demos with a hand-held GoPro gripper—no robot required during capture.</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 1. Core robot policies and data engines.</b> Read Diffusion Policy and ACT for the action decoders that later VLAs inherit; read Open X, DROID, and UMI to understand where robot training data comes from.</figcaption>
</figure>
</section>

<section id="track-2">
<h2 data-toc="track-2">2. Vision-Language-Action models (6 papers)</h2>
<ol class="stage-bar" aria-label="Reading tracks">
  <li class="done"><a href="#track-1">1. Policies</a></li>
  <li class="current"><a href="#track-2">2. VLAs</a></li>
  <li><a href="#track-3">3. SSL</a></li>
  <li><a href="#track-4">4. WMs</a></li>
  <li><a href="#track-5">5. Planning</a></li>
  <li><a href="#track-6">6. WAMs</a></li>
</ol>

<p>VLAs map observation and language straight to robot actions using a pretrained VLM. Read these six to see how action tokenization and flow-matching experts evolved—and notice that none of them explicitly predicts future states.</p>

<figure class="wide" id="tbl-track-2">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Paper</th><th>Venue / Year</th><th>One idea to take away</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2307.15818">RT-2</a></td><td>CoRL 2023</td><td>Co-fine-tune a web VLM on robot trajectories by writing discretized actions as text tokens.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2405.12213">Octo</a></td><td>RSS 2024</td><td>Compact open generalist transformer trained on 800k Open X episodes with a diffusion action head.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2406.09246">OpenVLA</a></td><td class="cell-hi">CoRL 2024 (Finalist)</td><td>Open 7B VLA fusing DINOv2 (spatial) + SigLIP (semantic) features; the standard open baseline.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2410.24164">$\pi_0$</a></td><td class="cell-hi">RSS 2025</td><td>Attach a ~300M flow-matching action expert to PaliGemma 3B for smooth continuous control up to 50 Hz.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2501.09747">FAST</a></td><td>RSS 2025 (Finalist)</td><td>Compress action chunks with DCT + BPE tokens so autoregressive VLAs handle high control rates 5× faster.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2503.14734">GR00T N1</a></td><td>arXiv 2025</td><td>Dual-system humanoid VLA: Eagle-2 VLM (slow System 2) feeding a 120 Hz flow-matching DiT (fast System 1).</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 2. Vision-Language-Action backbone papers.</b> OpenVLA and $\pi_0$ define the two open architectural templates—discrete tokens vs. flow-matching action experts—that Track 6 extends with world modeling.</figcaption>
</figure>
</section>

<section id="track-3">
<h2 data-toc="track-3">3. Self-supervised visual representations (6 papers)</h2>
<ol class="stage-bar" aria-label="Reading tracks">
  <li class="done"><a href="#track-1">1. Policies</a></li>
  <li class="done"><a href="#track-2">2. VLAs</a></li>
  <li class="current"><a href="#track-3">3. SSL</a></li>
  <li><a href="#track-4">4. WMs</a></li>
  <li><a href="#track-5">5. Planning</a></li>
  <li><a href="#track-6">6. WAMs</a></li>
</ol>

<p>Every latent world model lives or dies by its encoder $z_t = f_\theta(o_t)$. Reconstructing raw pixels wastes capacity on textures and shadows, whereas predicting in latent space risks <b>representation collapse</b> (mapping every image to the same constant vector). Read these six papers to understand the three anti-collapse recipes reused across all JEPA world models.</p>

<figure id="fig-ssl-collapse">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 184" role="img" aria-label="Three self-supervised paradigms and how they prevent latent collapse">
      <!-- Box 1: JEA -->
      <rect class="n-bl" x="14" y="16" width="218" height="152" rx="4"/>
      <text class="fl-b" x="123" y="39" text-anchor="middle">1. Two-view JEA</text>
      <text class="fs" x="123" y="57" text-anchor="middle">SimCLR · BYOL · VICReg · DINO</text>
      <rect class="n-wh" x="28" y="70" width="190" height="36" rx="3"/>
      <text class="fs" x="123" y="92" text-anchor="middle">Two views <tspan class="fm">x, x'</tspan> → match <tspan class="fm">z, z'</tspan></text>
      <rect class="n-pn" x="28" y="116" width="190" height="40" rx="3"/>
      <text class="fs" x="123" y="133" text-anchor="middle">Stop collapse: negatives,</text>
      <text class="fs" x="123" y="149" text-anchor="middle">EMA + stop-grad, or var/cov</text>

      <!-- Box 2: Generative -->
      <rect class="n-rd" x="251" y="16" width="218" height="152" rx="4"/>
      <text class="fl-b" x="360" y="39" text-anchor="middle">2. Generative (pixels)</text>
      <text class="fs" x="360" y="57" text-anchor="middle">MAE · Video diffusion</text>
      <rect class="n-wh" x="265" y="70" width="190" height="36" rx="3"/>
      <text class="fs" x="360" y="92" text-anchor="middle">Masked <tspan class="fm">x</tspan> → reconstruct pixels</text>
      <rect class="n-pn" x="265" y="116" width="190" height="40" rx="3"/>
      <text class="fs" x="360" y="133" text-anchor="middle">No collapse, but wastes</text>
      <text class="fs" x="360" y="149" text-anchor="middle">capacity on unpredictable detail</text>

      <!-- Box 3: JEPA -->
      <rect class="n-hi" x="488" y="16" width="218" height="152" rx="4"/>
      <text class="fl-b" x="597" y="39" text-anchor="middle">3. Predictive (JEPA)</text>
      <text class="fs" x="597" y="57" text-anchor="middle">I-JEPA · V-JEPA · LeJEPA</text>
      <rect class="n-wh" x="502" y="70" width="190" height="36" rx="3"/>
      <text class="fs" x="597" y="92" text-anchor="middle"><tspan class="fm">g(z</tspan><tspan font-size="9" dy="2">x</tspan><tspan dy="-2" class="fm">, c) → ẑ</tspan><tspan font-size="9" dy="2">y</tspan> (feature space)</text>
      <rect class="n-gr" x="502" y="116" width="190" height="40" rx="3"/>
      <text class="fs" x="597" y="133" text-anchor="middle">Drops pixel noise; becomes a</text>
      <text class="fs" x="597" y="149" text-anchor="middle">world model when <tspan class="fm">c</tspan> = action</text>
    </svg>
  </div>
  <figcaption><b>Figure 2. Why JEPA sits between invariance and pixel reconstruction.</b> Two-view methods need hand-made augmentations; pixel decoders waste capacity on noise. Predicting in feature space conditioned on mask or action gives the latent world-model template.</figcaption>
</figure>

<figure class="wide" id="tbl-track-3">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Paper</th><th>Venue / Year</th><th>One idea to take away</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2002.05709">SimCLR</a></td><td>ICML 2020</td><td>Contrastive InfoNCE loss: pull two views together, push batch negatives apart to prevent collapse.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2006.07733">BYOL</a></td><td>NeurIPS 2020</td><td>Drop negative pairs via an online predictor chasing an EMA target encoder with stop-gradient—the exact pattern I-JEPA and V-JEPA reuse.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2105.04906">VICReg</a></td><td>ICLR 2022</td><td>Prevent collapse directly with variance and covariance penalties; later reused inside PLDM and C-JEPA.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2111.06377">MAE</a></td><td>CVPR 2022</td><td>Mask 75% of image patches and reconstruct pixels—the direct generative baseline against which I-JEPA is defined.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2304.07193">DINOv2</a></td><td class="cell-hi">TMLR 2024</td><td>Self-distilled patch tokens segment object parts consistently without labels; powers OpenVLA, DINO-WM, and UniVLA.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2203.12601">R3M</a></td><td>CoRL 2022</td><td>Pretrain frozen robot control encoders on Ego4D human video via time-contrastive and video-language objectives.</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 3. Visual representation foundations.</b> Focus on how BYOL, VICReg, and DINOv2 prevent collapse—those exact losses reappear in every end-to-end latent world model.</figcaption>
</figure>
</section>

<section id="track-4">
<h2 data-toc="track-4">4. Classic and JEPA world models (8 papers)</h2>
<ol class="stage-bar" aria-label="Reading tracks">
  <li class="done"><a href="#track-1">1. Policies</a></li>
  <li class="done"><a href="#track-2">2. VLAs</a></li>
  <li class="done"><a href="#track-3">3. SSL</a></li>
  <li class="current"><a href="#track-4">4. WMs</a></li>
  <li><a href="#track-5">5. Planning</a></li>
  <li><a href="#track-6">6. WAMs</a></li>
</ol>

<p>A world model pairs an encoder $z_t = f(o_t)$ with latent dynamics $\hat{z}_{t+1} = g(z_t, a_t)$. Classic world models anchored $z_t$ with pixel reconstruction (Dreamer) or task rewards (MuZero, TD-MPC2). The JEPA line removes both—making reward-free pretraining on massive unlabeled video possible.</p>

<figure class="wide" id="tbl-track-4">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Paper</th><th>Venue / Year</th><th>One idea to take away</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/1803.10122">World Models</a></td><td>arXiv 2018</td><td>Original V+M+C split: VAE compresses frames, MDN-RNN predicts latent futures, tiny controller trains in imagination.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/1811.04551">PlaNet</a></td><td>ICML 2019</td><td>Introduces the RSSM (deterministic memory + stochastic latent) and online CEM planning in latent space.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2301.04104">DreamerV3</a></td><td class="cell-hi">Nature 2025</td><td>Discrete stochastic latents, symlog scaling, and free bits let one hyperparameter config solve 150+ tasks via imagined RL.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/1911.08265">MuZero</a></td><td>Nature 2020</td><td>Drops observation reconstruction completely; latent states are anchored solely to value, reward, and policy predictions.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2310.16828">TD-MPC2</a></td><td>ICLR 2024</td><td>Decoder-free continuous-control latent world model with SimNorm + MPPI planning across 104 tasks.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2301.08243">I-JEPA</a></td><td>CVPR 2023</td><td>Predict semantic masked image blocks in EMA feature space without hand-crafted data augmentations.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2404.08471">V-JEPA</a></td><td>TMLR 2024</td><td>Predict masked spatio-temporal video tubes in feature space; beats pixel targets across all frozen evaluations.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2511.08544">LeJEPA</a></td><td>arXiv 2025</td><td>Replaces EMA/stop-grad heuristics with SIGReg (isotropic Gaussianity over 1D projections), enabling simple end-to-end JEPA training.</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 4. From reconstruction- and reward-based world models to JEPA.</b> Watch what anchors the latent state $z$ as you read down: pixels (DreamerV3) → rewards (MuZero, TD-MPC2) → EMA features (I/V-JEPA) → Gaussian statistics (LeJEPA).</figcaption>
</figure>
</section>

<section id="track-5">
<h2 data-toc="track-5">5. Latent planning and plannable geometry (6 papers)</h2>
<ol class="stage-bar" aria-label="Reading tracks">
  <li class="done"><a href="#track-1">1. Policies</a></li>
  <li class="done"><a href="#track-2">2. VLAs</a></li>
  <li class="done"><a href="#track-3">3. SSL</a></li>
  <li class="done"><a href="#track-4">4. WMs</a></li>
  <li class="current"><a href="#track-5">5. Planning</a></li>
  <li><a href="#track-6">6. WAMs</a></li>
</ol>

<p>Once an action-conditioned JEPA predicts $\hat{z}_{t+1} = g(z_t, a_t)$, you can plan zero-shot to a goal image $o_g$ by searching action sequences that minimize $\|\hat{z}_{t+H} - f(o_g)\|$. These six papers build that recipe—and expose its three core limits: token cost, curved latent geometry, and long horizons.</p>

<figure class="wide" id="tbl-track-5">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Paper</th><th>Venue / Year</th><th>One idea to take away</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2411.04983">DINO-WM</a></td><td class="cell-hi">ICML 2025</td><td>Train an offline ViT predictor over frozen DINOv2 patch grids; proves spatial patch tokens beat global CLS vectors on manipulation.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2502.14819">PLDM</a></td><td>NeurIPS 2025</td><td>Controlled study showing reward-free JEPA planning generalizes better than offline RL on unseen layouts and limited coverage.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2506.09985">V-JEPA 2 (+AC)</a></td><td class="cell-hi">arXiv 2025</td><td>Pretrain ViT-g on &gt;1M h video, add an action-conditioned predictor on &lt;62 h DROID, and run zero-shot Franka pick-and-place.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2603.19312">LeWorldModel (LeWM)</a></td><td class="cell-hi">arXiv 2026</td><td>End-to-end pixel JEPA world model (15M params, MSE + SIGReg only) planning ~50× faster than DINO-WM on one GPU.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2603.12231">Temporal Straightening</a></td><td>ICML 2026</td><td>Shows "predictive ≠ plannable": penalizing trajectory curvature removes local minima in latent distance costs.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2604.03208">Hierarchical Latent WM</a></td><td>CoRL 2026</td><td>Nest high-level macro-action planning above primitive rollouts; lifts real Franka pick-and-place from 0% to 70%.</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 5. Reward-free latent planning.</b> Notice the central trade-off: rich patch grids (DINO-WM, V-JEPA 2-AC) plan accurately on manipulation but take seconds per action; compact vectors (LeWM) are 50× faster but need geometric or hierarchical structure.</figcaption>
</figure>
</section>

<section id="track-6">
<h2 data-toc="track-6">6. Latent actions and World-Action Models (8 papers)</h2>
<ol class="stage-bar" aria-label="Reading tracks">
  <li class="done"><a href="#track-1">1. Policies</a></li>
  <li class="done"><a href="#track-2">2. VLAs</a></li>
  <li class="done"><a href="#track-3">3. SSL</a></li>
  <li class="done"><a href="#track-4">4. WMs</a></li>
  <li class="done"><a href="#track-5">5. Planning</a></li>
  <li class="current"><a href="#track-6">6. WAMs</a></li>
</ol>

<p>This is where the two streams of Figure 1 merge. Robot action labels are scarce, while internet video is abundant. <b>World-Action Models (WAMs)</b> infer a compact <i>latent action</i> explaining what changed between $o_t$ and $o_{t+1}$, or jointly train one architecture to predict future states and output robot actions. Read these eight papers to trace how the "what changed" signal progressively stripped away visual distractors:</p>

<figure class="wide" id="fig-wam-taxonomy">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 206" role="img" aria-label="Four definitions of latent actions from pixel reconstruction to leakage-free JEPA targets">
      <!-- Input box -->
      <rect class="n-pn" x="14" y="64" width="112" height="72" rx="4"/>
      <text class="fl-b" x="70" y="92" text-anchor="middle">Video pair</text>
      <text class="fs" x="70" y="114" text-anchor="middle"><tspan class="fm">(o</tspan><tspan font-size="9" dy="2">t</tspan><tspan dy="-2" class="fm">, o</tspan><tspan font-size="9" dy="2">t+k</tspan><tspan dy="-2" class="fm">)</tspan></text>
      <line class="edge" x1="126" y1="100" x2="154" y2="100" marker-end="url(#arr)"/>

      <!-- Stage 1: Pixel VQ -->
      <rect class="n-rd" x="154" y="24" width="174" height="152" rx="4"/>
      <text class="fl-b" x="241" y="48" text-anchor="middle">1. Pixel VQ</text>
      <text class="fs" x="241" y="66" text-anchor="middle">Genie · LAPA</text>
      <rect class="n-wh" x="168" y="80" width="146" height="36" rx="3"/>
      <text class="fs" x="241" y="102" text-anchor="middle">Reconstruct <tspan class="fm">ô</tspan><tspan font-size="9" dy="2">t+k</tspan></text>
      <text class="fs" x="241" y="138" text-anchor="middle" fill="#B04A45">Encodes camera shake</text>
      <text class="fs" x="241" y="154" text-anchor="middle" fill="#B04A45">&amp; background motion</text>
      <line class="edge" x1="328" y1="100" x2="352" y2="100" marker-end="url(#arr)"/>

      <!-- Stage 2: DINO feature VQ -->
      <rect class="n-bl" x="352" y="24" width="174" height="152" rx="4"/>
      <text class="fl-b" x="439" y="48" text-anchor="middle">2. DINO features</text>
      <text class="fs" x="439" y="66" text-anchor="middle">UniVLA</text>
      <rect class="n-wh" x="366" y="80" width="146" height="36" rx="3"/>
      <text class="fs" x="439" y="102" text-anchor="middle">2-stage DINOv2 VQ</text>
      <text class="fs" x="439" y="138" text-anchor="middle">Isolates task-centric</text>
      <text class="fs" x="439" y="154" text-anchor="middle">motion via language</text>
      <line class="edge" x1="526" y1="100" x2="550" y2="100" marker-end="url(#arr)"/>

      <!-- Stage 3: Optical flow -->
      <rect class="n-gr" x="550" y="24" width="174" height="152" rx="4"/>
      <text class="fl-b" x="637" y="48" text-anchor="middle">3. Optical flow</text>
      <text class="fs" x="637" y="66" text-anchor="middle">Motus</text>
      <rect class="n-wh" x="564" y="80" width="146" height="36" rx="3"/>
      <text class="fs" x="637" y="102" text-anchor="middle">Compressed flow <tspan class="fm">z</tspan><tspan font-size="9" dy="2">t</tspan></text>
      <text class="fs" x="637" y="138" text-anchor="middle">Embodiment-agnostic</text>
      <text class="fs" x="637" y="154" text-anchor="middle">delta across 3 experts</text>
      <line class="edge" x1="724" y1="100" x2="748" y2="100" marker-end="url(#arr)"/>

      <!-- Stage 4: JEPA target -->
      <rect class="n-hi" x="748" y="24" width="158" height="152" rx="4"/>
      <text class="fl-b" x="827" y="48" text-anchor="middle">4. JEPA target</text>
      <text class="fs" x="827" y="66" text-anchor="middle">VLA-JEPA · La-JEPA</text>
      <rect class="n-wh" x="760" y="80" width="134" height="36" rx="3"/>
      <text class="fs" x="827" y="102" text-anchor="middle">Predict future <tspan class="fm">z</tspan><tspan font-size="9" dy="2">t+k</tspan></text>
      <text class="fs" x="827" y="138" text-anchor="middle" fill="#C46A00">Future = target only</text>
      <text class="fs" x="827" y="154" text-anchor="middle" fill="#C46A00">(zero input leakage)</text>
    </svg>
  </div>
  <figcaption><b>Figure 3. Evolution of latent actions inside World-Action Models.</b> Each step strips out task-irrelevant appearance noise—moving from pixel reconstruction (Genie, LAPA) to DINOv2 space (UniVLA), optical flow (Motus), and leakage-free JEPA targets (VLA-JEPA, La-JEPA).</figcaption>
</figure>

<figure class="wide" id="tbl-track-6">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Paper</th><th>Venue / Year</th><th>One idea to take away</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2402.15391">Genie</a></td><td>ICML 2024</td><td>Unsupervised 8-code VQ latent action model (LAM) turns unlabeled video into an interactive playable world.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2410.11758">LAPA</a></td><td>ICLR 2025</td><td>Pretrain a VLM to predict discrete pixel-VQ latent actions from action-free video, then swap in a real action head.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2412.15109">Seer</a></td><td>arXiv 2024</td><td>Predictive inverse dynamics: predict future visual latents first, then infer the robot action that leads there.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2502.01828">FOREWARN</a></td><td>RSS 2025</td><td>Use a latent world model + VLM at test time to roll out and steer candidate actions before execution.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2505.06111">UniVLA</a></td><td class="cell-hi">RSS 2025</td><td>Disentangle task-centric latent actions in DINOv2 space (filtering camera/background motion); beats OpenVLA with &lt;1/20 compute.</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2512.13030">Motus</a></td><td class="cell-hi">arXiv 2025</td><td>Unified Mixture-of-Transformers (video + VLM + action experts) linked by optical-flow latent actions across five modes (WM, VLA, IDM, video, joint).</td></tr>
        <tr><td class="row-key cell-hi"><a href="https://arxiv.org/abs/2602.10098">VLA-JEPA</a></td><td class="cell-hi">arXiv 2026</td><td>Leakage-free JEPA pretraining for VLAs: future frames serve strictly as latent supervision targets, never as encoder inputs.</td></tr>
        <tr><td class="row-key"><a href="https://arxiv.org/abs/2611.08156">La-JEPA</a></td><td>arXiv 2026</td><td>Compact counter-trend to giant VLAs: train a small policy from scratch inside a frozen JEPA space to jointly predict future features and actions.</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 6. Latent actions and World-Action Models.</b> Together, UniVLA, Motus, VLA-JEPA, and La-JEPA define the current frontier—and leave a clean open experiment: nobody has yet benchmarked all four latent-action definitions on the same backbone and dataset.</figcaption>
</figure>
</section>

<section id="fast-track">
<h2 data-toc="fast-track">Two-week fast track &amp; copyable checklist</h2>

<p>If you only have two weeks before writing code, read the 11 amber-highlighted papers in this exact order—roughly one per day:</p>

<div class="callout callout--check">
  <b>11-paper minimum core:</b>
  <ul>
    <li><b>Days 1–3 (Robotics &amp; VLA):</b> Diffusion Policy → OpenVLA → $\pi_0$.</li>
    <li><b>Days 4–8 (Latent world models &amp; planning):</b> DINOv2 → DreamerV3 → DINO-WM → V-JEPA 2 (+AC) → LeWorldModel.</li>
    <li><b>Days 9–11 (World-Action Models):</b> UniVLA → Motus → VLA-JEPA.</li>
  </ul>
</div>

<p>Copy the plain-text reading checklist below into Notion, Obsidian, or a repo README to track your notes:</p>

<pre class="worksheet" id="wam-reading-checklist">ROBOTICS → WORLD-ACTION MODELS READING CHECKLIST (41 PAPERS)

[Track 1 · Policies &amp; Data]
[ ] SayCan (2204.01691)          [ ] ALOHA / ACT (2304.13705)
[ ] Diffusion Policy* (2303.04137) [ ] DP3 (2403.03954)
[ ] Open X-Embodiment (2310.08864) [ ] DROID (2403.12945)
[ ] UMI (2402.10329)

[Track 2 · VLAs]
[ ] RT-2 (2307.15818)            [ ] Octo (2405.12213)
[ ] OpenVLA* (2406.09246)        [ ] pi0* (2410.24164)
[ ] FAST (2501.09747)            [ ] GR00T N1 (2503.14734)

[Track 3 · Visual SSL]
[ ] SimCLR (2002.05709)          [ ] BYOL (2006.07733)
[ ] VICReg (2105.04906)          [ ] MAE (2111.06377)
[ ] DINOv2* (2304.07193)         [ ] R3M (2203.12601)

[Track 4 · World Models &amp; JEPA]
[ ] World Models (1803.10122)    [ ] PlaNet (1811.04551)
[ ] DreamerV3* (2301.04104)      [ ] MuZero (1911.08265)
[ ] TD-MPC2 (2310.16828)         [ ] I-JEPA (2301.08243)
[ ] V-JEPA (2404.08471)          [ ] LeJEPA (2511.08544)

[Track 5 · Latent Planning]
[ ] DINO-WM* (2411.04983)        [ ] PLDM (2502.14819)
[ ] V-JEPA 2 (+AC)* (2506.09985) [ ] LeWorldModel* (2603.19312)
[ ] Temporal Straightening (2603.12231) [ ] Hierarchical LWM (2604.03208)

[Track 6 · World-Action Models]
[ ] Genie (2402.15391)           [ ] LAPA (2410.11758)
[ ] Seer (2412.15109)            [ ] FOREWARN (2502.01828)
[ ] UniVLA* (2505.06111)         [ ] Motus* (2512.13030)
[ ] VLA-JEPA* (2602.10098)       [ ] La-JEPA (2611.08156)

(* = 11-paper two-week fast track)</pre>
<button type="button" class="copy-btn-clean" data-copy="wam-reading-checklist" hidden>Copy checklist</button>
<span class="copy-status" role="status"></span>

<p>For the broader conference trends behind these directions, see <a href="robotics-research-directions-2022-2026.html">Where Robotics Research Is Actually Going (2022–2026)</a>; for the classical mechanics and control curriculum that sits underneath them, see <a href="robotics-research-roadmap-2026.html">Robotics and Embodied AI Research Roadmap</a>.</p>
</section>
</div>
