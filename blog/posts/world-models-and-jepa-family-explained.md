---
title: "Latent World Models and the JEPA Family: A Complete Illustrated Guide"
date: "2026-12-05"
category: "Robotics & VLA"
summary: "An 8-part illustrated guide following the full lineage from self-supervised representations (SimCLR, BYOL, VICReg, DINOv2, MAE) through DreamerV3 and TD-MPC2 to I-JEPA, V-JEPA 2, LeJEPA, LeWorldModel, latent planning, World-Action Models, and autonomous driving."
deck: "Big picture first, then step-by-step math and architecture for every layer—from SSL and collapse to JEPA, latent planning, and World-Action Models."
seoDescription: "Complete illustrated guide to Latent World Models and the JEPA family: SSL foundations, collapse, RSSM, DreamerV3, TD-MPC2, I-JEPA, V-JEPA 2-AC, LeJEPA SIGReg, LeWorldModel, CEM planning, UniVLA, Motus, VLA-JEPA, and LAW."
tags: ["World Models", "JEPA", "Representation Learning", "Planning", "World-Action Models"]
readTime: "32 min read"
format: "html"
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

<p>A single $224 \times 224$ RGB camera frame contains $150{,}528$ numbers. Almost all of them describe lighting shimmer, wall texture, or leaves moving in the wind—useless for deciding where to move a robot arm or steer a car. If a model tries to predict future <i>pixels</i>, it spends most of its capacity predicting noise. Yet if you compress frames into a compact latent state $z_t = f_\theta(o_t)$ and predict purely in latent space, gradient descent finds an instant cheat: map every image to the same constant vector and get zero prediction loss.</p>

<p>Everything in this guide grows out of that single tension. To make a long field easy to follow without losing depth, <b>every part opens with a big-picture diagram</b> showing how all its pieces fit into the whole system, and <b>every subsection explains what job that method plays inside the big picture</b> before unpacking its equations symbol by symbol.</p>

<!-- ==================== PART 1: BIG MAP ==================== -->
<section id="part-1-map">
<h2 data-toc="part-1-map">Part 1: The big map and shared notation</h2>
<ol class="stage-bar" aria-label="Guide parts">
  <li class="current"><a href="#part-1-map">1. Map</a></li>
  <li><a href="#part-2-ssl">2. SSL</a></li>
  <li><a href="#part-3-classic-wm">3. Classic</a></li>
  <li><a href="#part-4-jepa">4. JEPA</a></li>
  <li><a href="#part-5-planning">5. Plan</a></li>
  <li><a href="#part-6-wam">6. WAMs</a></li>
  <li><a href="#part-7-driving">7. Drive</a></li>
  <li><a href="#part-8-synthesis">8. Gaps</a></li>
</ol>

<p><b>Big picture:</b> A complete latent world-model system answers four stacked questions: (1) <i>How do we compress raw pixels $o_t$ into a useful latent $z_t$ without collapse?</i> (Part 2), (2) <i>How do we predict how $z_t$ moves under actions $a_t$?</i> (Parts 3–4), (3) <i>How do we search or learn actions inside that latent space?</i> (Part 5), and (4) <i>How do we scale to unlabeled video, language-conditioned robots, and autonomous cars?</i> (Parts 6–7).</p>

<figure class="wide" id="fig-master-map">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 940 248" role="img" aria-label="Master 8-part system map showing how SSL, classic world models, JEPA, planning, WAMs, and driving connect">
      <!-- Top horizontal system flow -->
      <rect class="n-gr" x="14" y="24" width="112" height="58" rx="4"/>
      <text class="fl-b" x="70" y="48" text-anchor="middle">Raw frame <tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <text class="fs" x="70" y="66" text-anchor="middle">~150k pixels</text>
      <line class="edge" x1="126" y1="53" x2="152" y2="53" marker-end="url(#arr)"/>

      <a class="fig-link" href="#part-2-ssl">
        <rect class="n-bl" x="152" y="24" width="154" height="58" rx="4"/>
        <text class="fl-b" x="229" y="47" text-anchor="middle">Part 2 · Encoder <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan></text>
        <text class="fs" x="229" y="66" text-anchor="middle">SSL &amp; anti-collapse → <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      </a>
      <line class="edge" x1="306" y1="53" x2="334" y2="53" marker-end="url(#arr)"/>

      <a class="fig-link" href="#part-4-jepa">
        <rect class="n-hi" x="334" y="24" width="194" height="58" rx="4"/>
        <text class="fl-b" x="431" y="47" text-anchor="middle">Parts 3–4 · Dynamics <tspan class="fm">g</tspan><tspan font-size="8.5" dy="2">φ</tspan></text>
        <text class="fs" x="431" y="66" text-anchor="middle">RSSM · TD-MPC2 · JEPA → <tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">t+1</tspan></text>
      </a>
      <line class="edge" x1="528" y1="53" x2="556" y2="53" marker-end="url(#arr)"/>

      <a class="fig-link" href="#part-5-planning">
        <rect class="n-hi" x="556" y="24" width="166" height="58" rx="4"/>
        <text class="fl-b" x="639" y="47" text-anchor="middle">Part 5 · Planner</text>
        <text class="fs" x="639" y="66" text-anchor="middle">CEM · MPPI · HWM → <tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      </a>
      <line class="edge" x1="722" y1="53" x2="752" y2="53" marker-end="url(#arr)"/>

      <a class="fig-link" href="#part-6-wam">
        <rect class="n-gr" x="752" y="24" width="174" height="58" rx="4"/>
        <text class="fl-b" x="839" y="47" text-anchor="middle">Parts 6–7 · Deploy</text>
        <text class="fs" x="839" y="66" text-anchor="middle">WAMs · VLAs · Driving</text>
      </a>

      <!-- Rollout loop under Dynamics + Planner -->
      <path class="edge-hi" d="M639,82 V112 H431 V82" marker-end="url(#arr-hi)"/>
      <text class="fs" x="535" y="126" text-anchor="middle" fill="#C46A00">Imagine H steps before acting</text>

      <!-- Bottom two bands: Shared Notation + 8-Part Flow -->
      <rect class="n-pn" x="14" y="146" width="912" height="88" rx="4"/>
      <text class="fl-b" x="30" y="168">Shared notation used throughout every equation below:</text>
      <text class="fs" x="30" y="190"><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> = observation (image/video)   ·   </tspan><tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> = action   ·   </tspan><tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> / </tspan><tspan class="fm">s</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> = latent state   ·   </tspan><tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> = unsupervised latent action</tspan></text>
      <text class="fs" x="30" y="212"><tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan><tspan dy="-2"> = online encoder   ·   </tspan><tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ̄</tspan><tspan dy="-2"> = EMA target encoder   ·   </tspan><tspan class="fm">g</tspan><tspan font-size="8.5" dy="2">φ</tspan><tspan dy="-2"> / </tspan><tspan class="fm">P</tspan><tspan font-size="8.5" dy="2">φ</tspan><tspan dy="-2"> = dynamics predictor   ·   </tspan><tspan class="fm">ẑ</tspan><tspan dy="0"> = predicted latent   ·   sg(·) = stop-gradient</tspan></text>
    </svg>
  </div>
  <figcaption><b>Figure 1. Master blueprint of the entire field.</b> Click any colored block to jump to its part. Every paper in this guide improves one specific block of this pipeline—or removes a fragile dependency between two blocks.</figcaption>
</figure>

<p>Hold onto one rule when reading the numbers that follow: every result is quoted directly from the paper that introduced the method, and because benchmarks differ in data and settings, compare numbers strictly <i>inside</i> one table of one paper.</p>
</section>

<!-- ==================== PART 2: SSL ==================== -->
<section id="part-2-ssl">
<h2 data-toc="part-2-ssl">Part 2: Self-supervised representations — what is z?</h2>
<ol class="stage-bar" aria-label="Guide parts">
  <li class="done"><a href="#part-1-map">1. Map</a></li>
  <li class="current"><a href="#part-2-ssl">2. SSL</a></li>
  <li><a href="#part-3-classic-wm">3. Classic</a></li>
  <li><a href="#part-4-jepa">4. JEPA</a></li>
  <li><a href="#part-5-planning">5. Plan</a></li>
  <li><a href="#part-6-wam">6. WAMs</a></li>
  <li><a href="#part-7-driving">7. Drive</a></li>
  <li><a href="#part-8-synthesis">8. Gaps</a></li>
</ol>

<p><b>Big picture for Part 2:</b> Before predicting how the world evolves, an encoder $z_t = f_\theta(o_t)$ must turn pixels into a vector (or patch grid) that is <i>compact</i>, <i>task-relevant</i> (keeps object poses and contacts; drops shadows), and <i>non-collapsed</i>. Every self-supervised learning (SSL) method falls into one of three architectures—two-view invariance (JEA), pixel reconstruction (generative), or feature prediction (JEPA)—and prevents collapse using one of three mechanisms: batch negatives (2.1), EMA asymmetry (2.2), or explicit variance/covariance statistics (2.3).</p>

<figure class="wide" id="fig-part2-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 232" role="img" aria-label="Part 2 big picture: healthy versus collapsed latent geometry and the four SSL subsections">
      <!-- Top row: Collapse geometry -->
      <rect class="n-pn" x="14" y="12" width="284" height="122" rx="4"/>
      <text class="fl-b" x="156" y="33" text-anchor="middle">Healthy latent space</text>
      <rect class="n-wh" x="56" y="44" width="200" height="78" rx="3"/>
      <line stroke="#D2D2D2" stroke-width="1" x1="156" y1="50" x2="156" y2="116"/>
      <line stroke="#D2D2D2" stroke-width="1" x1="66" y1="83" x2="246" y2="83"/>
      <circle cx="96" cy="64" r="3.5" fill="#6FA36A"/><circle cx="136" cy="56" r="3.5" fill="#6FA36A"/>
      <circle cx="192" cy="62" r="3.5" fill="#6FA36A"/><circle cx="222" cy="82" r="3.5" fill="#6FA36A"/>
      <circle cx="116" cy="104" r="3.5" fill="#6FA36A"/><circle cx="172" cy="108" r="3.5" fill="#6FA36A"/>
      <circle cx="212" cy="104" r="3.5" fill="#6FA36A"/><circle cx="86" cy="92" r="3.5" fill="#6FA36A"/>

      <rect class="n-pn" x="318" y="12" width="284" height="122" rx="4"/>
      <text class="fl-b" x="460" y="33" text-anchor="middle" fill="#B04A45">Complete collapse</text>
      <rect class="n-wh" x="360" y="44" width="200" height="78" rx="3"/>
      <line stroke="#D2D2D2" stroke-width="1" x1="460" y1="50" x2="460" y2="116"/>
      <line stroke="#D2D2D2" stroke-width="1" x1="370" y1="83" x2="550" y2="83"/>
      <circle cx="460" cy="83" r="6" fill="#F6D3D1" stroke="#B04A45" stroke-width="1.6"/>
      <text class="fs" x="460" y="109" text-anchor="middle" fill="#B04A45">all inputs → same <tspan class="fm">c</tspan> (loss = 0)</text>

      <rect class="n-pn" x="622" y="12" width="284" height="122" rx="4"/>
      <text class="fl-b" x="764" y="33" text-anchor="middle" fill="#C46A00">Dimensional collapse</text>
      <rect class="n-wh" x="664" y="44" width="200" height="78" rx="3"/>
      <line stroke="#D2D2D2" stroke-width="1" x1="764" y1="50" x2="764" y2="116"/>
      <line stroke="#D2D2D2" stroke-width="1" x1="674" y1="83" x2="854" y2="83"/>
      <line stroke="#FCE5C9" stroke-width="7" stroke-linecap="round" x1="700" y1="104" x2="828" y2="62"/>
      <circle cx="712" cy="100" r="3" fill="#C46A00"/><circle cx="744" cy="89" r="3" fill="#C46A00"/>
      <circle cx="778" cy="78" r="3" fill="#C46A00"/><circle cx="812" cy="67" r="3" fill="#C46A00"/>
      <text class="fs" x="764" y="114" text-anchor="middle" fill="#C46A00">only 1–2 axes alive</text>

      <!-- Bottom row: 4 subsections mapped to the big picture -->
      <rect class="n-bl" x="14" y="152" width="212" height="66" rx="4"/>
      <text class="fl-b" x="120" y="174" text-anchor="middle">2.1 Contrastive</text>
      <text class="fs" x="120" y="191" text-anchor="middle">SimCLR · InfoNCE</text>
      <text class="fs" x="120" y="207" text-anchor="middle">Push negatives apart</text>

      <rect class="n-hi" x="241" y="152" width="212" height="66" rx="4"/>
      <text class="fl-b" x="347" y="174" text-anchor="middle">2.2 Asymmetry + EMA</text>
      <text class="fs" x="347" y="191" text-anchor="middle">BYOL · DINO / DINOv2</text>
      <text class="fs" x="347" y="207" text-anchor="middle">Reused by I/V-JEPA</text>

      <rect class="n-gr" x="468" y="152" width="212" height="66" rx="4"/>
      <text class="fl-b" x="574" y="174" text-anchor="middle">2.3 Explicit stats</text>
      <text class="fs" x="574" y="191" text-anchor="middle">VICReg (var + cov)</text>
      <text class="fs" x="574" y="207" text-anchor="middle">Reused by PLDM → LeJEPA</text>

      <rect class="n-rd" x="695" y="152" width="211" height="66" rx="4"/>
      <text class="fl-b" x="800" y="174" text-anchor="middle">2.4 Pixel masking</text>
      <text class="fs" x="800" y="191" text-anchor="middle">MAE (75% masked)</text>
      <text class="fs" x="800" y="207" text-anchor="middle">No collapse, keeps noise</text>
    </svg>
  </div>
  <figcaption><b>Figure 2. Part 2 big picture: the collapse trap and four SSL answers.</b> Complete collapse makes every input identical; dimensional collapse silently kills most coordinates so planning distances fail. Every subsection below solves collapse a different way.</figcaption>
</figure>

<h3>2.1 Contrastive learning: SimCLR and InfoNCE</h3>
<p class="role-note"><b>Role in the big picture:</b> Shows the most direct way to stop collapse—literally push different images apart in the batch—at the cost of needing strong hand-crafted augmentations and large batch sizes.</p>

<p><b>SimCLR</b> <a href="#ref-1">[1]</a> takes an image $x$, creates two random augmented views $x_i, x_j$ (crop, color jitter, blur), encodes them through $f_\theta$ and a projection head into normalized vectors $z_i, z_j$, and minimizes the <b>InfoNCE</b> (NT-Xent) loss:</p>

$$\ell(i, j) = -\log \frac{\exp\big(\operatorname{sim}(z_i, z_j) / \tau\big)}{\sum_{k \neq i} \exp\big(\operatorname{sim}(z_i, z_k) / \tau\big)}$$

<p>Read this equation as a tug-of-war in plain words:</p>
<ul>
  <li><b>Numerator $\exp(\operatorname{sim}(z_i, z_j)/\tau)$:</b> measures cosine similarity between two views of the <i>same</i> image. Minimizing $-\log$ pulls $z_i$ and $z_j$ together.</li>
  <li><b>Denominator $\sum_{k \neq i} \exp(\operatorname{sim}(z_i, z_k)/\tau)$:</b> sums similarity against <i>every other image</i> in the batch (the negatives). Making the denominator small pushes unrelated images apart, so collapse is impossible.</li>
  <li><b>Temperature $\tau$:</b> sharpens the penalty on "hard negatives"—unrelated images that look almost right.</li>
</ul>
<p><i>Limit for robotics:</i> color jitter or random cropping can destroy task-critical cues (e.g., cropping out the mug handle or recoloring a red block).</p>

<h3>2.2 Asymmetry and EMA: BYOL and DINO / DINOv2</h3>
<p class="role-note"><b>Role in the big picture:</b> Removes negative pairs completely using an <i>online predictor chasing a slowly moving EMA target</i>—the exact mechanical blueprint that I-JEPA, V-JEPA, and V-JEPA 2 inherit.</p>

<p><b>BYOL</b> <a href="#ref-2">[2]</a> splits the network into an <b>online branch</b> (encoder $f_\theta \to$ projector $\to$ predictor $q_\theta$) and a <b>target branch</b> (encoder $f_\xi \to$ projector, <i>no predictor</i>). Gradients flow <i>only</i> through the online branch (<code>stop-gradient</code>), while target weights $\xi$ track $\theta$ via an exponential moving average (EMA):</p>

$$\mathcal{L}_{\text{BYOL}} = \big\|\,\bar{q}_\theta(z_\theta) - \operatorname{sg}(\bar{z}'_\xi)\,\big\|_2^2, \qquad \xi \leftarrow \tau\,\xi + (1 - \tau)\,\theta$$

<p>Why doesn't BYOL collapse? Because the predictor $q_\theta$ only exists on the online side and $\xi$ updates slowly ($\tau \approx 0.996$), creating an asymmetry where matching the moving target empirically stabilizes near non-collapsed solutions (74.3% ImageNet top-1 with ResNet-50).</p>

<p><b>DINO</b> and <b>DINOv2</b> <a href="#ref-4">[4]</a> apply the same student-teacher EMA idea to Vision Transformers using cross-entropy over soft prototype distributions. To stop collapse without negatives, DINO adds two explicit operations to the teacher output before softmax: <b>centering</b> (subtracting a running mean so no single dimension dominates) and <b>sharpening</b> (low temperature so outputs cannot become uniform). Trained on curated LVD-142M images, DINOv2 produces <b>spatial patch tokens</b> whose first PCA components cleanly segment object parts without labels—which is why DINO-WM (Part 5) and UniVLA (Part 6) build directly on frozen DINOv2 patches.</p>

<h3>2.3 Explicit statistical regularization: VICReg</h3>
<p class="role-note"><b>Role in the big picture:</b> Replaces EMA heuristics with explicit math that forbids both complete and dimensional collapse—the direct ancestor of PLDM (Part 5) and LeJEPA's SIGReg (Part 4).</p>

<p><b>VICReg</b> (Variance-Invariance-Covariance Regularization) <a href="#ref-3">[3]</a> passes two views through encoders and expanders to get batch matrices $Z, Z' \in \mathbb{R}^{N \times D}$ and minimizes three completely transparent terms:</p>

$$\mathcal{L}_{\text{VICReg}} = \lambda\,\underbrace{\frac{1}{N}\sum_{i=1}^N \|z_i - z'_i\|_2^2}_{\text{Invariance } s(Z, Z')} \;+\; \mu\,\underbrace{\big[v(Z) + v(Z')\big]}_{\text{Variance } (\text{std} \ge 1)} \;+\; \nu\,\underbrace{\big[c(Z) + c(Z')\big]}_{\text{Covariance } (\text{off-diag} \to 0)}$$

<p>Each term has one surgical job:</p>
<ul>
  <li><b>Invariance $s(Z, Z')$:</b> pulls two views of the same input together.</li>
  <li><b>Variance $v(Z) = \frac{1}{D}\sum_{j=1}^D \max\big(0,\; 1 - \sqrt{\operatorname{Var}(Z_{:,j}) + \epsilon}\big)$:</b> a hinge forcing every coordinate's standard deviation across the batch to stay $\ge 1$. That directly makes <i>complete collapse</i> impossible.</li>
  <li><b>Covariance $c(Z) = \frac{1}{D}\sum_{j \neq k} [\operatorname{Cov}(Z)]_{j,k}^2$:</b> drives off-diagonal correlations to zero so different axes carry different information. That directly kills <i>dimensional collapse</i>.</li>
</ul>

<h3>2.4 Masked pixel reconstruction: MAE</h3>
<p class="role-note"><b>Role in the big picture:</b> Introduces the heavy patch-masking recipe (~75% masked) that avoids hand-crafted augmentations—and serves as the direct pixel-space foil to I-JEPA.</p>

<p><b>MAE</b> <a href="#ref-5">[5]</a> masks 75% of image patches randomly, runs a ViT encoder only on the visible 25% ($\ge 3\times$ faster pretraining), inserts mask tokens, and trains a lightweight decoder to reconstruct raw RGB pixels with MSE. Because pixels must be reconstructed, collapse is impossible—but the encoder must memorize fine surface textures that are irrelevant or unpredictable in video.</p>

<figure class="wide" id="tbl-ssl">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Family</th><th>Key papers</th><th>Anti-collapse mechanism</th><th>Needs aug.?</th><th>Where it reappears later</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key">Contrastive</td><td>CPC, SimCLR</td><td>Batch negatives (InfoNCE)</td><td>Yes (strong)</td><td>Robot RL losses, TD-JEPA negatives</td></tr>
        <tr><td class="row-key cell-hi">EMA asymmetry</td><td>BYOL, DINOv2</td><td>Online predictor + EMA + <code>sg</code></td><td>Yes (crops)</td><td class="cell-hi">I-JEPA, V-JEPA, V-JEPA 2, DINO-WM</td></tr>
        <tr><td class="row-key">Explicit stats</td><td>VICReg</td><td>Variance hinge + covariance penalty</td><td>Yes</td><td>PLDM, C-JEPA, ancestor of SIGReg</td></tr>
        <tr><td class="row-key">Generative</td><td>MAE</td><td>Pixel decoder (no collapse)</td><td>No (masking)</td><td>Dreamer decoders, video WMs</td></tr>
        <tr><td class="row-key cell-hi">Predictive (JEPA)</td><td>I-JEPA, V-JEPA, LeJEPA</td><td>EMA target or SIGReg</td><td class="cell-gr">No (masking)</td><td class="cell-hi">All latent world models (Parts 4–7)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 1. Summary of SSL families feeding modern world models.</b> Notice the clean evolution: dropping hand-made augmentations (via masking) while dropping pixel decoders (via feature targets) leads straight to JEPA.</figcaption>
</figure>
</section>

<!-- ==================== PART 3: CLASSIC WORLD MODELS ==================== -->
<section id="part-3-classic-wm">
<h2 data-toc="part-3-classic-wm">Part 3: Classic latent world models — how does z move?</h2>
<ol class="stage-bar" aria-label="Guide parts">
  <li class="done"><a href="#part-1-map">1. Map</a></li>
  <li class="done"><a href="#part-2-ssl">2. SSL</a></li>
  <li class="current"><a href="#part-3-classic-wm">3. Classic</a></li>
  <li><a href="#part-4-jepa">4. JEPA</a></li>
  <li><a href="#part-5-planning">5. Plan</a></li>
  <li><a href="#part-6-wam">6. WAMs</a></li>
  <li><a href="#part-7-driving">7. Drive</a></li>
  <li><a href="#part-8-synthesis">8. Gaps</a></li>
</ol>

<p><b>Big picture for Part 3:</b> Once an encoder maps $o_t \to z_t$, a world model adds a dynamics function $\hat{z}_{t+1} = g_\phi(z_t, a_t)$ to roll out futures inside imagination. Classic world models (2018–2024) differ along two clean axes: <i>what anchors $z_t$</i> (pixel reconstruction in 3.1–3.2, rewards/values in 3.3, or discrete VQ tokens in 3.4) and <i>how actions are chosen</i> (online CEM/MPPI search vs. actor-critic trained in imagination).</p>

<figure class="wide" id="fig-part3-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 226" role="img" aria-label="Part 3 big picture: Dreamer RSSM unrolled across observed and imagined steps, and the reward-free PushT cliff">
      <!-- Panel (a): RSSM -->
      <rect class="n-pn" x="12" y="12" width="500" height="202" rx="4"/>
      <text class="fl-b" x="262" y="34" text-anchor="middle">(a) Inside PlaNet &amp; Dreamer's RSSM (Sections 3.1–3.2)</text>

      <!-- Deterministic h backbone -->
      <rect class="n-bl" x="30" y="54" width="66" height="32" rx="4"/>
      <text class="fl-b" x="63" y="74" text-anchor="middle"><tspan class="fm">h</tspan><tspan font-size="8.5" dy="2">t−1</tspan></text>
      <line class="edge-bl" x1="96" y1="70" x2="188" y2="70" marker-end="url(#arr-bl)"/>

      <rect class="n-bl" x="188" y="54" width="66" height="32" rx="4"/>
      <text class="fl-b" x="221" y="74" text-anchor="middle"><tspan class="fm">h</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <line class="edge-bl" x1="254" y1="70" x2="372" y2="70" marker-end="url(#arr-bl)"/>

      <rect class="n-bl" x="372" y="54" width="66" height="32" rx="4"/>
      <text class="fl-b" x="405" y="74" text-anchor="middle"><tspan class="fm">h</tspan><tspan font-size="8.5" dy="2">t+1</tspan></text>

      <!-- Posterior s_t -->
      <line class="edge-dash" x1="221" y1="86" x2="221" y2="112" marker-end="url(#arr-g)"/>
      <rect class="n-hi" x="180" y="112" width="82" height="32" rx="4"/>
      <text class="fl-b" x="221" y="132" text-anchor="middle"><tspan class="fm">s</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> (post.)</tspan></text>

      <path class="edge" d="M262,128 H316 V78 H372" marker-end="url(#arr)"/>
      <text class="fs" x="316" y="143" text-anchor="middle">+ action <tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">t</tspan></text>

      <!-- Observation o_t -->
      <rect class="n-gr" x="180" y="168" width="82" height="28" rx="4"/>
      <text class="fs" x="221" y="186" text-anchor="middle">Frame <tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <line class="edge-gr" x1="221" y1="168" x2="221" y2="144" marker-end="url(#arr-gr)"/>

      <!-- Imagined prior s_hat_{t+1} -->
      <line class="edge-hi" stroke-dasharray="4 3" x1="405" y1="86" x2="405" y2="112" marker-end="url(#arr-hi)"/>
      <rect class="n-hi" x="364" y="112" width="82" height="32" rx="4" stroke-dasharray="4 3"/>
      <text class="fl-b" x="405" y="132" text-anchor="middle"><tspan class="fm">ŝ</tspan><tspan font-size="8.5" dy="2">t+1</tspan><tspan dy="-2"> (prior)</tspan></text>
      <text class="fs" x="405" y="164" text-anchor="middle" fill="#C46A00">Dream step:</text>
      <text class="fs" x="405" y="180" text-anchor="middle" fill="#C46A00">no frame <tspan class="fm">o</tspan><tspan font-size="8" dy="2">t+1</tspan></text>

      <!-- Panel (b): Reward-free cliff -->
      <rect class="n-pn" x="528" y="12" width="380" height="202" rx="4"/>
      <text class="fl-b" x="718" y="34" text-anchor="middle">(b) Reward-free PushT (DINO-WM Table 1)</text>

      <line class="edge" x1="614" y1="52" x2="614" y2="188"/>
      <text class="fs" x="614" y="203" text-anchor="middle">0.0</text>
      <text class="fs" x="734" y="203" text-anchor="middle">0.5</text>
      <text class="fs" x="854" y="203" text-anchor="middle">1.0</text>

      <text class="fl" x="606" y="75" text-anchor="end">TD-MPC2</text>
      <rect class="n-rd" x="614" y="61" width="4" height="18" rx="1"/>
      <text class="fl-b" x="626" y="75" fill="#B04A45">0.00 (no reward anchor)</text>

      <text class="fl" x="606" y="109" text-anchor="end">DreamerV3</text>
      <rect class="n-bl" x="614" y="95" width="72" height="18" rx="2"/>
      <text class="fs" x="694" y="109">0.30 (pixel blur)</text>

      <text class="fl" x="606" y="143" text-anchor="end">IRIS</text>
      <rect class="n-bl" x="614" y="129" width="77" height="18" rx="2"/>
      <text class="fs" x="699" y="143">0.32 (VQ tokens)</text>

      <text class="fl-b" x="606" y="177" text-anchor="end">DINO-WM</text>
      <rect class="n-hi" x="614" y="163" width="216" height="18" rx="2"/>
      <text class="fl-b" x="838" y="177" fill="#C46A00">0.90</text>
    </svg>
  </div>
  <figcaption><b>Figure 3. Part 3 big picture: how classic latent world models imagine—and where they break without rewards.</b> (a) The RSSM pairs deterministic memory $h_t$ with a stochastic state $s_t$. (b) Strip away task rewards on PushT (DINO-WM Table 1), and reward-anchored TD-MPC2 collapses to 0.00 while pixel-decoding DreamerV3 stalls at 0.30.</figcaption>
</figure>

<h3>3.1 World Models (V+M+C) and PlaNet's RSSM</h3>
<p class="role-note"><b>Role in the big picture:</b> Establishes the encode → predict → control pipeline and solves the memory-versus-uncertainty trade-off inside the dynamics model.</p>

<p><b>World Models</b> (Ha &amp; Schmidhuber, 2018) <a href="#ref-6">[6]</a> separated Vision (a VAE compressing frames to $z_t$), Memory (an MDN-RNN predicting a Gaussian mixture over $z_{t+1}$), and Controller (a tiny linear layer evolved inside dreams). <b>PlaNet</b> <a href="#ref-7">[7]</a> fused Vision and Memory into the <b>Recurrent State-Space Model (RSSM)</b>:</p>

$$h_t = f(h_{t-1}, s_{t-1}, a_{t-1}), \qquad s_t \sim p_\phi(s_t \mid h_t) \;\;[\text{prior}], \qquad s_t \sim q_\theta(s_t \mid h_t, o_t) \;\;[\text{posterior}]$$

<p>Think of $h_t$ as a deterministic notebook remembering past facts across dozens of steps, and $s_t$ as a stochastic coin flip capturing uncertain outcomes (like whether a bumped block tips left or right). Training maximizes the ELBO: reconstruct pixels $\hat{o}_t$ and reward $\hat{r}_t$ from $(h_t, s_t)$, while minimizing $\operatorname{KL}\big(q_\theta(s_t \mid h_t, o_t)\,\|\,p_\phi(s_t \mid h_t)\big)$ so the blind imagination prior agrees with reality. PlaNet then plans online with CEM ($H=12$, $J=1000$ samples, $K=100$ elites).</p>

<h3>3.2 Dreamer and DreamerV3: actor-critic in imagination</h3>
<p class="role-note"><b>Role in the big picture:</b> Replaces slow test-time search with a fast neural policy trained entirely on imagined latent rollouts—and shows how to make one hyperparameter set survive 150+ tasks.</p>

<p><b>Dreamer</b> <a href="#ref-8">[8]</a> keeps PlaNet's RSSM but trains a neural actor and critic on imagined trajectories starting from real encoded states, backpropagating analytic value gradients through the dynamics. <b>DreamerV3</b> <a href="#ref-9">[9]</a> (Nature 2025, first agent to collect diamonds in Minecraft from scratch) stabilized the entire stack via one balanced loss and four clean tricks:</p>

$$\mathcal{L}_{\text{WM}} = \underbrace{\mathcal{L}_{\text{pred}}}_{\text{pixels + reward}} \;+\; \underbrace{\max\big(1,\; \operatorname{KL}[\operatorname{sg}(q)\,\|\,p]\big)}_{\beta_{\text{dyn}} = 1} \;+\; 0.1\,\underbrace{\max\big(1,\; \operatorname{KL}[q\,\|\,\operatorname{sg}(p)]\big)}_{\beta_{\text{rep}} = 0.1}$$

<ul>
  <li><b>Free bits ($\max(1, \cdot)$):</b> clips KL below $1\text{ nat}$ ($\approx 1.44\text{ bits}$), so once the latent is predictable enough the encoder stops throwing away useful detail.</li>
  <li><b>Discrete categorical $s_t$ with 1% uniform mix:</b> mixing 99% predicted probabilities with 1% uniform noise prevents any logit from hitting zero and eliminates KL spikes.</li>
  <li><b><code>symlog</code> / <code>symexp</code>:</b> squashing inputs and rewards via $\operatorname{symlog}(x) = \operatorname{sign}(x)\ln(|x|+1)$ makes sparse rewards ($+1$) and huge scores ($+10^4$) behave identically.</li>
  <li><b>Categorical critic &amp; percentile return normalization:</b> predicts probabilities over exponentially spaced bins so gradient scale stays constant across every domain.</li>
</ul>

<h3>3.3 Decoder-free value equivalence: MuZero and TD-MPC2</h3>
<p class="role-note"><b>Role in the big picture:</b> Proves you can delete the pixel decoder completely when rewards are available—and exposes why removing rewards breaks this approach.</p>

<p><b>MuZero</b> <a href="#ref-10">[10]</a> never reconstructs observations; it trains $(h, g, f)$ solely so latent MCTS rollouts predict accurate policies, values, and rewards. <b>TD-MPC2</b> <a href="#ref-11">[11]</a> brings decoder-free world models to continuous control across 104 tasks (a single 317M agent solving 80 tasks) by combining four pieces: projecting groups of $z_t$ onto simplices with <code>SimNorm</code>, a deterministic dynamics MLP trained with stop-gradient latent consistency:</p>

$$\mathcal{L}_{\text{cons}} = \big\|\, d(z_t, a_t) - \operatorname{sg}\big(h(s_{t+1})\big) \,\big\|_2^2$$

<p>plus reward prediction and temporal-difference learning over a 5-Q ensemble, planned online with MPPI. Look back at Figure 3(b): the moment task rewards are removed, TD-MPC2 drops to <b>0.00</b> across Maze, Wall, Reach, and PushT because consistency alone cannot stop collapse without a reward anchor.</p>

<h3>3.4 Generative token world models: IRIS</h3>
<p class="role-note"><b>Role in the big picture:</b> Shows the discrete-token alternative—turning frames into VQ-VAE tokens and rolling them out with an autoregressive Transformer (the template later scaled by Genie).</p>

<p><b>IRIS</b> <a href="#ref-12">[12]</a> tokenizes each frame into $K$ discrete codes via a VQ autoencoder, trains a GPT-style Transformer to predict next-frame tokens, rewards, and done flags, and trains a policy on decoded imagined frames (1.046 mean human-normalized score on Atari 100k from ~2 hours of gameplay). Like pixel diffusion models, it stays tied to visual reconstruction.</p>

<figure class="wide" id="tbl-classic">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Model</th><th>Latent $z_t$</th><th>What anchors $z_t$</th><th>Decoder?</th><th>Control</th><th>Needs reward?</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key">World Models (2018)</td><td>VAE + RNN $h$</td><td>Pixel reconstruction</td><td>Yes</td><td>Linear (CMA-ES)</td><td>Yes</td></tr>
        <tr><td class="row-key">PlaNet (2019)</td><td>RSSM $(h, s)$</td><td>ELBO (pixels + KL)</td><td>Yes</td><td>CEM search</td><td>Yes</td></tr>
        <tr><td class="row-key">DreamerV3 (2025)</td><td>Discrete RSSM</td><td>Pixels + balanced KL</td><td>Yes</td><td>Imagined RL</td><td>Yes</td></tr>
        <tr><td class="row-key">MuZero (2020)</td><td>Abstract vector</td><td>Reward + value + policy</td><td>No</td><td>MCTS</td><td>Yes</td></tr>
        <tr><td class="row-key">TD-MPC2 (2024)</td><td>SimNorm vector</td><td>Consistency + reward + TD</td><td>No</td><td>MPPI + prior</td><td>Yes</td></tr>
        <tr><td class="row-key">IRIS (2023)</td><td>VQ discrete tokens</td><td>VQ autoencoder</td><td>Yes</td><td>Policy on frames</td><td>Yes</td></tr>
        <tr><td class="row-key cell-hi">JEPA WMs (Part 4–5)</td><td class="cell-hi">SSL / JEPA features</td><td class="cell-hi">Frozen SSL or SIGReg</td><td class="cell-hi">No</td><td>CEM / gradient</td><td class="cell-gr">No</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 2. Evolution across world-model design axes.</b> Read the last two columns together: JEPA world models are the first family to drop both the pixel decoder and reward supervision simultaneously.</figcaption>
</figure>
</section>

<!-- ==================== PART 4: JEPA LINE ==================== -->
<section id="part-4-jepa">
<h2 data-toc="part-4-jepa">Part 4: The JEPA lineage (I-JEPA → V-JEPA 2 → LeJEPA → LeWM)</h2>
<ol class="stage-bar" aria-label="Guide parts">
  <li class="done"><a href="#part-1-map">1. Map</a></li>
  <li class="done"><a href="#part-2-ssl">2. SSL</a></li>
  <li class="done"><a href="#part-3-classic-wm">3. Classic</a></li>
  <li class="current"><a href="#part-4-jepa">4. JEPA</a></li>
  <li><a href="#part-5-planning">5. Plan</a></li>
  <li><a href="#part-6-wam">6. WAMs</a></li>
  <li><a href="#part-7-driving">7. Drive</a></li>
  <li><a href="#part-8-synthesis">8. Gaps</a></li>
</ol>

<p><b>Big picture for Part 4:</b> A <b>Joint-Embedding Predictive Architecture (JEPA)</b> predicts the representation of a missing target $y$ from a visible context $x$ plus a conditioning variable $c$:</p>

$$\mathcal{L}_{\text{JEPA}} = \big\|\, g_\phi\big(f_\theta(x),\, c\big) - \operatorname{sg}\big(f_{\bar{\theta}}(y)\big) \,\big\|_p$$

<p>Everything in Part 4 is this exact equation evolving along two knobs: <b>what $c$ means</b> (spatial image mask in 4.1 → spatio-temporal video mask in 4.2 → robot action &amp; pose in 4.3) and <b>how collapse is stopped</b> (EMA target + stop-grad in 4.1–4.3 → explicit Gaussian regularization <b>SIGReg</b> in 4.4–4.5).</p>

<figure class="wide" id="fig-part4-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 250" role="img" aria-label="Part 4 big picture: unified JEPA Stage 1 mask prediction versus Stage 2 action-conditioned world model">
      <!-- Panel (a): Stage 1 Mask-conditioned JEPA -->
      <rect class="n-pn" x="12" y="12" width="440" height="226" rx="4"/>
      <text class="fl-b" x="232" y="34" text-anchor="middle">(a) 4.1–4.2: Mask-conditioned JEPA (I-JEPA · V-JEPA)</text>

      <rect class="n-gr" x="26" y="54" width="84" height="44" rx="4"/>
      <text class="fl" x="68" y="73" text-anchor="middle">Context <tspan class="fm">x</tspan></text>
      <text class="fs" x="68" y="89" text-anchor="middle">visible blocks</text>
      <line class="edge" x1="110" y1="76" x2="132" y2="76" marker-end="url(#arr)"/>

      <rect class="n-bl" x="132" y="54" width="82" height="44" rx="4"/>
      <text class="fl-b" x="173" y="73" text-anchor="middle">Online <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan></text>
      <text class="fs" x="173" y="89" text-anchor="middle">ViT</text>
      <line class="edge" x1="214" y1="76" x2="238" y2="76" marker-end="url(#arr)"/>

      <rect class="n-wh" x="242" y="108" width="90" height="24" rx="3"/>
      <text class="fs" x="287" y="124" text-anchor="middle"><tspan class="fm">c</tspan> = mask pos.</text>
      <line class="edge" x1="287" y1="108" x2="287" y2="98" marker-end="url(#arr)"/>

      <rect class="n-hi" x="238" y="54" width="98" height="44" rx="4"/>
      <text class="fl-b" x="287" y="73" text-anchor="middle">Predictor <tspan class="fm">g</tspan><tspan font-size="8.5" dy="2">φ</tspan></text>
      <text class="fs" x="287" y="89" text-anchor="middle">→ <tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">y</tspan></text>
      <line class="edge" x1="336" y1="76" x2="366" y2="112" marker-end="url(#arr)"/>

      <rect class="n-gr" x="26" y="164" width="84" height="44" rx="4"/>
      <text class="fl" x="68" y="183" text-anchor="middle">Full clip <tspan class="fm">y</tspan></text>
      <text class="fs" x="68" y="199" text-anchor="middle">unmasked</text>
      <line class="edge" x1="110" y1="186" x2="132" y2="186" marker-end="url(#arr)"/>

      <rect class="n-op" x="132" y="164" width="82" height="44" rx="4"/>
      <text class="fl-b" x="173" y="183" text-anchor="middle">EMA <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ̄</tspan></text>
      <text class="fs" x="173" y="199" text-anchor="middle">stop-grad</text>
      <line class="edge-dash" x1="173" y1="98" x2="173" y2="164" marker-end="url(#arr-g)"/>
      <text class="fs" x="154" y="136" text-anchor="end">EMA</text>
      <line class="edge" x1="214" y1="186" x2="366" y2="144" marker-end="url(#arr)"/>

      <rect class="n-rd" x="366" y="108" width="72" height="40" rx="4"/>
      <text class="fl-b" x="402" y="126" text-anchor="middle">Loss</text>
      <text class="fs" x="402" y="142" text-anchor="middle">masked</text>

      <!-- Panel (b): Stage 2 Action-conditioned V-JEPA 2-AC -->
      <rect class="n-pn" x="468" y="12" width="440" height="226" rx="4"/>
      <text class="fl-b" x="688" y="34" text-anchor="middle">(b) 4.3: Action-conditioned JEPA (V-JEPA 2-AC)</text>

      <rect class="n-bl" x="484" y="64" width="96" height="50" rx="4"/>
      <text class="fl-b" x="532" y="85" text-anchor="middle">Frozen <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan></text>
      <text class="fs" x="532" y="103" text-anchor="middle">ViT-g → <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">k</tspan></text>
      <line class="edge" x1="580" y1="89" x2="606" y2="89" marker-end="url(#arr)"/>

      <rect class="n-gr" x="614" y="156" width="120" height="32" rx="4"/>
      <text class="fs" x="674" y="176" text-anchor="middle"><tspan class="fm">c</tspan> = action <tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">k</tspan><tspan dy="-2">, pose </tspan><tspan class="fm">s</tspan><tspan font-size="8.5" dy="2">k</tspan></text>
      <line class="edge-gr" x1="674" y1="156" x2="674" y2="114" marker-end="url(#arr-gr)"/>

      <rect class="n-hi" x="606" y="64" width="136" height="50" rx="4"/>
      <text class="fl-b" x="674" y="85" text-anchor="middle">Predictor <tspan class="fm">P</tspan><tspan font-size="8.5" dy="2">φ</tspan></text>
      <text class="fs" x="674" y="103" text-anchor="middle">300M block-causal</text>
      <line class="edge" x1="742" y1="89" x2="770" y2="89" marker-end="url(#arr)"/>

      <rect class="n-wh" x="770" y="64" width="122" height="50" rx="4"/>
      <text class="fl-b" x="831" y="85" text-anchor="middle">Next <tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">k+1</tspan></text>
      <text class="fs" x="831" y="103" text-anchor="middle">patch tokens</text>

      <path class="edge-hi" stroke-dasharray="4 3" d="M831,114 V136 H716 V114" marker-end="url(#arr-hi)"/>
      <text class="fs" x="831" y="154" text-anchor="middle" fill="#C46A00">feed own <tspan class="fm">ẑ</tspan></text>
      <text class="fs" x="831" y="170" text-anchor="middle" fill="#C46A00">(rollout loss)</text>

      <rect class="n-wh" x="484" y="198" width="408" height="28" rx="3"/>
      <text class="fs" x="688" y="216" text-anchor="middle">Trained on &lt;62 h DROID: teacher-forcing (T=15) + rollout (T=2)</text>
    </svg>
  </div>
  <figcaption><b>Figure 4. Part 4 big picture: one JEPA architecture bridges vision pretraining and robot dynamics.</b> When $c$ is a mask position, JEPA learns visual representations (a). When $c$ is a robot action and pose, JEPA becomes a latent world model (b).</figcaption>
</figure>

<h3>4.1 I-JEPA: semantic block prediction on images</h3>
<p class="role-note"><b>Role in the big picture:</b> Proves that predicting masked blocks in EMA feature space matches augmentation-based SSL without hand-crafted image augmentations.</p>

<p><b>I-JEPA</b> (CVPR 2023) <a href="#ref-13">[13]</a> samples one large visible context block (scale $0.85\text{--}1.0$, minus target holes) and $M=4$ target blocks (scale $0.15\text{--}0.20$) large enough to cover whole object parts rather than tiny textures. A narrow ViT predictor takes context tokens plus positional mask tokens for each target block $B_i$ and minimizes average patch-level $L_2$ distance to the EMA encoder:</p>

$$\mathcal{L}_{\text{I-JEPA}} = \frac{1}{M}\sum_{i=1}^M \sum_{j \in B_i} \big\|\,\hat{s}_{y_j} - \operatorname{sg}(s_{y_j})\,\big\|_2^2$$

<p><i>Verified evidence:</i> a ViT-H/14 trained on ImageNet in under 72 hours (16 A100s, 300 epochs) reaches <b>79.3%</b> linear top-1 (and <b>81.1%</b> at 448 px), beating MAE's <b>77.2%</b> trained for 1,600 epochs.</p>

<h3>4.2 V-JEPA: predicting spatio-temporal video tubes</h3>
<p class="role-note"><b>Role in the big picture:</b> Extends JEPA from static photos to motion in video—and runs the decisive controlled ablation proving feature targets beat pixel targets.</p>

<p><b>V-JEPA</b> (TMLR 2024) <a href="#ref-14">[14]</a> generalizes masking to $T \times H \times W$ video clips, masking ~90% of tokens using unions of short- and long-range spatio-temporal blocks and minimizing $L_1$ loss to an EMA target across 2M videos (VideoMix2M). Two ablations on the exact same ViT-L/16 settle the core design questions:</p>
<ul>
  <li><b>Feature targets vs. pixel targets:</b> predicting features beats predicting pixels on all four evaluations—most sharply on frozen Kinetics-400 (<b>73.7%</b> vs. <b>68.6%</b>, +5.1 points), which is the frozen-encoder regime downstream world models need.</li>
  <li><b>Masking geometry matters more than the loss:</b> multi-block tubes score <b>72.9%</b> on K400 versus <b>51.5%</b> for random tubes (+21.4 points), because random tubes leave nearby pixels visible and turn prediction into trivial interpolation.</li>
</ul>

<h3>4.3 V-JEPA 2 and V-JEPA 2-AC: scaling to a robot world model</h3>
<p class="role-note"><b>Role in the big picture:</b> Turns a 1-billion-parameter internet-video JEPA into a zero-shot robot world model using under 62 hours of robot data.</p>

<p><b>V-JEPA 2</b> (2025) <a href="#ref-15">[15]</a> runs in two clean stages:</p>
<ol>
  <li><b>Stage 1 (action-free video SSL):</b> Scales V-JEPA to over 1M hours of video (VideoMix22M) and a 1B-parameter ViT-g encoder, gaining steady improvements from data (+1.0), model size (+1.5), and training length (+0.8).</li>
  <li><b>Stage 2 (V-JEPA 2-AC):</b> Freezes the ViT-g encoder, interleaves frame patch maps $z_k$ with robot action and pose tokens $(a_k, s_k)$, and trains a 300M block-causal predictor $P_\phi$ on &lt;62 hours of DROID video using <b>two complementary losses</b>:</li>
</ol>

$$\mathcal{L}_{\text{AC}} = \underbrace{\frac{1}{T}\sum_{k=1}^{T} \big\|\, P_\phi(z_{1:k}, a_{1:k}, s_{1:k}) - z_{k+1} \,\big\|_1}_{\text{Teacher forcing } (T = 15)} \;+\; \underbrace{\big\|\, \hat{z}_{T_{\text{roll}}+1}^{\text{ar}} - z_{T_{\text{roll}}+1} \,\big\|_1}_{\text{Autoregressive rollout } (T_{\text{roll}} = 2)}$$

<p>Read the two terms plainly: <b>teacher forcing</b> feeds real past latents at every step so the predictor learns crisp single-step physics, while <b>rollout loss</b> feeds the predictor's <i>own</i> predicted $\hat{z}$ back in so it learns to recover from its own errors during multi-step planning. Deployed zero-shot on real Franka arms in two unseen labs, V-JEPA 2-AC achieves <b>80%</b> cup pick-and-place versus <b>15%</b> for Octo, and plans in <b>16 s/action</b> (800 samples) versus <b>4 min/action</b> (80 samples, <b>0%</b> cup pick-and-place) for Cosmos.</p>

<p><i>Honest limitations stated by the authors (Sec. 4.3):</i> (1) monocular camera sensitivity—they manually picked camera angles where the robot base stayed visible; (2) long-horizon error buildup; (3) image-only goals (no language yet); and (4) 16 s per action latency.</p>

<h3>4.4 LeJEPA and SIGReg: replacing heuristics with Gaussian theory</h3>
<p class="role-note"><b>Role in the big picture:</b> Deletes EMA teachers, stop-gradients, and multi-term tuning schedules by proving one distribution—the isotropic Gaussian—stops collapse and minimizes downstream risk.</p>

<p>Why is training a JEPA encoder and dynamics model <i>jointly from pixels</i> so tricky? Because EMA momentum schedules and stop-gradient asymmetry are fragile outside carefully tuned ViTs. <b>LeJEPA</b> (Balestriero &amp; LeCun, 2025) <a href="#ref-16">[16]</a> proves theoretically that an <b>isotropic Gaussian</b> latent distribution $\mathcal{N}(0, I)$ minimizes worst-case downstream prediction risk and makes complete and dimensional collapse impossible by construction.</p>

<p>Testing high-dimensional Gaussianity directly is expensive, so LeJEPA introduces <b>SIGReg</b> (<i>Sketched Isotropic Gaussian Regularization</i>): sample random unit vectors $u_m \in \mathbb{S}^{D-1}$, project the batch embeddings onto each 1D line ($u_m^\top z$), and apply a 1D Epps–Pulley characteristic-function Gaussianity test along every ray:</p>

$$\mathcal{L}_{\text{LeJEPA}} = \mathcal{L}_{\text{pred}} + \lambda \cdot \operatorname{SIGReg}\big(f_\theta(x)\big)$$

<p>Linear time and memory in batch size, one trade-off weight $\lambda$, no EMA teacher, no stop-gradient, ~50 lines of code—and 79% frozen ImageNet linear probe with ViT-H/14.</p>

<h3>4.5 LeWorldModel (LeWM): end-to-end pixel JEPA in under 1 second</h3>
<p class="role-note"><b>Role in the big picture:</b> Applies SIGReg directly to pixel-based robot world models, slashing token count ~200× and CEM planning latency ~48× versus DINO-WM.</p>

<p><b>LeWorldModel (LeWM)</b> (Maes et al., 2026) <a href="#ref-17">[17]</a> trains a 15M-parameter encoder from raw pixels straight into a single <b>192-dimensional latent vector</b> alongside a dynamics predictor on one GPU in a few hours using just two terms: $\operatorname{MSE}(\hat{z}_{t+1}, z_{t+1}) + \lambda \cdot \operatorname{SIGReg}(Z)$. Cutting six loss hyperparameters (in PLDM) down to one and shrinking each frame from a DINOv2 patch grid to one vector drops full CEM planning time from <b>47 s</b> (DINO-WM) to <b>0.98 s</b> (~48× faster), lifting fixed-FLOPs PushT success from <b>13%</b> to <b>90%</b>. Because it is so cheap and clean, many 2026 planning papers (<code>RC-aux</code>, <code>TD-JEPA</code>, <code>VLWM</code>, <code>MemWM</code>) adopt LeWM directly as their backbone.</p>

<figure class="wide" id="fig-sigreg-lewm">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 900 228" role="img" aria-label="SIGReg 1D projection Gaussianity test and LeWorldModel two-loss architecture">
      <!-- Panel (a): SIGReg -->
      <rect class="n-pn" x="12" y="12" width="416" height="204" rx="4"/>
      <text class="fl-b" x="220" y="34" text-anchor="middle">(a) 4.4 LeJEPA: SIGReg random 1D projections</text>

      <rect class="n-wh" x="28" y="48" width="182" height="152" rx="3"/>
      <ellipse cx="96" cy="122" rx="44" ry="26" transform="rotate(-24 96 122)" fill="#FCE5C9" stroke="#C46A00" stroke-width="1.2"/>
      <line class="edge-bl" x1="130" y1="106" x2="184" y2="78" marker-end="url(#arr-bl)"/>
      <line class="edge-bl" x1="136" y1="122" x2="188" y2="122" marker-end="url(#arr-bl)"/>
      <line class="edge-bl" x1="126" y1="136" x2="176" y2="168" marker-end="url(#arr-bl)"/>
      <text class="fs" x="94" y="126" text-anchor="middle">batch <tspan class="fm">Z</tspan></text>
      <text class="fs" x="190" y="76" fill="#5B7FB0"><tspan class="fm">u</tspan><tspan font-size="8.5" dy="2">1</tspan></text>
      <text class="fs" x="192" y="126" fill="#5B7FB0"><tspan class="fm">u</tspan><tspan font-size="8.5" dy="2">2</tspan></text>
      <text class="fs" x="184" y="172" fill="#5B7FB0"><tspan class="fm">u</tspan><tspan font-size="8.5" dy="2">3</tspan></text>

      <line class="edge" x1="210" y1="124" x2="236" y2="124" marker-end="url(#arr)"/>

      <rect class="n-wh" x="236" y="48" width="176" height="152" rx="3"/>
      <line class="edge" x1="250" y1="158" x2="398" y2="158"/>
      <path d="M258,158 Q324,58 390,158" fill="none" stroke="#5B7FB0" stroke-width="1.8" stroke-dasharray="4 3"/>
      <path d="M254,158 C280,154 294,84 314,98 C334,112 356,148 394,158" fill="#FCE5C9" fill-opacity="0.7" stroke="#C46A00" stroke-width="1.5"/>
      <text class="fs" x="324" y="68" text-anchor="middle" fill="#5B7FB0">Target <tspan class="fm">𝒩(0, 1)</tspan></text>
      <text class="fs" x="324" y="180" text-anchor="middle">Epps–Pulley test</text>
      <text class="fs" x="324" y="194" text-anchor="middle" fill="#C46A00">pushes <tspan class="fm">Z</tspan> isotropic</text>

      <!-- Panel (b): LeWorldModel -->
      <rect class="n-pn" x="444" y="12" width="444" height="204" rx="4"/>
      <text class="fl-b" x="666" y="34" text-anchor="middle">(b) 4.5 LeWorldModel: two losses, no EMA (15M params)</text>

      <rect class="n-gr" x="460" y="54" width="60" height="36" rx="4"/>
      <text class="fl" x="490" y="76" text-anchor="middle"><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <line class="edge" x1="520" y1="72" x2="544" y2="72" marker-end="url(#arr)"/>

      <rect class="n-bl" x="544" y="54" width="70" height="36" rx="4"/>
      <text class="fl-b" x="579" y="76" text-anchor="middle"><tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan></text>
      <line class="edge" x1="614" y1="72" x2="640" y2="72" marker-end="url(#arr)"/>

      <rect class="n-hi" x="640" y="54" width="110" height="36" rx="4"/>
      <text class="fl-b" x="695" y="76" text-anchor="middle"><tspan class="fm">g</tspan><tspan font-size="8.5" dy="2">φ</tspan><tspan dy="-2" class="fm">(z</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2" class="fm">, a</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2" class="fm">)</tspan></text>
      <line class="edge" x1="750" y1="72" x2="782" y2="96" marker-end="url(#arr)"/>

      <rect class="n-gr" x="460" y="122" width="60" height="36" rx="4"/>
      <text class="fl" x="490" y="144" text-anchor="middle"><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t+1</tspan></text>
      <line class="edge" x1="520" y1="140" x2="544" y2="140" marker-end="url(#arr)"/>

      <rect class="n-bl" x="544" y="122" width="70" height="36" rx="4"/>
      <text class="fl-b" x="579" y="144" text-anchor="middle">same <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan></text>
      <line class="edge" x1="614" y1="140" x2="782" y2="118" marker-end="url(#arr)"/>

      <rect class="n-rd" x="782" y="84" width="90" height="44" rx="4"/>
      <text class="fl-b" x="827" y="103" text-anchor="middle">MSE</text>
      <text class="fs" x="827" y="119" text-anchor="middle"><tspan class="fm">‖ẑ − z‖²</tspan></text>

      <line class="edge-gr" x1="579" y1="158" x2="579" y2="174" marker-end="url(#arr-gr)"/>
      <rect class="n-gr" x="536" y="174" width="236" height="28" rx="4"/>
      <text class="fl-b" x="654" y="192" text-anchor="middle">+ λ · SIGReg(192-d <tspan class="fm">z</tspan>) → 0.98 s/plan</text>
    </svg>
  </div>
  <figcaption><b>Figure 5. How SIGReg unlocks fast, end-to-end JEPA world models.</b> (a) Matching $\mathcal{N}(0,1)$ along random 1D directions eliminates collapse heuristics. (b) LeWM compresses each frame into one 192-d vector trained jointly with dynamics on a single GPU.</figcaption>
</figure>
</section>

<!-- ==================== PART 5: LATENT PLANNING ==================== -->
<section id="part-5-planning">
<h2 data-toc="part-5-planning">Part 5: Planning in latent space (and making latents plannable)</h2>
<ol class="stage-bar" aria-label="Guide parts">
  <li class="done"><a href="#part-1-map">1. Map</a></li>
  <li class="done"><a href="#part-2-ssl">2. SSL</a></li>
  <li class="done"><a href="#part-3-classic-wm">3. Classic</a></li>
  <li class="done"><a href="#part-4-jepa">4. JEPA</a></li>
  <li class="current"><a href="#part-5-planning">5. Plan</a></li>
  <li><a href="#part-6-wam">6. WAMs</a></li>
  <li><a href="#part-7-driving">7. Drive</a></li>
  <li><a href="#part-8-synthesis">8. Gaps</a></li>
</ol>

<p><b>Big picture for Part 5:</b> A trained JEPA world model is only a forward simulator; it does not output actions on its own. Part 5 turns latent predictions into robot control via <b>test-time optimization</b> (5.1), compares the three main planning architectures (DINO-WM, PLDM, NWM in 5.2), solves the critical geometric trap where accurate predictors still fail to plan (Temporal Straightening, RC-aux, HWM in 5.3), and summarizes 2026 fixes for shift and uncertainty (5.4).</p>

<figure class="wide" id="fig-part5-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 900 236" role="img" aria-label="Part 5 big picture: CEM latent rollout search and curved versus straightened latent trajectories">
      <!-- Panel (a): CEM Search -->
      <rect class="n-pn" x="12" y="12" width="424" height="212" rx="4"/>
      <text class="fl-b" x="224" y="34" text-anchor="middle">(a) 5.1 Online CEM search in latent space</text>
      <rect class="n-wh" x="28" y="48" width="392" height="160" rx="3"/>

      <path d="M72,158 Q148,188 238,186" fill="none" stroke="#C5C2BA" stroke-width="1.3"/>
      <path d="M72,158 Q134,94 218,74" fill="none" stroke="#C5C2BA" stroke-width="1.3"/>
      <path d="M72,158 Q174,174 282,162" fill="none" stroke="#C5C2BA" stroke-width="1.3"/>
      <path d="M72,158 Q154,114 252,88" fill="none" stroke="#C5C2BA" stroke-width="1.3"/>

      <path class="edge-hi" d="M72,158 Q186,128 338,104" marker-end="url(#arr-hi)"/>
      <path stroke="#C46A00" stroke-width="1.1" stroke-dasharray="3 2" fill="none" d="M72,158 Q190,140 342,112"/>
      <text class="fs" x="196" y="114" fill="#C46A00">top-K elites</text>

      <circle cx="72" cy="158" r="6" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.5"/>
      <text class="fl-b" x="72" y="182" text-anchor="middle"><tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">0</tspan></text>

      <circle cx="358" cy="100" r="7" fill="#E2EEE1" stroke="#6FA36A" stroke-width="1.6"/>
      <text class="fl-b" x="358" y="84" text-anchor="middle" fill="#3B6E36"><tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">goal</tspan></text>

      <text class="fs" x="224" y="198" text-anchor="middle">Minimize <tspan class="fm">‖ẑ</tspan><tspan font-size="8.5" dy="2">H</tspan><tspan dy="-2" class="fm"> − z</tspan><tspan font-size="8.5" dy="2">goal</tspan><tspan dy="-2" class="fm">‖</tspan>, execute <tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">0</tspan>, re-plan</text>

      <!-- Panel (b): Plannability geometry -->
      <rect class="n-pn" x="456" y="12" width="432" height="212" rx="4"/>
      <text class="fl-b" x="672" y="34" text-anchor="middle">(b) 5.3 Predictive ≠ plannable (Temporal Straightening)</text>

      <rect class="n-wh" x="472" y="48" width="192" height="160" rx="3"/>
      <text class="fs" x="568" y="66" text-anchor="middle" fill="#B04A45">Curved latent (raw SSL)</text>
      <path d="M500,164 C488,92 566,86 566,136 C566,174 622,168 634,98" fill="none" stroke="#5B7FB0" stroke-width="2"/>
      <line class="edge-rd" stroke-dasharray="4 3" x1="504" y1="162" x2="626" y2="104" marker-end="url(#arr-rd)"/>
      <circle cx="500" cy="164" r="4.5" fill="#C9DAF0" stroke="#5B7FB0"/>
      <circle cx="634" cy="98" r="4.5" fill="#E2EEE1" stroke="#6FA36A"/>
      <text class="fs" x="568" y="194" text-anchor="middle" fill="#B04A45">Shortcut hits invalid states</text>

      <rect class="n-wh" x="680" y="48" width="192" height="160" rx="3"/>
      <text class="fs" x="776" y="66" text-anchor="middle" fill="#3B6E36">Straightened latent</text>
      <line class="edge-gr" x1="708" y1="160" x2="836" y2="102" marker-end="url(#arr-gr)"/>
      <circle cx="708" cy="160" r="4.5" fill="#C9DAF0" stroke="#5B7FB0"/>
      <circle cx="752" cy="140" r="3" fill="#6FA36A"/>
      <circle cx="796" cy="120" r="3" fill="#6FA36A"/>
      <circle cx="842" cy="98" r="4.5" fill="#E2EEE1" stroke="#6FA36A"/>
      <text class="fs" x="776" y="194" text-anchor="middle" fill="#3B6E36">Distance tracks true steps</text>
    </svg>
  </div>
  <figcaption><b>Figure 6. Part 5 big picture: searching inside latent space works only if latent geometry matches physical reachability.</b> (a) CEM iteratively narrows a Gaussian over action sequences toward $z_{\text{goal}}$. (b) Straightening curved latent paths removes bad local minima.</figcaption>
</figure>

<h3>5.1 Receding-horizon MPC with CEM and MPPI</h3>
<p class="role-note"><b>Role in the big picture:</b> The zero-shot decision loop that turns any forward predictor $g_\phi(z_t, a_t)$ into an actionable controller without rewards or policies.</p>

<p>Given current frame $o_0$ and goal image $o_g$, encode $z_0 = f(o_0)$ and $z_g = f(o_g)$. To choose action sequence $a_{0:H-1}$, <b>CEM</b> repeats $I$ iterations: sample $J$ sequences $a^{(j)}_{0:H-1} \sim \mathcal{N}(\mu, \operatorname{diag}(\sigma^2))$, roll each through $g_\phi$ to get $\hat{z}_H^{(j)}$, compute energy $E^{(j)} = \|\hat{z}_H^{(j)} - z_g\|_p$, select the lowest-$E$ $K$ elites $\mathcal{E}$, and refit:</p>

$$\mu \leftarrow \frac{1}{K}\sum_{k \in \mathcal{E}} a^{(k)}, \qquad \sigma^2 \leftarrow \frac{1}{K}\sum_{k \in \mathcal{E}} (a^{(k)} - \mu)^2$$

<p><b>MPPI</b> is the soft-weighted cousin: instead of hard top-$K$ elites, every candidate receives weight $w_j \propto \exp(-E^{(j)}/\gamma)$. In both cases, the robot executes only the first action(s), observes the real next frame, and re-plans.</p>

<h3>5.2 Three planning archetypes: DINO-WM, PLDM, and NWM</h3>
<p class="role-note"><b>Role in the big picture:</b> Tests the three main choices for what the planner rolls out: frozen patch grids, trained end-to-end latents, or generative video diffusion latents.</p>

<ul>
  <li><b>DINO-WM (ICML 2025) <a href="#ref-18">[18]</a>:</b> Keeps DINOv2 frozen and trains a ViT predictor autoregressively over <i>spatial patch grids</i>. Its Table 2 ablation is famous: on easy navigation (Maze) every encoder scores 0.94–0.98, but on contact-rich PushT, <b>DINOv2 patch tokens hit 0.90</b> versus <b>0.44 for DINO CLS</b> and <b>0.20 for ResNet</b>. A single pooled vector loses where objects sit. Cost: ~53 s per full CEM plan (100 samples × 10 iters).</li>
  <li><b>PLDM (NeurIPS 2025) <a href="#ref-19">[19]</a>:</b> Controlled comparison of reward-free offline data across 23 dataset regimes. Trains encoder and dynamics end-to-end with JEPA + VICReg-style diversity + inverse dynamics, proving latent planning generalizes far better to unseen layouts and limited coverage than offline RL (GCIQL, HIQL, GCBC).</li>
  <li><b>Navigation World Model / NWM (CVPR 2025) <a href="#ref-20">[20]</a>:</b> The generative foil—a 1B Conditional Diffusion Transformer (CDiT, 4× fewer FLOPs than standard DiT) predicting SD-VAE image latents conditioned on $(\Delta x, \Delta y, \Delta\phi)$. Visual rollouts are inspectable by humans, but every rollout runs a diffusion chain.</li>
</ul>

<h3>5.3 Making latents plannable: Temporal Straightening, RC-aux, and HWM</h3>
<p class="role-note"><b>Role in the big picture:</b> Fixes the #1 failure mode of latent planning—low one-step MSE does not guarantee that Euclidean distance $\|\hat{z}_H - z_g\|$ decreases along executable paths.</p>

<p><b>Temporal Straightening</b> (ICML 2026) <a href="#ref-21">[21]</a> visualizes PCA of raw DINO trajectories around a wall and shows them tangled and curved, so a straight line to $z_g$ cuts straight through impossible states. Adding a simple second-difference curvature regularizer during joint JEPA training straightens trajectories locally:</p>

$$\mathcal{L}_{\text{straight}} = \sum_{t} \big\|\, (z_{t+1} - z_t) - (z_t - z_{t-1}) \,\big\|_2^2$$

<p>Parallel 2026 papers attack the same gap with reachability auxiliary losses (<b>RC-aux</b>, NeurIPS 2026), temporal-distance metrics (<b>TD-JEPA</b>), and decision-ranking alignment (<b>D-JEPA</b>). For long horizons where search explodes exponentially, <b>Hierarchical Latent WM (HWM)</b> (CoRL 2026) <a href="#ref-22">[22]</a> trains a high-level world model over compressed macro-actions to propose latent subgoals, then plans primitive actions to reach the first subgoal—jumping from <b>0% to 70%</b> real Franka pick-and-place from a single goal image with up to 3× less compute.</p>

<h3>5.4 Robustness, adaptation, memory, and structure</h3>
<p class="role-note"><b>Role in the big picture:</b> Patches a frozen latent world model when real-world physics shift, contacts branch stochastically, or objects leave the camera view.</p>

<p>Four active 2026 sub-clusters extend the core planner: <b>test-time training</b> (<code>JEPA-TTT</code>, NeurIPS 2026, adapts dynamics online under friction/mass shifts), <b>stochastic predictors</b> (<code>Flow-JEPA</code>, <code>VJEPA</code> replace deterministic regressors with distributions over multimodal futures), <b>associative memory</b> (<code>MemWM</code> handles partial observability), and <b>object-structured latents</b> (<code>Slot-JEPA</code>, <code>Phys-JEPA</code> replace flat vectors with object slots or physical variables).</p>

<figure class="wide" id="tbl-planning">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Model</th><th>Encoder</th><th>Latent size</th><th>Planner</th><th>Reported cost &amp; headline</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key">DINO-WM <a href="#ref-18">[18]</a></td><td>DINOv2 (frozen)</td><td>Patch grid</td><td>CEM</td><td>53 s / plan (100×10); patch 0.90 vs. CLS 0.44 PushT</td></tr>
        <tr><td class="row-key">V-JEPA 2-AC <a href="#ref-15">[15]</a></td><td>V-JEPA 2 ViT-g (frozen)</td><td>Patch tokens</td><td>CEM (800)</td><td>16 s / action vs. 4 min Cosmos; 80% real cup P&amp;P</td></tr>
        <tr><td class="row-key">PLDM <a href="#ref-19">[19]</a></td><td>Trained (VICReg + IDM)</td><td>Learned vector</td><td>MPPI</td><td>Best generalization to unseen layouts vs. offline RL</td></tr>
        <tr><td class="row-key cell-hi">LeWM <a href="#ref-17">[17]</a></td><td class="cell-hi">End-to-end (SIGReg)</td><td class="cell-hi">192-d vector</td><td>CEM</td><td class="cell-hi">0.98 s vs. 47 s DINO-WM (~48× faster); 90 vs. 13 PushT</td></tr>
        <tr><td class="row-key">NWM <a href="#ref-20">[20]</a></td><td>SD-VAE + CDiT (1B)</td><td>Image latent</td><td>Rank / CEM</td><td>Visual rollouts; 4× fewer FLOPs than standard DiT</td></tr>
        <tr><td class="row-key">HWM <a href="#ref-22">[22]</a></td><td>2-scale JEPA WM</td><td>+ macro-action</td><td>Nested CEM</td><td>70% vs. 0% real Franka P&amp;P; up to 3× less compute</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 3. Goal-conditioned latent planning models side by side.</b> Rich spatial latents win on contact precision while compact and hierarchical latents win on speed.</figcaption>
</figure>
</section>

<!-- ==================== PART 6: LATENT ACTIONS & WAMS ==================== -->
<section id="part-6-wam">
<h2 data-toc="part-6-wam">Part 6: Latent actions and World-Action Models</h2>
<ol class="stage-bar" aria-label="Guide parts">
  <li class="done"><a href="#part-1-map">1. Map</a></li>
  <li class="done"><a href="#part-2-ssl">2. SSL</a></li>
  <li class="done"><a href="#part-3-classic-wm">3. Classic</a></li>
  <li class="done"><a href="#part-4-jepa">4. JEPA</a></li>
  <li class="done"><a href="#part-5-planning">5. Plan</a></li>
  <li class="current"><a href="#part-6-wam">6. WAMs</a></li>
  <li><a href="#part-7-driving">7. Drive</a></li>
  <li><a href="#part-8-synthesis">8. Gaps</a></li>
</ol>

<p><b>Big picture for Part 6:</b> Part 5's planners still need two things robots rarely have at web scale: <b>joint action labels $a_t$</b> during training and <b>goal images $o_g$</b> at test time. Part 6 removes both walls by learning <b>latent actions $\tilde{a}_t$</b> from unlabeled video and fusing world prediction directly into language-conditioned VLAs—creating <b>World-Action Models (WAMs)</b>.</p>

<figure class="wide" id="fig-part6-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 232" role="img" aria-label="Part 6 big picture: unsupervised latent-action bottleneck versus leakage-free VLA-JEPA">
      <!-- Panel (a): Inverse-forward latent action bottleneck -->
      <rect class="n-pn" x="12" y="12" width="438" height="208" rx="4"/>
      <text class="fl-b" x="231" y="34" text-anchor="middle">(a) 6.1–6.2: Latent-action bottleneck (Genie · LAPA · UniVLA)</text>

      <rect class="n-gr" x="26" y="64" width="76" height="44" rx="4"/>
      <text class="fl" x="64" y="83" text-anchor="middle"><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2">, </tspan><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t+k</tspan></text>
      <text class="fs" x="64" y="99" text-anchor="middle">unlabeled</text>
      <line class="edge" x1="102" y1="86" x2="126" y2="86" marker-end="url(#arr)"/>

      <rect class="n-bl" x="126" y="64" width="78" height="44" rx="4"/>
      <text class="fl-b" x="165" y="83" text-anchor="middle">Inverse</text>
      <text class="fs" x="165" y="99" text-anchor="middle">encoder</text>
      <line class="edge" x1="204" y1="86" x2="226" y2="86" marker-end="url(#arr)"/>

      <rect class="n-hi" x="226" y="64" width="76" height="44" rx="4"/>
      <text class="fl-b" x="264" y="83" text-anchor="middle">Code <tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <text class="fs" x="264" y="99" text-anchor="middle">VQ / flow</text>
      <line class="edge" x1="302" y1="86" x2="324" y2="86" marker-end="url(#arr)"/>

      <rect class="n-bl" x="324" y="64" width="110" height="44" rx="4"/>
      <text class="fl-b" x="379" y="83" text-anchor="middle">Forward</text>
      <text class="fs" x="379" y="99" text-anchor="middle"><tspan class="fm">(o</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2" class="fm">, ã</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2" class="fm">) → ẑ</tspan><tspan font-size="8.5" dy="2">t+k</tspan></text>

      <path class="edge-dash" d="M64,108 V142 H379 V108" marker-end="url(#arr-g)"/>
      <text class="fs" x="220" y="158" text-anchor="middle">Tight bottleneck forces <tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> to capture only "what changed"</tspan></text>
      <rect class="n-wh" x="26" y="176" width="408" height="30" rx="3"/>
      <text class="fs" x="230" y="195" text-anchor="middle">Pretrain VLM to predict <tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> → fine-tune small robot head</tspan></text>

      <!-- Panel (b): Leakage-free VLA-JEPA -->
      <rect class="n-pn" x="466" y="12" width="442" height="208" rx="4"/>
      <text class="fl-b" x="687" y="34" text-anchor="middle">(b) 6.3: Leakage-free VLA-JEPA (2026)</text>

      <rect class="n-gr" x="480" y="54" width="84" height="44" rx="4"/>
      <text class="fl" x="522" y="73" text-anchor="middle"><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan> + text</text>
      <text class="fs" x="522" y="89" text-anchor="middle">current only</text>
      <line class="edge" x1="564" y1="76" x2="588" y2="76" marker-end="url(#arr)"/>

      <rect class="n-bl" x="588" y="54" width="96" height="44" rx="4"/>
      <text class="fl-b" x="636" y="73" text-anchor="middle">VLA</text>
      <text class="fs" x="636" y="89" text-anchor="middle">latent action</text>
      <line class="edge" x1="684" y1="76" x2="708" y2="76" marker-end="url(#arr)"/>

      <rect class="n-hi" x="708" y="54" width="98" height="44" rx="4"/>
      <text class="fl-b" x="757" y="73" text-anchor="middle">Predictor</text>
      <text class="fs" x="757" y="89" text-anchor="middle">→ <tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">t+k</tspan></text>
      <line class="edge" x1="806" y1="76" x2="830" y2="108" marker-end="url(#arr)"/>

      <rect class="n-op" x="480" y="134" width="84" height="44" rx="4"/>
      <text class="fl" x="522" y="153" text-anchor="middle">Future <tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t+k</tspan></text>
      <text class="fs" x="522" y="169" text-anchor="middle">target only</text>
      <line class="edge" x1="564" y1="156" x2="588" y2="156" marker-end="url(#arr)"/>

      <rect class="n-op" x="588" y="134" width="96" height="44" rx="4"/>
      <text class="fl-b" x="636" y="153" text-anchor="middle">Target enc.</text>
      <text class="fs" x="636" y="169" text-anchor="middle">stop-grad</text>
      <line class="edge" x1="684" y1="156" x2="830" y2="134" marker-end="url(#arr)"/>

      <rect class="n-rd" x="830" y="96" width="66" height="46" rx="4"/>
      <text class="fl-b" x="863" y="116" text-anchor="middle">JEPA</text>
      <text class="fs" x="863" y="132" text-anchor="middle">loss</text>

      <rect class="n-wh" x="480" y="186" width="416" height="24" rx="3"/>
      <text class="fs" x="688" y="202" text-anchor="middle">Future frames never enter the VLA—zero temporal leakage</text>
    </svg>
  </div>
  <figcaption><b>Figure 7. Part 6 big picture: how unlabeled video trains language-conditioned robot policies.</b> (a) Inverse-forward bottlenecks infer discrete or continuous pseudo-actions. (b) VLA-JEPA eliminates the inverse encoder by supervising latent actions directly against EMA future-frame embeddings.</figcaption>
</figure>

<h3>6.1 Pixel-VQ latent actions: Genie and LAPA</h3>
<p class="role-note"><b>Role in the big picture:</b> Proves you can discover discrete actions from action-free video using a tiny VQ codebook—and reveals the background-motion flaw that newer models fix.</p>

<p><b>Genie</b> (ICML 2024) <a href="#ref-23">[23]</a> trained an 11B interactive world model on 30k hours of unlabeled platformer video by squeezing the difference between $x_{1:t}$ and $x_{t+1}$ through a VQ codebook of just $|\mathcal{A}| = 8$ discrete codes—too small to memorize the next frame, so the code must represent movement. <b>LAPA</b> (ICLR 2025) <a href="#ref-24">[24]</a> ported this exact bottleneck to robot and human video: pretrain a VLM to predict discrete latent actions from $(o_t, \text{text})$, then swap in a small robot action head during fine-tuning (&gt;30× better pretraining efficiency, +6.22% over action-labeled VLA baselines on Language Table). <i>Flaw:</i> pixel reconstruction forces the codebook to also waste capacity encoding camera shake and non-ego background motion.</p>

<h3>6.2 Feature and optical-flow latent actions: UniVLA and Motus</h3>
<p class="role-note"><b>Role in the big picture:</b> Strips away visual distractors by moving latent actions out of pixel space into DINOv2 feature space or compressed optical flow.</p>

<ul>
  <li><b>UniVLA (RSS 2025) <a href="#ref-25">[25]</a>:</b> Replaces pixel reconstruction with <b>two-stage DINOv2 feature prediction</b>. Stage 1 captures task-irrelevant dynamics (camera shake, bystanders) conditioned on language; Stage 2 freezes Stage 1 codes so a second codebook captures <i>only task-centric robot motion</i>. A Prismatic-7B VLM predicts those task-centric codes, decoded per embodiment—beating OpenVLA by +18.5% on LIBERO (<b>95.2%</b> avg) and +36.7% on real robots with <b>&lt;1/20</b> of the pretraining compute.</li>
  <li><b>Motus (2025) <a href="#ref-26">[26]</a>:</b> Defines latent actions by compressing inter-frame <b>optical flow</b> through a deep compression autoencoder (DC-AE), giving an embodiment-agnostic continuous motion code. Inside a single <b>Mixture-of-Transformers (MoT)</b>, three experts (Video generator, VLM understanding, Action denoiser) share joint attention, operating in five unified modes: world model, VLA, inverse dynamics, video generator, and joint predict-and-act (+45% over $\pi_{0.5}$ in sim; +11–48% real).</li>
</ul>

<h3>6.3 Leakage-free JEPA VLAs: VLA-JEPA and La-JEPA</h3>
<p class="role-note"><b>Role in the big picture:</b> Unites the entire guide—combining JEPA's leakage-free feature prediction with language-conditioned robot policies, both at VLM scale and in compact scratch-trained models.</p>

<p><b>VLA-JEPA</b> (2026) <a href="#ref-27">[27]</a> removes the inverse-dynamics encoder altogether: the VLA sees <i>only</i> the current observation and instruction, outputs latent action tokens, and passes them into a JEPA predictor supervised against future-frame embeddings from a stop-gradient target encoder. As the authors emphasize, <i>"future information is used solely as supervision targets, never as input"</i>—hitting <b>97.2%</b> LIBERO average (96.1% without human video). Meanwhile, <b>La-JEPA</b> (2026) <a href="#ref-28">[28]</a> pushes a sharp counter-trend to billion-parameter VLAs: freeze a pretrained V-JEPA encoder and train a small transformer policy from scratch to predict future features and actions jointly, reaching SOTA on RoboTwin 2.0 and LIBERO-Plus with no embodied pretraining.</p>

<figure class="wide" id="tbl-wam">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Model</th><th>Latent-action definition</th><th>Backbone</th><th>Verified headline</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key">Genie (ICML '24)</td><td>Pixel VQ (8 codes)</td><td>11B ST-Transformer</td><td>Playable world from 30k h unlabeled video</td></tr>
        <tr><td class="row-key">LAPA (ICLR '25)</td><td>Pixel VQ codebook</td><td>LWM-Chat VLM</td><td>&gt;30× pretrain efficiency; LIBERO avg 65.7%</td></tr>
        <tr><td class="row-key cell-hi">UniVLA (RSS '25)</td><td class="cell-hi">2-stage DINOv2 VQ</td><td>Prismatic-7B</td><td>LIBERO 95.2% (+18.5% vs. OpenVLA at &lt;1/20 compute)</td></tr>
        <tr><td class="row-key cell-hi">Motus (2025)</td><td class="cell-hi">Compressed optical flow</td><td>3-expert MoT</td><td>5 unified modes; +45% vs. $\pi_{0.5}$ in sim</td></tr>
        <tr><td class="row-key cell-hi">VLA-JEPA (2026)</td><td class="cell-hi">JEPA future features</td><td>VLA + JEPA predictor</td><td>Zero input leakage; LIBERO avg 97.2%</td></tr>
        <tr><td class="row-key">La-JEPA (2026)</td><td>Frozen V-JEPA 2.1</td><td>Compact policy</td><td>Joint future-feature + action prediction; no giant VLM</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 4. Progression of World-Action Models.</b> Caution: standard LIBERO is now saturated at 95–97% across top methods, so robustness suites (LIBERO-Plus, RoboTwin 2.0) and real-robot evaluations carry far more signal.</figcaption>
</figure>
</section>

<!-- ==================== PART 7: AUTONOMOUS DRIVING ==================== -->
<section id="part-7-driving">
<h2 data-toc="part-7-driving">Part 7: Latent world models in autonomous driving</h2>
<ol class="stage-bar" aria-label="Guide parts">
  <li class="done"><a href="#part-1-map">1. Map</a></li>
  <li class="done"><a href="#part-2-ssl">2. SSL</a></li>
  <li class="done"><a href="#part-3-classic-wm">3. Classic</a></li>
  <li class="done"><a href="#part-4-jepa">4. JEPA</a></li>
  <li class="done"><a href="#part-5-planning">5. Plan</a></li>
  <li class="done"><a href="#part-6-wam">6. WAMs</a></li>
  <li class="current"><a href="#part-7-driving">7. Drive</a></li>
  <li><a href="#part-8-synthesis">8. Gaps</a></li>
</ol>

<p><b>Big picture for Part 7:</b> Autonomous driving has the exact same bottleneck as robotics—millions of miles of cheap camera logs, but expensive 3D box and HD-map labels. Latent world models enter end-to-end driving in three roles: (1) an <b>auxiliary self-supervised loss</b> conditioning next-frame feature prediction on the car's planned waypoints (<code>LAW</code>, <code>World4Drive</code>, <code>Auto-JEPA</code>), (2) <b>imagined rollouts for RL fine-tuning</b> (<code>WorldRFT</code>, <code>DreamerAD</code>), and (3) <b>4D scene pretraining and synthetic data</b> (<code>DriveWorld</code>, <code>DriveDreamer4D</code>).</p>

<figure id="fig-driving">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 198" role="img" aria-label="LAW end-to-end driving architecture using latent future-feature prediction as free self-supervision">
      <rect class="n-pn" x="12" y="12" width="696" height="174" rx="4"/>
      <text class="fl-b" x="360" y="34" text-anchor="middle">LAW (ICLR 2025): ego-action-conditioned latent world model for driving</text>

      <!-- Multi-view cameras -> Encoder -> View/BEV latent -->
      <rect class="n-gr" x="26" y="56" width="96" height="44" rx="4"/>
      <text class="fl" x="74" y="75" text-anchor="middle">Multi-view</text>
      <text class="fs" x="74" y="91" text-anchor="middle">cameras <tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <line class="edge" x1="122" y1="78" x2="148" y2="78" marker-end="url(#arr)"/>

      <rect class="n-bl" x="148" y="56" width="106" height="44" rx="4"/>
      <text class="fl-b" x="201" y="75" text-anchor="middle">Encoder</text>
      <text class="fs" x="201" y="91" text-anchor="middle">view / BEV <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">t</tspan></text>

      <!-- Branch up to Waypoint planner -->
      <line class="edge" x1="254" y1="78" x2="286" y2="78" marker-end="url(#arr)"/>
      <rect class="n-wh" x="286" y="56" width="114" height="44" rx="4"/>
      <text class="fl-b" x="343" y="75" text-anchor="middle">Planner</text>
      <text class="fs" x="343" y="91" text-anchor="middle">ego traj. <tspan class="fm">τ</tspan><tspan font-size="8.5" dy="2">t</tspan></text>

      <!-- Both z_t and traj feed Latent WM -->
      <line class="edge" x1="400" y1="78" x2="432" y2="78" marker-end="url(#arr)"/>
      <path class="edge-bl" d="M201,100 V120 H494 V100" marker-end="url(#arr-bl)"/>

      <rect class="n-hi" x="432" y="56" width="124" height="44" rx="4"/>
      <text class="fl-b" x="494" y="75" text-anchor="middle">Latent WM</text>
      <text class="fs" x="494" y="91" text-anchor="middle"><tspan class="fm">g(z</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2" class="fm">, τ</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2" class="fm">) → ẑ</tspan><tspan font-size="8.5" dy="2">t+1</tspan></text>
      <line class="edge" x1="556" y1="78" x2="588" y2="78" marker-end="url(#arr)"/>

      <rect class="n-rd" x="588" y="56" width="106" height="44" rx="4"/>
      <text class="fl-b" x="641" y="75" text-anchor="middle">Free loss</text>
      <text class="fs" x="641" y="91" text-anchor="middle">vs. real <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">t+1</tspan></text>

      <rect class="n-wh" x="26" y="138" width="668" height="34" rx="3"/>
      <text class="fs" x="360" y="159" text-anchor="middle">Perception-free (no 3D boxes/maps, 84.6 PDMS) · follow-ups: WorldRFT (RL) &amp; World4Drive (intention)</text>
    </svg>
  </div>
  <figcaption><b>Figure 8. Part 7 big picture: JEPA-style latent prediction transfers directly to end-to-end driving.</b> In LAW (ICLR 2025), conditioning next-frame feature prediction on the car's own planned waypoints teaches ego-action consequences without perception labels.</figcaption>
</figure>

<p><b>LAW</b> (ICLR 2025) <a href="#ref-29">[29]</a> demonstrates the cleanest mechanism: predicting next-frame view latents conditioned on the planned ego trajectory improves end-to-end driving even completely <i>perception-free</i> (84.6 PDMS on NAVSIM). Follow-ups layer intention awareness (<b>World4Drive</b>, ICCV 2025) and RL fine-tuning in imagination (<b>WorldRFT</b>, AAAI 2026) onto the same scaffold. <i>Benchmark discipline caveat:</i> NAVSIM v1 (<code>PDMS</code>) and v2 (<code>EPDMS</code>) use incompatible scales, and re-run baselines often shift (World4Drive reports LAW at 83.8 vs. 84.6 in LAW's own table)—always compare within one controlled table.</p>
</section>

<!-- ==================== PART 8: SYNTHESIS & GAPS ==================== -->
<section id="part-8-synthesis">
<h2 data-toc="part-8-synthesis">Part 8: Master synthesis and six concrete research gaps</h2>
<ol class="stage-bar" aria-label="Guide parts">
  <li class="done"><a href="#part-1-map">1. Map</a></li>
  <li class="done"><a href="#part-2-ssl">2. SSL</a></li>
  <li class="done"><a href="#part-3-classic-wm">3. Classic</a></li>
  <li class="done"><a href="#part-4-jepa">4. JEPA</a></li>
  <li class="done"><a href="#part-5-planning">5. Plan</a></li>
  <li class="done"><a href="#part-6-wam">6. WAMs</a></li>
  <li class="done"><a href="#part-7-driving">7. Drive</a></li>
  <li class="current"><a href="#part-8-synthesis">8. Gaps</a></li>
</ol>

<p><b>Big picture for Part 8:</b> Zooming all the way out, every paper across Parts 2–7 sits in one cell of a $5 \times 5$ matrix: <i>where the prediction lives</i> (rows) crossed with <i>what the model is used for</i> (columns). Reading from top to bottom traces the entire 2018–2026 trajectory: removing the pixel decoder and putting the weight on frozen SSL or jointly learned JEPA latents.</p>

<figure class="wide" id="tbl-master-taxonomy">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr>
          <th>Prediction space</th>
          <th>Pretraining</th>
          <th>Imagined RL</th>
          <th>Planning (MPC)</th>
          <th>Latent actions / VLA</th>
          <th>Driving</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">Pixels / video tokens</td><td>MAE</td><td>World Models, IRIS</td><td>NWM</td><td>Genie, LAPA</td><td>DriveDreamer4D</td></tr>
        <tr><td class="row-key">Latent + pixel decoder</td><td>—</td><td>PlaNet, DreamerV3</td><td>PlaNet (CEM)</td><td>Motus (flow)</td><td>DriveWorld</td></tr>
        <tr><td class="row-key">Reward / value latent</td><td>—</td><td>MuZero, TD-MPC2</td><td>MCTS, MPPI</td><td>—</td><td>WorldRFT, DreamerAD</td></tr>
        <tr><td class="row-key cell-bl">Frozen SSL features</td><td class="cell-bl">DINO, DINOv2</td><td>—</td><td class="cell-hi">DINO-WM, V-JEPA 2-AC</td><td class="cell-hi">UniVLA, La-JEPA</td><td>—</td></tr>
        <tr><td class="row-key cell-hi">Joint JEPA (no decoder)</td><td class="cell-hi">I/V-JEPA, LeJEPA</td><td>—</td><td class="cell-hi">PLDM, LeWM, HWM</td><td class="cell-hi">VLA-JEPA, ACT-JEPA</td><td class="cell-hi">LAW, World4Drive</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 5. Master 2D taxonomy of the 2018–2026 literature.</b> Nearly all 2024–2026 momentum concentrates in the bottom two rows—decoder-free frozen SSL features and jointly learned JEPA latents.</figcaption>
</figure>

<h3>Six concrete research gaps (with first experiments)</h3>
<p>Looking at the empty cells and admitted limitations across the papers yields six tractable research openings suited to academic compute:</p>
<ol>
  <li><b>G1 · Plannability as an encoder benchmark:</b> Linear ImageNet probes do not predict planning success (DINO CLS 0.44 vs. patch 0.90). <i>First experiment:</i> score frozen encoders (DINOv2, V-JEPA 2, SigLIP, MAE) on DINO-WM/LeWM datasets by rank correlation between latent distance and true steps-to-goal.</li>
  <li><b>G2 · How many tokens does planning need?</b> Between DINO-WM's full patch grid (47 s/plan) and LeWM's 1 vector (0.98 s/plan) lies an unmapped curve. <i>First experiment:</i> pool DINOv2 patches to 1, 4, 16, and 64 tokens (or object slots), train the same predictor, and plot success versus planning latency.</li>
  <li><b>G3 · Uncertainty-aware JEPA predictors:</b> Deterministic predictors blur multimodal contacts. <i>First experiment:</i> train an ensemble or flow-matching predictor on PushT and penalize ensemble disagreement during CEM search under visual noise.</li>
  <li><b>G4 · A JEPA world model as critic for VLA action chunks:</b> Sample $N$ candidate action chunks from a pretrained VLA on LIBERO-Plus, roll each through a latent world model, and rank by predicted progress before acting.</li>
  <li><b>G5 · Controlled benchmark of latent-action definitions:</b> Pixel-VQ (LAPA), DINO-space (UniVLA), optical flow (Motus), and JEPA targets (VLA-JEPA) have never been compared on the exact same backbone and data. <i>First experiment:</i> fix one small VLA and swap only the latent-action source.</li>
  <li><b>G6 · Camera- and embodiment-robust latent world models:</b> Directly attack V-JEPA 2-AC's manual camera-placement requirement by conditioning the action predictor on camera extrinsics or multi-view geometry and evaluating under shifted viewpoints.</li>
</ol>

<p>For the complete 41-paper dependency checklist spanning all of these methods, see <a href="robotics-and-world-action-models-reading-list.html">Paper Reading List: From Robotics to World-Action Models</a>.</p>
</section>

<section id="references">
<h2 data-toc="references">References</h2>
<ol class="refs-list">
  <li id="ref-1">T. Chen et al. “A Simple Framework for Contrastive Learning of Visual Representations (SimCLR).” <i>ICML</i>, 2020. arXiv:2002.05709.</li>
  <li id="ref-2">J.-B. Grill et al. “Bootstrap Your Own Latent (BYOL).” <i>NeurIPS</i>, 2020. arXiv:2006.07733.</li>
  <li id="ref-3">A. Bardes, J. Ponce, and Y. LeCun. “VICReg: Variance-Invariance-Covariance Regularization.” <i>ICLR</i>, 2022. arXiv:2105.04906.</li>
  <li id="ref-4">M. Caron et al. “DINO,” <i>ICCV</i>, 2021, arXiv:2104.14294; M. Oquab et al., “DINOv2,” <i>TMLR</i>, 2024, arXiv:2304.07193.</li>
  <li id="ref-5">K. He et al. “Masked Autoencoders Are Scalable Vision Learners (MAE).” <i>CVPR</i>, 2022. arXiv:2111.06377.</li>
  <li id="ref-6">D. Ha and J. Schmidhuber. “World Models.” 2018. arXiv:1803.10122.</li>
  <li id="ref-7">D. Hafner et al. “Learning Latent Dynamics for Planning from Pixels (PlaNet).” <i>ICML</i>, 2019. arXiv:1811.04551.</li>
  <li id="ref-8">D. Hafner et al. “Dream to Control (Dreamer).” <i>ICLR</i>, 2020. arXiv:1912.01603.</li>
  <li id="ref-9">D. Hafner et al. “Mastering Diverse Control Tasks through World Models (DreamerV3).” <i>Nature</i>, 2025. arXiv:2301.04104.</li>
  <li id="ref-10">J. Schrittwieser et al. “Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model (MuZero).” <i>Nature</i>, 2020. arXiv:1911.08265.</li>
  <li id="ref-11">N. Hansen, H. Su, and X. Wang. “TD-MPC2: Scalable, Robust World Models for Continuous Control.” <i>ICLR</i>, 2024. arXiv:2310.16828.</li>
  <li id="ref-12">V. Micheli, E. Alonso, and F. Fleuret. “Transformers are Sample-Efficient World Models (IRIS).” <i>ICLR</i>, 2023. arXiv:2209.00588.</li>
  <li id="ref-13">M. Assran et al. “Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture (I-JEPA).” <i>CVPR</i>, 2023. arXiv:2301.08243.</li>
  <li id="ref-14">A. Bardes et al. “Revisiting Feature Prediction for Learning Visual Representations from Video (V-JEPA).” <i>TMLR</i>, 2024. arXiv:2404.08471.</li>
  <li id="ref-15">M. Assran et al. “V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning.” 2025. arXiv:2506.09985.</li>
  <li id="ref-16">R. Balestriero and Y. LeCun. “LeJEPA: Provable and Scalable Self-Supervised Learning Without the Heuristics.” 2025. arXiv:2511.08544.</li>
  <li id="ref-17">L. Maes et al. “LeWorldModel: End-to-End Latent World Modeling from Pixels.” 2026. arXiv:2603.19312.</li>
  <li id="ref-18">G. Zhou, H. Pan, Y. LeCun, and L. Pinto. “DINO-WM: World Models on Pre-trained Visual Features enable Zero-shot Planning.” <i>ICML</i>, 2025. arXiv:2411.04983.</li>
  <li id="ref-19">V. Sobal et al. “Learning from Reward-Free Offline Data: A Case for Planning with Latent Dynamics Models (PLDM).” <i>NeurIPS</i>, 2025. arXiv:2502.14819.</li>
  <li id="ref-20">A. Bar et al. “Navigation World Models (NWM).” <i>CVPR</i>, 2025. arXiv:2412.03572.</li>
  <li id="ref-21">Y. Wang et al. “Temporal Straightening for Latent Planning.” <i>ICML</i>, 2026. arXiv:2603.12231.</li>
  <li id="ref-22">W. Zhang et al. “Hierarchical Planning with Latent World Models (HWM).” <i>CoRL</i>, 2026. arXiv:2604.03208.</li>
  <li id="ref-23">J. Bruce et al. “Genie: Generative Interactive Environments.” <i>ICML</i>, 2024. arXiv:2402.15391.</li>
  <li id="ref-24">S. Ye et al. “Latent Action Pretraining from Videos (LAPA).” <i>ICLR</i>, 2025. arXiv:2410.11758.</li>
  <li id="ref-25">Q. Bu et al. “UniVLA: Learning to Act Anywhere with Task-centric Latent Actions.” <i>RSS</i>, 2025. arXiv:2505.06111.</li>
  <li id="ref-26">H. Bi et al. “Motus: A Unified Latent Action World Model.” 2025. arXiv:2512.13030.</li>
  <li id="ref-27">J. Sun et al. “VLA-JEPA: Enhancing Vision-Language-Action Model with Latent World Model.” 2026. arXiv:2602.10098.</li>
  <li id="ref-28">M. Clémente et al. “La-JEPA: Compact Robot Policies with Latent World Modeling.” 2026. arXiv:2611.08156.</li>
  <li id="ref-29">Y. Li et al. “Enhancing End-to-End Autonomous Driving with Latent World Model (LAW).” <i>ICLR</i>, 2025. arXiv:2406.08481.</li>
</ol>
</section>
</div>
