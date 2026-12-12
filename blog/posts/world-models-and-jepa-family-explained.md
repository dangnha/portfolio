---
title: "Latent World Models and the JEPA Family: A Complete Illustrated Guide"
date: 2026-12-05
category: "Robotics & VLA"
seoDescription: "An illustrated guide to latent world models and JEPA, from self-supervised learning and DreamerV3 to I-JEPA, V-JEPA 2, latent planning, and robotics."
readTime: "45 min read"
slug: "world-models-and-jepa-family-explained"
format: "html"
excerpt: "An 8-part illustrated monograph walking through the real architectures, paper figures, and step-by-step math of latent world models—from SSL (SimCLR, BYOL, DINOv2, VICReg, MAE) and DreamerV3/TD-MPC2 through I-JEPA, V-JEPA 2, LeJEPA, LeWorldModel, latent planning, World-Action Models, and autonomous driving."
summary: "Big picture first, then real paper architectures, module-by-module walkthroughs, and step-by-step math for every layer—from SSL and collapse to JEPA, latent planning, and World-Action Models."
---
<div class="academic-article">

<!-- Shared SVG Arrow Markers -->
<svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M1,1.5 L8.5,5 L1,8.5 z" fill="#222222"/>
    </marker>
    <marker id="arr-hi" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M1,1.5 L8.5,5 L1,8.5 z" fill="#C46A00"/>
    </marker>
    <marker id="arr-bl" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M1,1.5 L8.5,5 L1,8.5 z" fill="#5B7FB0"/>
    </marker>
    <marker id="arr-gr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M1,1.5 L8.5,5 L1,8.5 z" fill="#6FA36A"/>
    </marker>
    <marker id="arr-rd" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M1,1.5 L8.5,5 L1,8.5 z" fill="#B04A45"/>
    </marker>
    <marker id="arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M1,1.5 L8.5,5 L1,8.5 z" fill="#777777"/>
    </marker>
  </defs>
</svg>

<p>A single $224 \times 224$ RGB camera frame contains $150{,}528$ numbers. Almost all of them describe lighting shimmer, wall texture, or leaves moving in the wind—useless for deciding where to move a robot arm or steer a car. If a model tries to predict future <i>pixels</i>, it spends most of its capacity predicting noise. Yet if you compress frames into a compact latent state $z_t = f_\theta(o_t)$ and predict purely in latent space, gradient descent finds an instant cheat: map every image to the same constant vector and get zero prediction loss.</p>

<p>Everything in modern latent world models grows out of that single tension. To make a 78-paper field genuinely clear without watering down the math, <b>every part opens with a big-picture map</b> showing how all its pieces fit into the full robot stack, and <b>every core paper is unpacked through its real published architecture diagram</b>—tracing every box, arrow, loss term, and empirical ablation step by step so you see both how the method works and exactly which failure mode pushes the field to the next paper.</p>

<!-- ==================== PART 1: BIG MAP & NOTATION ==================== -->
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

<p><b>Big picture:</b> A complete latent world-model system answers four stacked questions: (1) <i>How do we compress raw pixels $o_t$ into a compact, semantic latent $z_t$ without collapse?</i> (<b>Part 2</b>), (2) <i>How do we predict how $z_t$ evolves under actions $a_t$—with or without rewards and decoders?</i> (<b>Parts 3–4</b>), (3) <i>How do we search for optimal actions inside latent space, and why does accurate prediction not guarantee good planning?</i> (<b>Part 5</b>), and (4) <i>How do we scale to unlabeled video, language-conditioned robots, and autonomous cars?</i> (<b>Parts 6–7</b>).</p>

<figure class="wide" id="fig-master-map">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 940 248" role="img" aria-label="Master 8-part system map showing Encoder, Dynamics, Planner, and Deployment blocks with shared notation">
      <rect class="n-gr" x="18" y="32" width="112" height="58" rx="4"/>
      <text class="fl-b" x="74" y="57" text-anchor="middle">Raw frame <tspan class="fm">o</tspan><tspan font-size="9" dy="2">t</tspan></text>
      <text class="fs" x="74" y="75" text-anchor="middle">~150k pixels</text>

      <line class="edge" x1="130" y1="61" x2="156" y2="61" marker-end="url(#arr)"/>

      <a class="fig-link" href="#part-2-ssl">
        <rect class="n-bl" x="156" y="32" width="154" height="58" rx="4"/>
        <text class="fl-b" x="233" y="57" text-anchor="middle">Part 2 · Encoder <tspan class="fm">f</tspan><tspan font-size="9" dy="2">θ</tspan></text>
        <text class="fs" x="233" y="75" text-anchor="middle">SSL &amp; anti-collapse → <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      </a>

      <line class="edge" x1="310" y1="61" x2="338" y2="61" marker-end="url(#arr)"/>

      <a class="fig-link" href="#part-4-jepa">
        <rect class="n-hi" x="338" y="32" width="194" height="58" rx="4"/>
        <text class="fl-b" x="435" y="57" text-anchor="middle">Parts 3–4 · Dynamics <tspan class="fm">g</tspan><tspan font-size="9" dy="2">φ</tspan></text>
        <text class="fs" x="435" y="75" text-anchor="middle">RSSM · TD-MPC2 · JEPA → <tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">t+1</tspan></text>
      </a>

      <line class="edge" x1="532" y1="61" x2="560" y2="61" marker-end="url(#arr)"/>

      <a class="fig-link" href="#part-5-planning">
        <rect class="n-hi" x="560" y="32" width="166" height="58" rx="4"/>
        <text class="fl-b" x="643" y="57" text-anchor="middle">Part 5 · Planner</text>
        <text class="fs" x="643" y="75" text-anchor="middle">CEM · MPPI · HWM → <tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      </a>

      <line class="edge" x1="726" y1="61" x2="754" y2="61" marker-end="url(#arr)"/>

      <a class="fig-link" href="#part-6-wam">
        <rect class="n-gr" x="754" y="32" width="174" height="58" rx="4"/>
        <text class="fl-b" x="841" y="57" text-anchor="middle">Parts 6–7 · Deploy</text>
        <text class="fs" x="841" y="75" text-anchor="middle">WAMs · VLAs · Driving</text>
      </a>

      <path class="edge-hi" d="M643,90 V120 H435 V90" marker-end="url(#arr-hi)"/>
      <text class="fs" x="539" y="135" text-anchor="middle" fill="#C46A00">Imagine H steps before acting</text>

      <rect class="n-pn" x="18" y="156" width="910" height="78" rx="4"/>
      <text class="fl-b" x="34" y="177">Shared notation used throughout every equation below:</text>
      <text class="fs" x="34" y="198"><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> = observation (image/video) · </tspan><tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> = action · </tspan><tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> / </tspan><tspan class="fm">s</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> = latent state · </tspan><tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> = unsupervised latent action</tspan></text>
      <text class="fs" x="34" y="218"><tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan><tspan dy="-2"> = online encoder · </tspan><tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ̄</tspan><tspan dy="-2"> = EMA target encoder · </tspan><tspan class="fm">g</tspan><tspan font-size="8.5" dy="2">φ</tspan><tspan dy="-2"> / </tspan><tspan class="fm">P</tspan><tspan font-size="8.5" dy="2">φ</tspan><tspan dy="-2"> = dynamics predictor · </tspan><tspan class="fm">ẑ</tspan><tspan dy="0"> = predicted latent · sg(·) = stop-gradient</tspan></text>
    </svg>
  </div>
  <figcaption><b>Figure 1. Master blueprint of the entire field.</b> Click any colored block to jump to its part. Each part reuses the vocabulary of the previous one: JEPA (Part 4) only makes sense once you see how SSL methods fight collapse (Part 2); latent planning (Part 5) reuses MPC/CEM from Part 3; latent actions (Part 6) reuse inverse/forward dynamics; driving (Part 7) transfers the exact same recipe to multi-view road scenes.</figcaption>
</figure>

<p>Four requirements define an ideal robot representation $z_t = f_\theta(o_t)$: it must be <b>compact</b> (hundreds of numbers rather than 150k pixels, so planning rollouts cost milliseconds instead of minutes), <b>task-relevant</b> (retaining object pose, contacts, and free space while discarding lighting and background clutter), <b>predictable</b> (so $z_{t+1}$ is a smooth function of $z_t$ and $a_t$), and <b>learned without labels</b> (because teleoperated robot demonstrations are scarce while internet video is abundant).</p>

<div class="callout callout--idea">
  <b>How the 78-paper literature organizes into three tiers:</b> <b>Represent</b> (Part 2 SSL foundations + Part 4 JEPA core, theory, and non-vision modalities), <b>Predict &amp; Plan</b> (Part 3 classic world models + Part 5 latent planning, plannability geometry, robustness/memory, and world models as verifiers), and <b>Act</b> (Part 6 latent-action VLAs &amp; WAMs + Part 7 autonomous driving). Every number quoted below comes directly from the cited paper's own table—never mix numbers across different benchmarks or re-runs without noting the shift.
</div>
</section>

<!-- ==================== PART 2: SELF-SUPERVISED REPRESENTATIONS ==================== -->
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

<p><b>Big picture for Part 2:</b> Before an agent can predict the future in latent space, it needs an encoder $f_\theta$ that maps raw frames to meaningful features without human labels. Every self-supervised learning (SSL) method faces one enemy: <b>representation collapse</b>. In <i>complete collapse</i>, every input maps to the same constant vector $c$ and prediction loss hits zero. In <i>dimensional collapse</i>—far subtler and deadlier for robotics—the embeddings vary along only a tiny subspace while most coordinates go dead; training loss looks healthy, linear probes look mediocre, and Euclidean planning distances become blind along the dead axes.</p>

<figure class="wide" id="fig-part2-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 232" role="img" aria-label="Part 2 big picture: healthy space vs complete collapse vs dimensional collapse and the four SSL answers">
      <rect class="n-pn" x="14" y="14" width="286" height="106" rx="4"/>
      <text class="fl-b" x="157" y="34" text-anchor="middle">Healthy latent space</text>
      <rect class="n-wh" x="56" y="42" width="202" height="68" rx="3"/>
      <line x1="66" y1="76" x2="248" y2="76" stroke="#D2D2D2" stroke-width="1"/>
      <line x1="157" y1="48" x2="157" y2="104" stroke="#D2D2D2" stroke-width="1"/>
      <circle cx="96" cy="60" r="3.5" fill="#6FA36A"/><circle cx="137" cy="53" r="3.5" fill="#6FA36A"/>
      <circle cx="193" cy="58" r="3.5" fill="#6FA36A"/><circle cx="223" cy="75" r="3.5" fill="#6FA36A"/>
      <circle cx="86" cy="84" r="3.5" fill="#6FA36A"/><circle cx="117" cy="94" r="3.5" fill="#6FA36A"/>
      <circle cx="173" cy="98" r="3.5" fill="#6FA36A"/><circle cx="213" cy="94" r="3.5" fill="#6FA36A"/>

      <rect class="n-pn" x="317" y="14" width="286" height="106" rx="4"/>
      <text class="fl-b" x="460" y="34" text-anchor="middle">Complete collapse</text>
      <rect class="n-wh" x="359" y="42" width="202" height="68" rx="3"/>
      <line x1="369" y1="76" x2="551" y2="76" stroke="#D2D2D2" stroke-width="1"/>
      <line x1="460" y1="48" x2="460" y2="104" stroke="#D2D2D2" stroke-width="1"/>
      <circle cx="460" cy="76" r="6" fill="#F6D3D1" stroke="#B04A45" stroke-width="1.6"/>
      <text class="fs" x="460" y="99" text-anchor="middle">all inputs → same <tspan class="fm">c</tspan> (loss = 0)</text>

      <rect class="n-pn" x="620" y="14" width="286" height="106" rx="4"/>
      <text class="fl-b" x="763" y="34" text-anchor="middle">Dimensional collapse</text>
      <rect class="n-wh" x="662" y="42" width="202" height="68" rx="3"/>
      <line x1="672" y1="76" x2="854" y2="76" stroke="#D2D2D2" stroke-width="1"/>
      <line x1="763" y1="48" x2="763" y2="104" stroke="#D2D2D2" stroke-width="1"/>
      <line x1="697" y1="95" x2="829" y2="57" stroke="#FCE5C9" stroke-width="7" stroke-linecap="round"/>
      <circle cx="711" cy="91" r="3.2" fill="#C46A00"/><circle cx="744" cy="81" r="3.2" fill="#C46A00"/>
      <circle cx="777" cy="72" r="3.2" fill="#C46A00"/><circle cx="811" cy="62" r="3.2" fill="#C46A00"/>
      <text class="fs" x="763" y="102" text-anchor="middle">only 1–2 axes alive</text>

      <rect class="n-bl" x="14" y="136" width="214" height="80" rx="4"/>
      <text class="fl-b" x="121" y="159" text-anchor="middle">2.1 Contrastive</text>
      <text class="fs" x="121" y="178" text-anchor="middle">SimCLR · InfoNCE</text>
      <text class="fs" x="121" y="196" text-anchor="middle">Push negatives apart</text>

      <rect class="n-hi" x="241" y="136" width="214" height="80" rx="4"/>
      <text class="fl-b" x="348" y="159" text-anchor="middle">2.2 Asymmetry + EMA</text>
      <text class="fs" x="348" y="178" text-anchor="middle">BYOL · DINO / DINOv2</text>
      <text class="fs" x="348" y="196" text-anchor="middle">Reused by I/V-JEPA</text>

      <rect class="n-gr" x="468" y="136" width="214" height="80" rx="4"/>
      <text class="fl-b" x="575" y="159" text-anchor="middle">2.3 Explicit stats</text>
      <text class="fs" x="575" y="178" text-anchor="middle">VICReg (var + cov)</text>
      <text class="fs" x="575" y="196" text-anchor="middle">Reused by PLDM → LeJEPA</text>

      <rect class="n-rd" x="695" y="136" width="211" height="80" rx="4"/>
      <text class="fl-b" x="800" y="159" text-anchor="middle">2.4 Pixel masking</text>
      <text class="fs" x="800" y="178" text-anchor="middle">MAE (75% masked)</text>
      <text class="fs" x="800" y="196" text-anchor="middle">No collapse, keeps noise</text>
    </svg>
  </div>
  <figcaption><b>Figure 2. Part 2 big picture: the collapse trap and four SSL families.</b> Every latent world model in Parts 4–7 selects one of these anti-collapse families—or an explicit Gaussian distribution matcher (SIGReg, Part 4.4)—and that choice directly dictates how well downstream planning works.</figcaption>
</figure>

<p>Before diving into the four families, look at how Assran et al. (I-JEPA, Fig. 2) unify the entire landscape of self-supervised architectures in three templates:</p>

<figure class="wide paper-fig" id="fig-paper-ssl-families">
  <div class="paper-canvas">
    <img src="assets/latent-wm/01-ssl-three-families.png" alt="Three families of self-supervised learning: Joint-Embedding Architecture, Generative Architecture, and JEPA" loading="lazy"/>
  </div>
  <figcaption><b>Figure 3. The three architectural templates of self-supervised learning.</b> Every model in Parts 2–6 is an instance of panel (a), (b), or (c). <span class="fig-credit">Source: Assran et al., I-JEPA, CVPR 2023, Fig. 2 (p. 2), arXiv:2301.08243.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>(a) Joint-Embedding Architecture (JEA):</b> Two encoders process two views $x, y$ of the same image and minimize an energy $D(s_x, s_y)$ directly between their embeddings. Used by SimCLR, BYOL, VICReg, and DINO. Because $D(s_x, s_y) = 0$ whenever both encoders emit a constant vector, JEAs require explicit anti-collapse machinery and hand-crafted data augmentations.</li>
  <li><b>(b) Generative Architecture:</b> An encoder compresses $x$, and a decoder conditioned on an extra variable $z$ (e.g., mask positions or a stochastic latent) reconstructs $y$ itself in raw pixel/token space, minimizing $D(\hat{y}, y)$. Used by MAE, VAEs, Dreamer, and video generators. Collapse is impossible—you cannot reconstruct pixels from a constant—but the decoder wastes capacity predicting unpredictable micro-details.</li>
  <li><b>(c) Joint-Embedding Predictive Architecture (JEPA):</b> A predictor maps the context representation $s_x$ plus a conditioning variable $z$ (mask positions in vision SSL, or robot actions in world models) to a predicted representation $\hat{s}_y$, scored via $D(\hat{s}_y, s_y)$ <i>purely in representation space</i>. Unpredictable pixel detail can be discarded while avoiding hand-made color/crop augmentations.</li>
</ol>

<h3>2.1 Contrastive learning: SimCLR and InfoNCE</h3>
<p class="role-note"><b>Role in the big picture:</b> Solves collapse by brute force—every other image in the minibatch acts as a repulsive negative force pushing embeddings apart. The InfoNCE template later reappears in temporal-distance planners (TD-JEPA) and contrastive robot RL.</p>

<figure class="paper-fig" id="fig-paper-simclr">
  <div class="paper-canvas">
    <img src="assets/latent-wm/02-simclr-framework.png" alt="SimCLR contrastive learning architecture showing two augmentations, encoder f, projection head g, and agreement maximization" loading="lazy"/>
  </div>
  <figcaption><b>Figure 4. SimCLR architecture.</b> Notice the crucial split between the representation $h$ kept for downstream tasks and the projected vector $z = g(h)$ where the contrastive loss actually acts. <span class="fig-credit">Source: Chen et al., SimCLR, ICML 2020, Fig. 2 (p. 2), arXiv:2002.05709.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>Random augmentation pair ($t, t' \sim \mathcal{T}$):</b> Starting from one unlabeled image $x$, sample two aggressive augmentations (random resized crop, strong color jitter, Gaussian blur) to produce a positive pair $(\tilde{x}_i, \tilde{x}_j)$. SimCLR showed that composing crop + color distortion is essential—otherwise the encoder cheats by matching color histograms.</li>
  <li><b>Base encoder $f(\cdot)$:</b> A ResNet maps each view to representation vectors $h_i = f(\tilde{x}_i)$ and $h_j = f(\tilde{x}_j)$. This is the feature layer you actually keep after pretraining.</li>
  <li><b>Nonlinear projection head $g(\cdot)$:</b> A small 2-layer MLP maps $h_i \to z_i = g(h_i)$ before applying the loss, and is <i>thrown away</i> after training. Why? Because the contrastive loss forces $z_i$ to become completely invariant to color and crop—throwing away information useful downstream—while $h_i$ retains much richer geometric and color structure (+10% ImageNet top-1 vs. applying the loss directly on $h$).</li>
  <li><b>Maximize agreement via NT-Xent / InfoNCE:</b> For a batch of $N$ images ($2N$ augmented views), treat the other $2N - 2$ views as negatives and minimize the temperature-scaled cross-entropy loss:</li>
</ol>

$$\ell(i, j) = -\log \frac{\exp\!\left(\operatorname{sim}(z_i, z_j)/\tau\right)}{\sum_{k \neq i}^{2N} \exp\!\left(\operatorname{sim}(z_i, z_k)/\tau\right)}, \qquad \operatorname{sim}(u, v) = \frac{u^\top v}{\|u\|\,\|v\|}$$

<p><b>Reading the equation intuitively:</b> This is simply a $(2N-1)$-way classification problem asking: <i>"Given view $i$, pick its twin $j$ out of $2N-2$ distractors."</i> The numerator pulls positive twins together; the denominator pushes all other batch items apart, making a constant vector impossible (if every $z_k = c$, every similarity equals $1$ and the loss stays stuck at $\log(2N-1)$). The temperature $\tau$ (typically $0.1$–$0.5$) controls hardness: smaller $\tau$ focuses gradients sharply on the <i>hardest negatives</i>—distinct images whose embeddings are dangerously close.</p>

<p><b>Why robotics moves past SimCLR:</b> SimCLR hits <b>76.5%</b> ImageNet linear top-1 with ResNet-50 ($4\times$), but pays two steep prices for embodied AI: (1) it needs huge batches ($4096$–$8192$) to supply hard negatives, and (2) heavy color/crop augmentations destroy task-critical signals in robotics (cropping out a gripper or jittering a red vs. blue target block ruins manipulation).</p>

<h3>2.2 Non-contrastive asymmetry + EMA: BYOL and DINO / DINOv2</h3>
<p class="role-note"><b>Role in the big picture:</b> Eliminates negative pairs entirely by coupling an asymmetric online predictor with a stop-gradient EMA target network. I-JEPA, V-JEPA, and V-JEPA 2 directly reuse BYOL's online/EMA blueprint, while DINO-WM and UniVLA directly use frozen DINOv2 patch tokens as their world-model state.</p>

<figure class="wide paper-fig" id="fig-paper-byol">
  <div class="paper-canvas">
    <img src="assets/latent-wm/03-byol-arch.png" alt="BYOL architecture showing blue online branch with encoder, projector, predictor and red target branch with EMA and stop-gradient" loading="lazy"/>
  </div>
  <figcaption><b>Figure 5. BYOL architecture.</b> The blue online branch carries one extra module—predictor $q_\theta$—that the pink EMA target branch lacks. That structural asymmetry plus stop-gradient (<code>sg</code>) prevents collapse without a single negative pair. <span class="fig-credit">Source: Grill et al., BYOL, NeurIPS 2020, Fig. 2 (p. 4), arXiv:2006.07733.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>Two views ($v, v'$):</b> Apply augmentations $t, t'$ to input image $x$.</li>
  <li><b>Online branch (top, blue):</b> Passes $v$ through encoder $f_\theta \to y_\theta$, projector $g_\theta \to z_\theta$, and an extra <b>predictor MLP</b> $q_\theta(z_\theta)$. Gradients update $\theta$ directly.</li>
  <li><b>Target branch (bottom, pink):</b> Passes $v'$ through an identical encoder $f_\xi \to y'_\xi$ and projector $g_\xi \to z'_\xi$—with <b>no predictor</b> and a hard <b>stop-gradient</b> ($\operatorname{sg}$).</li>
  <li><b>Normalized MSE loss &amp; EMA update:</b> The loss matches $\ell_2$-normalized online predictions against target projections, while target weights $\xi$ trail $\theta$ slowly via an exponential moving average (decay $\tau \approx 0.996 \to 1.0$):</li>
</ol>

$$\mathcal{L}_{\text{BYOL}} = \left\| \frac{q_\theta(z_\theta)}{\|q_\theta(z_\theta)\|_2} - \operatorname{sg}\!\left(\frac{z'_\xi}{\|z'_\xi\|_2}\right) \right\|_2^2, \qquad \xi \leftarrow \tau \xi + (1 - \tau)\theta$$

<p><b>Why doesn't BYOL collapse?</b> Suppose $q_\theta$ reaches its Bayes-optimal predictor $q^*(z_\theta) = \mathbb{E}[z'_\xi \mid z_\theta]$. Then the gradient pushing $\theta$ actually decreases the <i>conditional variance</i> $\operatorname{Var}(z'_\xi \mid z_\theta)$ rather than pushing all outputs toward a constant—and because the slowly moving EMA teacher provides a moving target with non-zero variance, the online network iteratively distills slightly better features into the teacher and beats its own previous self (reaching <b>74.3%</b> ImageNet linear top-1 on ResNet-50 with zero negatives). Remove either the predictor $q_\theta$ or the stop-gradient, and BYOL collapses immediately.</p>

<p><b>DINO and DINOv2</b> <a href="#ref-3">[3]</a> <a href="#ref-4">[4]</a> adapt this exact student–teacher EMA template to Vision Transformers using <b>self-distillation</b> over soft $K$-dimensional probability distributions instead of MSE:</p>

<figure class="wide paper-fig" id="fig-paper-dino">
  <div class="paper-canvas">
    <div class="paper-pair">
      <div class="paper-sub">
        <img src="assets/latent-wm/05-dino-self-distill.png" alt="DINO self-distillation architecture with student, EMA teacher, centering, sharpening, stop-grad, and cross-entropy loss" loading="lazy"/>
        <div class="sub-cap">(a) DINO self-distillation (ICCV 2021, Fig. 2)</div>
      </div>
      <div class="paper-sub">
        <img src="assets/latent-wm/06-dinov2-patch-pca.webp" alt="DINOv2 PCA visualization of patch features showing consistent object part segmentation across eagles, airplanes, elephants, horses, and vehicles" loading="lazy"/>
        <div class="sub-cap">(b) DINOv2 patch-token PCA across object parts (TMLR 2024, Fig. 1)</div>
      </div>
    </div>
  </div>
  <figcaption><b>Figure 6. DINO self-distillation and why DINOv2 patch tokens dominate robotic world models.</b> (a) Teacher centering prevents one dimension from dominating, while sharp teacher softmax ($\tau_t \ll \tau_s$) prevents uniform collapse. (b) Mapping the top-3 PCA components of DINOv2 patch tokens to RGB reveals zero-shot semantic part correspondence across wildly different objects and drawings. <span class="fig-credit">Sources: Caron et al., DINO, ICCV 2021, Fig. 2 (arXiv:2104.14294); Oquab et al., DINOv2, TMLR 2024, Fig. 1 (arXiv:2304.07193).</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>Multi-crop views ($x_1, x_2$):</b> In panel (a), the student $g_{\theta_s}$ sees both global and small local crops, while the EMA teacher $g_{\theta_t}$ sees only global views—forcing the student to infer global semantics from local object parts.</li>
  <li><b>Two opposing anti-collapse forces on the teacher:</b> Before softmax, DINO subtracts a running batch mean $c \leftarrow m c + (1 - m)\bar{z}_t$ (<b>centering</b>, which prevents one feature dimension from swallowing all probability mass), then divides by a low temperature $\tau_t \ll \tau_s$ (<b>sharpening</b>, which prevents the output from flattening to a uniform distribution).</li>
  <li><b>Cross-entropy loss:</b> Minimize $\mathcal{L}_{\text{DINO}} = -\sum_k p_2^{(k)} \log p_1^{(k)}$ with stop-gradient on teacher probabilities $p_2$. DINOv2 scales this recipe with patch-level masked distillation (iBOT) on the curated <b>LVD-142M</b> dataset.</li>
  <li><b>Why robotics cares so much about panel (b):</b> Look at the RGB PCA maps in panel (b)—eagle wings and airplane wings receive the same green/cyan colors; elephant trunks, horse necks, and even a child's hand-drawn sketch of a horse align in feature space with zero segmentation labels. When DINO-WM (Part 5) or UniVLA (Part 6) needs to track where a robot hand touches a rope or a T-block, these dense patch tokens already encode 3D-consistent object parts out of the box.</li>
</ol>

<h3>2.3 Explicit statistical regularization: VICReg</h3>
<p class="role-note"><b>Role in the big picture:</b> Drops EMA, stop-gradient, and negatives altogether by writing anti-collapse directly into the loss function. Its variance + covariance terms become the exact training scaffold for PLDM (Part 5), C-JEPA, and the direct mathematical ancestor of LeJEPA's SIGReg (Part 4.4).</p>

<figure class="wide paper-fig" id="fig-paper-vicreg">
  <div class="paper-canvas">
    <img src="assets/latent-wm/04-vicreg-arch.png" alt="VICReg architecture showing two branches with encoders f, expanders h, and explicit variance v(Z), covariance c(Z), and invariance s(Z, Z') losses" loading="lazy"/>
  </div>
  <figcaption><b>Figure 7. VICReg architecture.</b> Notice that the two branches $f_\theta, h_\phi$ and $f'_{\theta'}, h'_{\phi'}$ do not even need to share weights—meaning VICReg works symmetrically across modalities or asymmetric action-conditioned branches with zero EMA heuristics. <span class="fig-credit">Source: Bardes, Ponce &amp; LeCun, VICReg, ICLR 2022, Fig. 1 (p. 2), arXiv:2105.04906.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>Batches of views ($X, X'$):</b> Random transformations $t, t' \sim \mathcal{T}$ produce two batches from image batch $I$.</li>
  <li><b>Encoders ($f_\theta, f'_{\theta'}$) and Expanders ($h_\phi, h'_{\phi'}$):</b> Encoders produce representations $Y, Y'$, which wide MLP expanders map into high-dimensional embeddings $Z, Z' \in \mathbb{R}^{B \times D}$ (e.g., $D = 8192$) where the statistical regularizers act.</li>
  <li><b>Three explicit loss terms (Variance, Invariance, Covariance):</b></li>
</ol>

$$\mathcal{L}_{\text{VICReg}}(Z, Z') = \lambda \underbrace{\frac{1}{B}\sum_{i=1}^B \|z_i - z'_i\|_2^2}_{\text{Invariance } s(Z,Z')} + \mu \Big(\underbrace{v(Z) + v(Z')}_{\text{Variance hinge}}\Big) + \nu \Big(\underbrace{c(Z) + c(Z')}_{\text{Covariance penalty}}\Big)$$

$$v(Z) = \frac{1}{D}\sum_{j=1}^D \max\!\Big(0,\; 1 - \sqrt{\operatorname{Var}(Z_{:,j}) + \epsilon}\Big), \qquad c(Z) = \frac{1}{D}\sum_{j \neq k} \big[\operatorname{Cov}(Z)_{j,k}\big]^2$$

<p><b>Unpacking each term in plain English:</b></p>
<ul>
  <li><b>Invariance $s(Z, Z')$</b> pulls matching views together (the actual learning signal).</li>
  <li><b>Variance $v(Z)$</b> is a hinge on every coordinate's batch standard deviation: if any axis $j$ drops below $1.0$, $v(Z)$ pushes embeddings apart along that axis—making <b>complete collapse mathematically impossible</b>.</li>
  <li><b>Covariance $c(Z)$</b> drives every off-diagonal entry of the $D \times D$ batch covariance matrix to zero—forcing different coordinates to carry non-redundant information and killing <b>dimensional collapse</b>.</li>
</ul>
<p><b>The remaining catch:</b> VICReg needs three loss weights ($\lambda, \mu, \nu$) that can fight each other—and when PLDM later adds dynamics and inverse-dynamics losses on top of VICReg, the hyperparameter count balloons to six. Solving that exact brittleness is what drives LeJEPA and LeWorldModel in Part 4.</p>

<h3>2.4 Reconstructive masking: Masked Autoencoders (MAE)</h3>
<p class="role-note"><b>Role in the big picture:</b> Proves you can drop hand-crafted color/crop augmentations entirely by masking 75% of image patches—giving I-JEPA and V-JEPA their exact masking paradigm, while serving as the strongest pixel-prediction baseline that JEPA must beat.</p>

<figure class="paper-fig" id="fig-paper-mae">
  <div class="paper-canvas">
    <img src="assets/latent-wm/07-mae-arch.png" alt="MAE architecture showing 75% masked flamingo image, ViT encoder on visible patches only, mask tokens inserted, lightweight decoder reconstructing full pixels" loading="lazy"/>
  </div>
  <figcaption><b>Figure 8. Masked Autoencoder (MAE) asymmetric architecture.</b> Because the heavy ViT encoder only processes the visible 25% of patches, pretraining speeds up by $3\times$ or more—but the decoder still spends its capacity reconstructing pixel textures. <span class="fig-credit">Source: He et al., Masked Autoencoders, CVPR 2022, Fig. 1 (p. 1), arXiv:2111.06377.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>Aggressive random masking (75%):</b> Split the input flamingo image into non-overlapping patches and drop 75% of them. Because images have high spatial redundancy, lower ratios (e.g., 15% as in BERT) let the network trivially copy neighboring pixels without understanding object geometry.</li>
  <li><b>Encoder on visible patches only:</b> The large ViT encoder runs <i>exclusively</i> on the remaining 25% visible tokens (cyan blocks), cutting compute and memory by $>3\times$.</li>
  <li><b>Insert mask tokens + lightweight decoder:</b> After the encoder, shared learnable grey mask tokens (with positional embeddings) are inserted at all missing positions and passed through a small decoder to reconstruct every masked patch in raw pixel space ($\mathcal{L}_{\text{MAE}} = \frac{1}{|M|}\sum_{i \in M} \|\hat{p}_i - p_i\|_2^2$). The decoder is discarded after pretraining.</li>
</ol>

<p><b>Why MAE sets up Part 4 (JEPA):</b> MAE never collapses and needs zero color jitter. Yet because pixel MSE rewards reconstructing exact feather lighting and background grass blades, MAE's <i>frozen</i> features lag badly behind semantic methods (it relies heavily on full end-to-end fine-tuning). Replace MAE's pixel target on the right side of Figure 8 with <b>learned EMA features</b>, and you get I-JEPA and V-JEPA.</p>

<figure class="wide" id="tbl-ssl">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr>
          <th>SSL family</th>
          <th>Key papers</th>
          <th>Training signal</th>
          <th>Anti-collapse mechanism</th>
          <th>Needs hand aug.?</th>
          <th>Where it reappears later</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="row-key">Contrastive</td>
          <td>CPC, SimCLR</td>
          <td>InfoNCE: positives close, negatives far</td>
          <td>Large-batch negatives</td>
          <td>Yes (strong)</td>
          <td>Contrastive robot RL, TD-JEPA negatives</td>
        </tr>
        <tr>
          <td class="row-key cell-hi">EMA asymmetry</td>
          <td>BYOL, DINO, DINOv2</td>
          <td>Match EMA target via predictor / soft logits</td>
          <td>Asymmetry + EMA + <code>sg</code> (+ centering)</td>
          <td>Yes (multi-crop)</td>
          <td class="cell-hi">I-JEPA, V-JEPA, V-JEPA 2, DINO-WM, UniVLA</td>
        </tr>
        <tr>
          <td class="row-key">Explicit stats</td>
          <td>VICReg</td>
          <td>Invariance + variance + covariance</td>
          <td>Std hinge + off-diag cov penalty</td>
          <td>Yes</td>
          <td>PLDM, C-JEPA, VJ-VCR, ancestor of SIGReg</td>
        </tr>
        <tr>
          <td class="row-key">Distribution match</td>
          <td>LeJEPA</td>
          <td>Prediction + 1D Gaussianity test</td>
          <td>SIGReg (isotropic Gaussian)</td>
          <td>Views / masking</td>
          <td class="cell-hi">LeWM and 2026 LeWM-based planners</td>
        </tr>
        <tr>
          <td class="row-key">Reconstructive</td>
          <td>MAE</td>
          <td>MSE on 75% masked pixels</td>
          <td>Pixel decoder (no collapse)</td>
          <td class="cell-gr">No (masking)</td>
          <td>Dreamer decoders, NWM, video WMs</td>
        </tr>
        <tr>
          <td class="row-key cell-hi">Predictive (JEPA)</td>
          <td>I-JEPA, V-JEPA</td>
          <td>Predict masked target-block features</td>
          <td>EMA target + block masking</td>
          <td class="cell-gr">No (masking)</td>
          <td class="cell-hi">All latent world models (Parts 4–7)</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 1. Complete summary of SSL families powering modern world models.</b> Notice the clean trajectory: dropping hand-crafted augmentations (via masking) while dropping pixel decoders (via feature targets) leads directly to JEPA.</figcaption>
</figure>
</section>

<!-- ==================== PART 3: CLASSIC LATENT WORLD MODELS ==================== -->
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

<p><b>Big picture for Part 3:</b> Part 2 gave us static encodings $z_t = f_\theta(o_t)$. A <b>world model</b> adds time and action: given current latent $z_t$ and action $a_t$, a dynamics predictor imagines $\hat{z}_{t+1} = g_\phi(z_t, a_t)$—rolling out $H$ imagined steps inside the model before the robot ever moves. Keep four design questions in mind for every architecture below: (1) <i>What is $z$?</i> (continuous vector, discrete categorical grid, VQ tokens, or foundation patch grid), (2) <i>What anchors $z$ against collapse?</i> (pixel decoder, reward/value, or SSL), (3) <i>Deterministic or stochastic dynamics?</i>, and (4) <i>How are actions chosen?</i> (online MPC search vs. policy trained inside imagination).</p>

<figure class="wide" id="fig-part3-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 226" role="img" aria-label="Part 3 big picture: generic world-model loop and the reward-free PushT performance cliff">
      <rect class="n-pn" x="14" y="14" width="516" height="198" rx="4"/>
      <text class="fl-b" x="272" y="36" text-anchor="middle">(a) Generic latent world-model loop (Sections 3.1–3.4)</text>

      <rect class="n-gr" x="30" y="64" width="76" height="40" rx="4"/>
      <text class="fl" x="68" y="88" text-anchor="middle">Frame <tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <line class="edge" x1="106" y1="84" x2="132" y2="84" marker-end="url(#arr)"/>

      <rect class="n-bl" x="132" y="64" width="84" height="40" rx="4"/>
      <text class="fl-b" x="174" y="88" text-anchor="middle">Enc <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan> → <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <line class="edge" x1="216" y1="84" x2="246" y2="84" marker-end="url(#arr)"/>

      <rect class="n-hi" x="246" y="64" width="128" height="40" rx="4"/>
      <text class="fl-b" x="310" y="88" text-anchor="middle">Dyn <tspan class="fm">g</tspan><tspan font-size="8.5" dy="2">φ</tspan>(<tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">t</tspan>, <tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">t</tspan>)</text>
      <line class="edge" x1="374" y1="84" x2="404" y2="84" marker-end="url(#arr)"/>

      <rect class="n-hi" x="404" y="64" width="110" height="40" rx="4"/>
      <text class="fl-b" x="459" y="81" text-anchor="middle">Rollout</text>
      <text class="fs" x="459" y="96" text-anchor="middle"><tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">t+1..t+H</tspan></text>

      <path class="edge-hi" d="M459,64 V46 H310 V64" marker-end="url(#arr-hi)"/>

      <rect class="n-op" x="128" y="138" width="142" height="54" rx="4"/>
      <text class="fl" x="199" y="160" text-anchor="middle">Optional decoder</text>
      <text class="fs" x="199" y="178" text-anchor="middle"><tspan class="fm">ô</tspan> = <tspan class="fm">d</tspan>(<tspan class="fm">z</tspan>) (Dreamer/IRIS)</text>
      <line class="edge-dash" x1="174" y1="104" x2="174" y2="138" marker-end="url(#arr-g)"/>

      <rect class="n-wh" x="292" y="138" width="222" height="54" rx="4"/>
      <text class="fl-b" x="403" y="160" text-anchor="middle">Two ways to score rollouts</text>
      <text class="fs" x="403" y="178" text-anchor="middle">RL reward/value vs. −‖<tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">H</tspan> − <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">g</tspan>‖</text>
      <line class="edge" x1="459" y1="104" x2="459" y2="138" marker-end="url(#arr)"/>

      <rect class="n-pn" x="546" y="14" width="360" height="198" rx="4"/>
      <text class="fl-b" x="726" y="36" text-anchor="middle">(b) Reward-free PushT (DINO-WM Table 1)</text>
      <line class="edge" x1="636" y1="54" x2="636" y2="180"/>
      <text class="fs" x="636" y="196" text-anchor="middle">0.0</text>
      <text class="fs" x="752" y="196" text-anchor="middle">0.5</text>
      <text class="fs" x="868" y="196" text-anchor="middle">1.0</text>

      <text class="fl" x="628" y="74" text-anchor="end">TD-MPC2</text>
      <rect class="n-rd" x="636" y="59" width="4" height="22" rx="1"/>
      <text class="fs" x="648" y="74" fill="#B04A45" font-weight="600">0.00 (no reward anchor)</text>

      <text class="fl" x="628" y="108" text-anchor="end">DreamerV3</text>
      <rect class="n-bl" x="636" y="93" width="69" height="22" rx="2"/>
      <text class="fs" x="713" y="108">0.30 (pixel blur)</text>

      <text class="fl" x="628" y="142" text-anchor="end">IRIS</text>
      <rect class="n-bl" x="636" y="127" width="74" height="22" rx="2"/>
      <text class="fs" x="718" y="142">0.32 (VQ tokens)</text>

      <text class="fl-b" x="628" y="176" text-anchor="end">DINO-WM</text>
      <rect class="n-hi" x="636" y="161" width="208" height="22" rx="2"/>
      <text class="fl-b" x="852" y="176" fill="#C46A00">0.90</text>
    </svg>
  </div>
  <figcaption><b>Figure 9. Part 3 big picture: the classic world-model loop and why removing rewards breaks classic RL world models.</b> Classic world models anchor $z_t$ with either pixel reconstruction (DreamerV3, IRIS) or task rewards (MuZero, TD-MPC2). Strip rewards away on PushT (DINO-WM Table 1), and TD-MPC2 collapses completely to 0.00 while DreamerV3 stalls at 0.30.</figcaption>
</figure>

<h3>3.1 World Models (2018) and PlaNet's RSSM (2019)</h3>
<p class="role-note"><b>Role in the big picture:</b> Establishes the encode → imagine → act blueprint and solves how to combine long-horizon deterministic memory with stochastic future uncertainty inside a single recurrent state.</p>

<p><b>World Models</b> (Ha &amp; Schmidhuber, 2018) <a href="#ref-6">[6]</a> introduced the clean three-module template <b>V + M + C</b> that every paper since has refined:</p>

<figure class="paper-fig" id="fig-paper-wm2018">
  <div class="paper-canvas">
    <img src="assets/latent-wm/08-world-models-2018.png" alt="World Models V + M + C architecture: VAE compresses observation to z, MDN-RNN outputs hidden state h, tiny controller C picks action" loading="lazy"/>
  </div>
  <figcaption><b>Figure 10. Ha &amp; Schmidhuber's V + M + C architecture.</b> The blue dashed box is the world model: a spatial VAE (V) plus a temporal MDN-RNN (M). A tiny linear controller (C) can even be trained entirely inside M's hallucinated dreams. <span class="fig-credit">Source: Ha &amp; Schmidhuber, World Models, 2018, Fig. 8 (p. 3), arXiv:1803.10122.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>Vision model $V$ (VAE):</b> Compresses each raw game frame (CarRacing, VizDoom) into a tiny $32$-d latent vector $z_t$ via pixel reconstruction.</li>
  <li><b>Memory model $M$ (MDN-RNN):</b> An LSTM with a Mixture Density Network output predicts a <i>probability distribution</i> $P(z_{t+1} \mid a_t, z_t, h_t)$ over next latents, maintaining temporal memory in hidden state $h_t$.</li>
  <li><b>Controller $C$:</b> A tiny single-layer linear controller $a_t = W_c [z_t, h_t] + b_c$ (only ~867 parameters!) optimized with CMA-ES evolution—famously able to train entirely inside $M$'s hallucinated dream environment and transfer back to the real VizDoom game.</li>
</ol>

<p><b>Limitation of V+M+C:</b> Training $V$ independently of $M$ means the VAE wastes capacity reconstructing static background details that dynamics never care about. <b>PlaNet</b> (Hafner et al., ICML 2019) <a href="#ref-7">[7]</a> fixed this by training representation and dynamics jointly inside the <b>Recurrent State-Space Model (RSSM)</b>:</p>

<figure class="wide paper-fig" id="fig-paper-rssm">
  <div class="paper-canvas">
    <img src="assets/latent-wm/09-planet-rssm.png" alt="PlaNet Figure 2 comparing (a) deterministic RNN, (b) stochastic SSM, and (c) hybrid Recurrent State-Space Model RSSM" loading="lazy"/>
  </div>
  <figcaption><b>Figure 11. Why the RSSM splits state into deterministic memory $h_t$ and stochastic latent $s_t$.</b> Solid lines show the generative prior (used when dreaming without observations); dashed lines show the inference posterior (used when real frames $o_t$ are observed). <span class="fig-credit">Source: Hafner et al., PlaNet, ICML 2019, Fig. 2 (p. 4), arXiv:1811.04551.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>(a) Purely deterministic RNN:</b> Easy to propagate information across many steps via $h_1 \to h_2 \to h_3$, but cannot represent multiple branching futures (e.g., whether an enemy fires left or right).</li>
  <li><b>(b) Purely stochastic SSM:</b> Captures uncertainty at every step $s_1 \to s_2 \to s_3$, but random sampling noise corrupts long-term memory across steps.</li>
  <li><b>(c) Hybrid RSSM:</b> Pairs a deterministic recurrent backbone $h_t = f_\phi(h_{t-1}, s_{t-1}, a_{t-1})$ (squares) with a stochastic state $s_t$ (circles). During training with real frames, the encoder infers the <b>posterior</b> $q_\phi(s_t \mid h_t, o_t)$ (dashed arrow from $o_2$); during planning/dreaming without future frames ($t=3$), the model rolls forward using only the <b>prior</b> $p_\phi(\hat{s}_t \mid h_t)$ (solid arrow).</li>
</ol>

$$\mathcal{L}_{\text{ELBO}} = \sum_{t=1}^T \Big(\underbrace{-\mathbb{E}_{q}\big[\log p_\phi(o_t \mid h_t, s_t) + \log p_\phi(r_t \mid h_t, s_t)\big]}_{\text{Pixel & reward reconstruction}} + \underbrace{\operatorname{KL}\!\big(q_\phi(s_t \mid h_t, o_t) \,\|\, p_\phi(s_t \mid h_t)\big)}_{\text{Force imagined prior to match real posterior}}\Big)$$

<p>At test time, PlaNet selects actions via online <b>CEM planning</b> ($H=12$, $I=10$ iterations, $J=1000$ candidates, $K=100$ elites)—the exact planner later inherited by DINO-WM, V-JEPA 2-AC, and LeWorldModel.</p>

<h3>3.2 Dreamer and DreamerV3: learning behavior in imagination</h3>
<p class="role-note"><b>Role in the big picture:</b> Replaces expensive online CEM search with an actor-critic policy trained entirely inside imagined latent trajectories—representing the pinnacle of pixel-anchored latent world models.</p>

<p><b>Dreamer</b> (Hafner et al., ICLR 2020) <a href="#ref-8">[8]</a> realized that because RSSM rollouts are differentiable, you do not have to run slow CEM search at every timestep. Instead, start from encoded replay states, roll out $H$ steps purely in imagination with no pixel decoding, predict rewards and values at every imagined state, and backpropagate analytic gradients of expected return straight through the learned dynamics into the actor. <b>DreamerV3</b> (Hafner et al., <i>Nature</i> 2025) <a href="#ref-9">[9]</a> perfected this architecture so a <i>single fixed hyperparameter configuration</i> solves over 150 diverse tasks—including collecting diamonds in Minecraft from scratch without human demonstrations:</p>

<figure class="wide paper-fig" id="fig-paper-dreamerv3">
  <div class="paper-canvas">
    <img src="assets/latent-wm/11-dreamerv3-arch.png" alt="DreamerV3 Figure 3 showing (a) World Model Learning with discrete categorical grid z and blurry reconstructions and (b) Actor-Critic Learning purely in imagination" loading="lazy"/>
  </div>
  <figcaption><b>Figure 12. DreamerV3: world-model learning vs. actor-critic learning in imagination.</b> Look closely at panel (a): $z_t$ is a grid of 32 categorical one-hot vectors (sampled via straight-through gradients), and the purple decoder outputs blurry reconstructions $\hat{x}_t$. In panel (b), only the initial observation $x_1$ is encoded; every subsequent state, reward $r_t$, value $v_t$, and action $a_t$ is imagined with zero pixel rendering. <span class="fig-credit">Source: Hafner et al., DreamerV3, Nature 2025, Fig. 3 (p. 3), arXiv:2301.04104.</span></figcaption>
</figure>

<p><b>Why one config works across 150+ tasks (DreamerV3's exact objective &amp; six robustness tricks):</b></p>

$$\mathcal{L}_{\text{DreamerV3}} = \beta_{\text{pred}}\mathcal{L}_{\text{pred}} + \beta_{\text{dyn}}\underbrace{\max\!\Big(1,\; \operatorname{KL}\big[\operatorname{sg}(q_\phi) \,\|\, p_\phi\big]\Big)}_{\text{Dynamics loss (train prior)}} + \beta_{\text{rep}}\underbrace{\max\!\Big(1,\; \operatorname{KL}\big[q_\phi \,\|\, \operatorname{sg}(p_\phi)\big]\Big)}_{\text{Representation loss (regularize encoder)}}$$

<ul>
  <li><b>Asymmetric KL balancing ($\beta_{\text{pred}}=1,\; \beta_{\text{dyn}}=1,\; \beta_{\text{rep}}=0.1$):</b> Splitting KL with stop-gradients forces the dynamics prior $p_\phi$ to work $10\times$ harder to predict the encoder $q_\phi$, rather than letting the encoder collapse to trivial constant latents just to make the prior's job easy.</li>
  <li><b>Free bits ($\max(1, \operatorname{KL})$):</b> Once KL drops below $1\text{ nat} \approx 1.44\text{ bits}$, its gradient turns off—preventing the model from over-squeezing latent capacity once dynamics are already predictable.</li>
  <li><b>1% uniform mixture:</b> Mixing $1\%$ uniform probability into every categorical distribution guarantees no logit ever hits exact $0$, eliminating exploding KL spikes.</li>
  <li><b><code>symlog</code> / <code>symexp</code> predictions:</b> Compressing observations and rewards via $\operatorname{symlog}(x) = \operatorname{sign}(x)\ln(|x|+1)$ tames wildly different reward scales across Atari, DMC, and Minecraft without domain tuning.</li>
  <li><b>Categorical two-hot critic &amp; percentile return normalization:</b> The critic predicts a discrete distribution over exponentially spaced bins (decoupling gradient magnitude from reward scale), while actor advantages are normalized by the $5\text{th}$–$95\text{th}$ return percentile so one entropy coefficient works everywhere.</li>
</ul>

<p><b>Where DreamerV3 still hits a wall:</b> Look at the blurry reconstructed Minecraft trees $\hat{x}_1, \hat{x}_2, \hat{x}_3$ in Figure 12(a). Because DreamerV3 relies on a pixel decoder to anchor $z_t$, fine contact geometry blurs out—explaining why reward-free PushT stalls at <b>0.30</b> in Figure 9(b) and Table 2 below.</p>

<h3>3.3 Value-equivalent decoder-free models: MuZero and TD-MPC2</h3>
<p class="role-note"><b>Role in the big picture:</b> Proves you can throw away the pixel decoder completely if task rewards and values tell $z_t$ what to preserve—and exposes the exact reward-free collapse cliff that forces robotics toward JEPA.</p>

<p><b>MuZero</b> (Schrittwieser et al., <i>Nature</i> 2020) <a href="#ref-10">[10]</a> discarded pixel reconstruction altogether and introduced <b>value equivalence</b>: the latent state $s^k$ never needs to reconstruct the Go board or Atari frame; it only needs to predict the right policy $p^k$, value $v^k$, and immediate reward $r^k$.</p>

<figure class="wide paper-fig" id="fig-paper-muzero">
  <div class="paper-canvas">
    <img src="assets/latent-wm/12-muzero-pipeline.png" alt="MuZero Figure 1 showing (A) latent MCTS with h, g, f, (B) acting in environment, and (C) K-step unrolled value-equivalent training" loading="lazy"/>
  </div>
  <figcaption><b>Figure 13. MuZero's value-equivalent latent world model.</b> (A) Representation $h$ encodes the board into root latent $s^0$; dynamics $g$ steps $(s^{k-1}, a^k) \to (r^k, s^k)$; prediction $f$ emits $(p^k, v^k)$ for MCTS. (B) MCTS visit counts pick actions in the real world. (C) Training unrolls $g$ for $K$ steps and backpropagates only reward, value, and policy losses—zero pixel reconstruction. <span class="fig-credit">Source: Schrittwieser et al., MuZero, Nature 2020, Fig. 1 (p. 3), arXiv:1911.08265.</span></figcaption>
</figure>

<p><b>TD-MPC2</b> (Hansen et al., ICLR 2024) <a href="#ref-11">[11]</a> brought this decoder-free philosophy to continuous robotic control—solving <b>104 tasks</b> with one hyperparameter set (including a single 317M-parameter agent across 80 tasks)—by adding one crucial JEPA-like ingredient: <b>joint-embedding temporal consistency</b>.</p>

<figure class="paper-fig" id="fig-paper-tdmpc2">
  <div class="paper-canvas">
    <img src="assets/latent-wm/13-tdmpc2-arch.png" alt="TD-MPC2 Figure 3 showing encoder projecting frames to SimNorm simplex grid z, latent dynamics transition, and policy/reward/Q heads" loading="lazy"/>
  </div>
  <figcaption><b>Figure 14. TD-MPC2 decoder-free continuous world model.</b> Each observation $s_t$ maps through <code>enc</code> into a SimNorm-normalized simplex grid $z_t$ (red/white cells), rolls forward under action $a_t$, and predicts policy prior $\hat{a}_t$, reward $\hat{r}_t$, and Q-value $\hat{q}_t$—using the encoded next frame $z_{t+1}$ as a stop-gradient consistency target. <span class="fig-credit">Source: Hansen, Su &amp; Wang, TD-MPC2, ICLR 2024, Fig. 3 (p. 3), arXiv:2310.16828.</span></figcaption>
</figure>

$$\mathcal{L}_{\text{TD-MPC2}} = \sum_{t=0}^{H-1} \lambda^t \Big( c_1 \underbrace{\|d(z_t, a_t) - \operatorname{sg}(h(s_{t+1}))\|_2^2}_{\text{Latent consistency (JEPA-like)}} + c_2 \underbrace{\operatorname{CE}(\hat{r}_t, r_t)}_{\text{Reward}} + c_3 \underbrace{\operatorname{CE}(\hat{q}_t, q_t^{\text{TD}})}_{\text{TD value (5-Q ensemble)}} \Big)$$

<p><b>Two architectural details inside Figure 14:</b> (1) <b>SimNorm</b> partitions $z_t$ into $L$ groups of dimension $V$ and applies softmax to each group, projecting $z_t$ onto a product of simplices so norms never explode during multi-step rollouts. (2) At test time, TD-MPC2 plans with <b>MPPI</b> guided by its learned policy prior $\hat{a}$ and 5-Q terminal value ensemble.</p>

<p><b>The reward-free cliff (why TD-MPC2 forces us to move to Part 4):</b> Look closely at TD-MPC2's loss. Without a pixel decoder, <i>only the reward and TD-value terms prevent $h(s_t)$ from collapsing to a constant!</i> When Zhou et al. (DINO-WM, Table 1) stripped away task rewards and evaluated offline reward-free MPC across six robotic tasks, TD-MPC2's encoder collapsed completely:</p>

<figure class="wide" id="tbl-reward-free-cliff">
  <div class="table-wrap">
    <table class="cvpr-table compact">
      <thead>
        <tr>
          <th>Model (reward-free offline MPC)</th>
          <th>Maze SR ↑</th>
          <th>Wall SR ↑</th>
          <th>Reach SR ↑</th>
          <th>PushT SR ↑</th>
          <th>Rope CD ↓</th>
          <th>Granular CD ↓</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="row-key">IRIS (VQ pixel tokens)</td>
          <td>0.74</td><td>0.04</td><td>0.18</td><td>0.32</td><td>1.11</td><td>0.37</td>
        </tr>
        <tr>
          <td class="row-key">DreamerV3 (pixel RSSM)</td>
          <td>1.00</td><td>1.00</td><td>0.64</td><td>0.30</td><td>2.49</td><td>1.05</td>
        </tr>
        <tr>
          <td class="row-key cell-rd">TD-MPC2 (reward-anchored)</td>
          <td class="cell-rd">0.00</td><td class="cell-rd">0.00</td><td class="cell-rd">0.00</td><td class="cell-rd">0.00</td><td class="cell-rd">2.52</td><td class="cell-rd">1.21</td>
        </tr>
        <tr>
          <td class="row-key cell-hi">DINO-WM (frozen DINOv2 patches)</td>
          <td class="cell-hi">0.98</td><td class="cell-hi">0.96</td><td class="cell-hi">0.92</td><td class="cell-hi">0.90</td><td class="cell-hi">0.41</td><td class="cell-hi">0.26</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 2. The empirical proof that reward-anchored models fail without rewards (DINO-WM Table 1, p. 6).</b> SR = success rate (higher better); CD = Chamfer distance on deformable rope/granular tasks (lower better). Source: Zhou et al., ICML 2025, arXiv:2411.04983.</figcaption>
</figure>

<h3>3.4 Generative discrete-token world models: IRIS</h3>
<p class="role-note"><b>Role in the big picture:</b> Shows the generative Transformer alternative—tokenizing frames like text and rolling out future images autoregressively—setting up Genie (Part 6) and NWM (Part 5) while illustrating why token-by-token image generation is slow for control.</p>

<figure class="wide paper-fig" id="fig-paper-iris">
  <div class="paper-canvas">
    <img src="assets/latent-wm/14-iris-token-wm.png" alt="IRIS Figure 1 showing discrete VQ autoencoder E, autoregressive Transformer G predicting next tokens plus reward and done, decoder D reconstructing frames, and policy pi" loading="lazy"/>
  </div>
  <figcaption><b>Figure 15. IRIS discrete-token world model.</b> Green $E$ tokenizes frame $x_0$ into $K$ discrete VQ tokens $z_0^1 \dots z_0^K$; blue Transformer $G$ autoregressively predicts the next $K$ tokens plus reward $\hat{r}_t$ and termination $\hat{d}_t$; green $D$ decodes tokens back to frames $\hat{x}_t$ so policy $\pi$ trains on imagined gameplay. <span class="fig-credit">Source: Micheli, Alonso &amp; Fleuret, IRIS, ICLR 2023, Fig. 1 (p. 2), arXiv:2209.00588.</span></figcaption>
</figure>

<p>With just two hours of Atari 100k gameplay, IRIS achieves a <b>1.046</b> mean human-normalized score. Yet generating $K$ tokens per frame sequentially makes long rollouts expensive and ties capacity to visual fidelity—exactly why Part 4 removes the decoder and predicts purely in abstract representation space.</p>

<figure class="wide" id="tbl-classic">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr>
          <th>Model</th>
          <th>Latent $z_t$</th>
          <th>What anchors $z_t$</th>
          <th>Dynamics</th>
          <th>Decoder?</th>
          <th>Control</th>
          <th>Needs reward?</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">World Models (2018)</td><td>VAE + RNN $h$</td><td>Pixel reconstruction</td><td>MDN-RNN</td><td>Yes</td><td>Linear (CMA-ES)</td><td>Yes</td></tr>
        <tr><td class="row-key">PlaNet (2019)</td><td>RSSM $(h, s)$</td><td>ELBO (pixels + KL)</td><td>RSSM</td><td>Yes</td><td>CEM search</td><td>Yes</td></tr>
        <tr><td class="row-key">DreamerV3 (2025)</td><td>Discrete RSSM</td><td>Pixels + balanced KL</td><td>RSSM</td><td>Yes</td><td>Imagined RL</td><td>Yes</td></tr>
        <tr><td class="row-key">MuZero (2020)</td><td>Abstract vector</td><td>Reward + value + policy</td><td>Deterministic</td><td>No</td><td>MCTS</td><td>Yes</td></tr>
        <tr><td class="row-key">TD-MPC2 (2024)</td><td>SimNorm vector</td><td>Consistency + reward + TD</td><td>Deterministic MLP</td><td>No</td><td>MPPI + prior</td><td>Yes</td></tr>
        <tr><td class="row-key">IRIS (2023)</td><td>VQ tokens</td><td>VQ autoencoder</td><td>Autoreg. Transformer</td><td>Yes</td><td>Policy on frames</td><td>Yes</td></tr>
        <tr>
          <td class="row-key cell-hi">JEPA WMs (Parts 4–5)</td>
          <td class="cell-hi">SSL / JEPA features</td>
          <td class="cell-hi">Frozen SSL or SIGReg</td>
          <td class="cell-hi">Transformer predictor</td>
          <td class="cell-gr">No</td>
          <td>CEM / MPPI / GD</td>
          <td class="cell-gr">No</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 3. Classic world-model design axes versus JEPA world models.</b> Look at the final two columns: JEPA world models are the first family to drop both pixel decoders and task-reward supervision at the same time.</figcaption>
</figure>
</section>

<!-- ==================== PART 4: THE JEPA LINEAGE ==================== -->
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

<p><b>Big picture for Part 4:</b> Parts 2 and 3 exposed the core dilemma: pixel reconstruction blurs contact details and wastes capacity on background noise, while reward-anchored latent models collapse completely when rewards are absent. The <b>Joint-Embedding Predictive Architecture (JEPA)</b> resolves both problems with one clean energy equation:</p>

$$E_{\theta,\phi}(x, y, c) = D\!\Big(g_\phi\big(f_\theta(x),\, c\big),\; \operatorname{sg}\!\big(f_{\bar{\theta}}(y)\big)\Big)$$

<p>Everything in Part 4 is this exact equation evolving along two design axes: (1) <b>what the conditioning variable $c$ means</b> (spatial image mask positions in <b>4.1 I-JEPA</b> → spatio-temporal video tubes in <b>4.2 V-JEPA</b> → robot actions and end-effector poses in <b>4.3 V-JEPA 2-AC</b>), and (2) <b>how collapse is prevented</b> (EMA target + stop-grad in 4.1–4.3 → explicit Gaussian distribution matching <b>SIGReg</b> in <b>4.4 LeJEPA</b> and <b>4.5 LeWorldModel</b>).</p>

<figure class="wide" id="fig-part4-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 250" role="img" aria-label="Part 4 big picture: unified JEPA template evolving from Stage 1 masked vision pretraining to Stage 2 action-conditioned robot dynamics">
      <rect class="n-pn" x="14" y="14" width="440" height="222" rx="4"/>
      <text class="fl-b" x="234" y="36" text-anchor="middle">(a) 4.1–4.2: Mask-conditioned JEPA (I-JEPA · V-JEPA)</text>

      <rect class="n-gr" x="28" y="56" width="84" height="44" rx="4"/>
      <text class="fl" x="70" y="75" text-anchor="middle">Context <tspan class="fm">x</tspan></text>
      <text class="fs" x="70" y="91" text-anchor="middle">visible blocks</text>
      <line class="edge" x1="112" y1="78" x2="134" y2="78" marker-end="url(#arr)"/>

      <rect class="n-bl" x="134" y="56" width="84" height="44" rx="4"/>
      <text class="fl-b" x="176" y="75" text-anchor="middle">Online <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan></text>
      <text class="fs" x="176" y="91" text-anchor="middle">ViT</text>
      <line class="edge" x1="218" y1="78" x2="240" y2="78" marker-end="url(#arr)"/>

      <rect class="n-hi" x="240" y="56" width="100" height="44" rx="4"/>
      <text class="fl-b" x="290" y="75" text-anchor="middle">Predictor <tspan class="fm">g</tspan><tspan font-size="8.5" dy="2">φ</tspan></text>
      <text class="fs" x="290" y="91" text-anchor="middle">→ <tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">y</tspan></text>

      <rect class="n-wh" x="244" y="110" width="92" height="24" rx="3"/>
      <text class="fs" x="290" y="126" text-anchor="middle"><tspan class="fm">c</tspan> = mask pos.</text>
      <line class="edge" x1="290" y1="110" x2="290" y2="100" marker-end="url(#arr)"/>

      <rect class="n-gr" x="28" y="166" width="84" height="44" rx="4"/>
      <text class="fl" x="70" y="185" text-anchor="middle">Full clip <tspan class="fm">y</tspan></text>
      <text class="fs" x="70" y="201" text-anchor="middle">unmasked</text>
      <line class="edge" x1="112" y1="188" x2="134" y2="188" marker-end="url(#arr)"/>

      <rect class="n-op" x="134" y="166" width="84" height="44" rx="4"/>
      <text class="fl-b" x="176" y="185" text-anchor="middle">EMA <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ̄</tspan></text>
      <text class="fs" x="176" y="201" text-anchor="middle">stop-grad</text>
      <line class="edge-dash" x1="176" y1="100" x2="176" y2="166" marker-end="url(#arr-g)"/>
      <text class="fs" x="158" y="137" text-anchor="end">EMA</text>

      <rect class="n-rd" x="366" y="110" width="74" height="40" rx="4"/>
      <text class="fl-b" x="403" y="128" text-anchor="middle">Loss</text>
      <text class="fs" x="403" y="143" text-anchor="middle">masked</text>
      <line class="edge" x1="340" y1="78" x2="366" y2="114" marker-end="url(#arr)"/>
      <line class="edge" x1="218" y1="188" x2="366" y2="146" marker-end="url(#arr)"/>

      <rect class="n-pn" x="468" y="14" width="438" height="222" rx="4"/>
      <text class="fl-b" x="687" y="36" text-anchor="middle">(b) 4.3: Action-conditioned JEPA (V-JEPA 2-AC)</text>

      <rect class="n-bl" x="484" y="66" width="96" height="48" rx="4"/>
      <text class="fl-b" x="532" y="87" text-anchor="middle">Frozen <tspan class="fm">f</tspan><tspan font-size="8.5" dy="2">θ</tspan></text>
      <text class="fs" x="532" y="103" text-anchor="middle">ViT-g → <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">k</tspan></text>
      <line class="edge" x1="580" y1="90" x2="606" y2="90" marker-end="url(#arr)"/>

      <rect class="n-hi" x="606" y="66" width="136" height="48" rx="4"/>
      <text class="fl-b" x="674" y="87" text-anchor="middle">Predictor <tspan class="fm">P</tspan><tspan font-size="8.5" dy="2">φ</tspan></text>
      <text class="fs" x="674" y="103" text-anchor="middle">300M block-causal</text>
      <line class="edge" x1="742" y1="90" x2="768" y2="90" marker-end="url(#arr)"/>

      <rect class="n-wh" x="768" y="66" width="122" height="48" rx="4"/>
      <text class="fl-b" x="829" y="87" text-anchor="middle">Next <tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">k+1</tspan></text>
      <text class="fs" x="829" y="103" text-anchor="middle">patch tokens</text>

      <rect class="n-gr" x="614" y="156" width="120" height="32" rx="4"/>
      <text class="fs" x="674" y="176" text-anchor="middle"><tspan class="fm">c</tspan> = action <tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">k</tspan>, pose <tspan class="fm">s</tspan><tspan font-size="8.5" dy="2">k</tspan></text>
      <line class="edge-gr" x1="674" y1="156" x2="674" y2="114" marker-end="url(#arr-gr)"/>

      <path class="edge-hi" d="M829,114 V136 H716 V114" stroke-dasharray="4 3" marker-end="url(#arr-hi)"/>
      <text class="fs" x="829" y="155" text-anchor="middle">feed own <tspan class="fm">ẑ</tspan></text>
      <text class="fs" x="829" y="169" text-anchor="middle">(rollout loss)</text>

      <rect class="n-wh" x="484" y="198" width="406" height="28" rx="3"/>
      <text class="fs" x="687" y="216" text-anchor="middle">Trained on &lt;62 h DROID: teacher-forcing (T=15) + rollout (T=2)</text>
    </svg>
  </div>
  <figcaption><b>Figure 16. Part 4 big picture: one JEPA architecture bridges vision pretraining and robot dynamics.</b> When $c$ is a mask position, JEPA learns general visual representations (a); when $c$ is a robot action and end-effector pose, the exact same template becomes a latent world model (b).</figcaption>
</figure>

<h3>4.1 I-JEPA: predicting semantic target blocks in image space</h3>
<p class="role-note"><b>Role in the big picture:</b> Proves that predicting masked regions purely in learned feature space beats pixel-reconstructing MAE on frozen semantic probes while eliminating hand-crafted color/crop augmentations.</p>

<p><b>I-JEPA</b> (Assran et al., CVPR 2023) <a href="#ref-12">[12]</a> replaces MAE's pixel decoder with a narrow Transformer predictor $g_\phi$ operating entirely in Vision Transformer patch-token space:</p>

<figure class="wide paper-fig" id="fig-paper-ijepa">
  <div class="paper-canvas">
    <div class="paper-pair paper-pair--equal">
      <div class="paper-sub">
        <img src="assets/latent-wm/16-ijepa-arch.png" alt="I-JEPA Figure 3 showing context encoder f_theta, predictor g_phi predicting blue, red, and yellow masked target blocks against EMA target encoder f_theta_bar" loading="lazy"/>
        <div class="sub-cap">(a) I-JEPA architecture (CVPR 2023, Fig. 3)</div>
      </div>
      <div class="paper-sub">
        <img src="assets/latent-wm/17-ijepa-masking.webp" alt="I-JEPA Figure 4 showing original ImageNet images, single large context block with holes removed, and four semantic target blocks" loading="lazy"/>
        <div class="sub-cap">(b) Multi-block semantic masking (Fig. 4)</div>
      </div>
    </div>
  </div>
  <figcaption><b>Figure 17. I-JEPA architecture and multi-block masking strategy.</b> Notice the crucial order of operations at the bottom of panel (a): the EMA target encoder $f_{\bar{\theta}}$ encodes the <i>entire</i> image first, and only then are the blue, red, and yellow target blocks sliced out for the $L_2$ loss. <span class="fig-credit">Source: Assran et al., I-JEPA, CVPR 2023, Figs. 3–4 (pp. 3–4), arXiv:2301.08243.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>Multi-block masking (panel b):</b> Sample $M = 4$ target blocks (each scale $0.15\text{–}0.20$, aspect ratio $0.75\text{–}1.5$) large enough to span whole object parts (e.g., a dog's snout or a boat's hull). Then sample one large context block (scale $0.85\text{–}1.0$) and <i>subtract all overlapping target patches</i> so the context never leaks target pixels.</li>
  <li><b>Context encoder $f_\theta$:</b> A standard ViT processes <i>only</i> the unmasked context patches (grey grid in panel a).</li>
  <li><b>Narrow predictor $g_\phi$:</b> Run $M$ times—once per target block (blue, red, yellow). Each pass feeds context tokens plus learnable mask tokens tagged with that target block's 2D positional embeddings, outputting predicted patch features $\hat{s}_{y_j}$.</li>
  <li><b>Target encoder $f_{\bar{\theta}}$ (EMA + stop-grad):</b> Processes the <i>complete unmasked image</i> so every target patch absorbs full scene semantics via global self-attention before slicing out target indices $B_i$—Assran et al. note this ordering is "crucial to ensure target representations of a high semantic level."</li>
</ol>

$$\mathcal{L}_{\text{I-JEPA}} = \frac{1}{M}\sum_{i=1}^{M}\;\frac{1}{|B_i|}\sum_{j \in B_i} \big\|\hat{s}_{y_j} - \operatorname{sg}(s_{y_j})\big\|_2^2$$

<p><b>Empirical payoff (I-JEPA Table 1, ImageNet-1k frozen linear probe):</b> I-JEPA ViT-H/14 reaches <b>79.3%</b> in just <b>300 epochs</b> (under 72 hours on 16 A100 GPUs), beating MAE ViT-H/14 (<b>77.2%</b> at 1,600 epochs), data2vec (<b>77.3%</b>), and CAE (<b>78.1%</b>). Scaling resolution to 448 px hits <b>81.1%</b>—matching augmentation-heavy DINO (80.1%) and iBOT (81.0%) with zero hand-made color/crop augmentations.</p>

<h3>4.2 V-JEPA: extending JEPA to video via spatio-temporal tubes</h3>
<p class="role-note"><b>Role in the big picture:</b> Lifts I-JEPA from static images to motion and physics by masking 90% of a video clip as spatio-temporal tubes—proving controlled feature prediction beats pixel prediction across every frozen benchmark.</p>

<figure class="wide paper-fig" id="fig-paper-vjepa">
  <div class="paper-canvas">
    <img src="assets/latent-wm/18-vjepa-tubes.png" alt="V-JEPA Figure 3 showing binary 3D mask T x H x W, removing masked tokens from [L x d] to [N x d], x-encoder E_theta, concatenating pink mask tokens, predictor P_phi outputting [M x d], and L1 loss against stop-grad y-encoder" loading="lazy"/>
  </div>
  <figcaption><b>Figure 18. V-JEPA spatio-temporal tube masking pipeline with exact tensor shapes.</b> Follow the tensor sizes along the bottom: full clip $[L \times d] \to$ drop ~90% masked tubes to $[N \times d]$ for $E_\theta \to$ concatenate pink mask tokens back to $[L \times d] \to$ predictor $P_\phi$ outputs $[M \times d] \to L_1$ loss against stop-grad EMA $E_{\bar{\theta}}$ with unmasked tokens removed. <span class="fig-credit">Source: Bardes et al., V-JEPA, TMLR 2024, Fig. 3 (p. 4), arXiv:2404.08471.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>3D binary multi-block tube mask ($T \times H \times W$):</b> Instead of masking independent random patches per frame (which lets the model cheat by copying the same pixel from frame $t-1$), V-JEPA extends every spatial mask block <i>across all frames</i> into a 3D tube, combining short-range and long-range blocks to mask <b>~90%</b> of the clip.</li>
  <li><b>Encoder $E_\theta$ on visible 10% ($[N \times d]$):</b> Dropping 90% of tokens makes video ViT pretraining dramatically cheaper while forcing the network to understand object motion across space and time.</li>
  <li><b>Predictor $P_\phi$ + $L_1$ loss + stop-grad:</b> Trained on 2 million videos (VideoMix2M) with pure $L_1$ feature loss—zero text labels, zero negatives, zero pixel decoders.</li>
</ol>

<p><b>Two controlled ablations from V-JEPA (Tables 1 &amp; 4, ViT-L/16, 90k iters) that every world-model researcher should memorize:</b></p>

<figure class="wide" id="tbl-vjepa-ablations">
  <div class="table-wrap">
    <table class="cvpr-table compact">
      <thead>
        <tr>
          <th>Controlled ablation (V-JEPA, ViT-L/16)</th>
          <th>Kinetics-400 (frozen)</th>
          <th>SSv2 motion (frozen)</th>
          <th>ImageNet-1k (frozen)</th>
          <th>Takeaway</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">Target = pixels (VideoMAE-style)</td><td>68.6</td><td>66.0</td><td>73.3</td><td>Fine-tune catches up (85.4 vs. 85.6), frozen lags</td></tr>
        <tr><td class="row-key cell-hi">Target = EMA features (V-JEPA)</td><td class="cell-hi">73.7 (+5.1)</td><td class="cell-hi">66.2</td><td class="cell-hi">74.8 (+1.5)</td><td class="cell-hi">Features are immediately usable frozen</td></tr>
        <tr><td class="row-key cell-rd">Masking = random-tube [0.9]</td><td class="cell-rd">51.5</td><td class="cell-rd">46.4</td><td class="cell-rd">55.6</td><td>Trivial interpolation → low-semantic features</td></tr>
        <tr><td class="row-key">Masking = causal multi-block [6 / 12]</td><td>61.3 / 71.9</td><td>49.8 / 63.6</td><td>66.9 / 72.2</td><td>Future-only prediction without actions is harder</td></tr>
        <tr><td class="row-key cell-gr">Masking = multi-block (default)</td><td class="cell-gr">72.9</td><td class="cell-gr">67.4</td><td class="cell-gr">72.8</td><td>Best motion + object semantics</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 4. V-JEPA target-space and masking ablations (Tables 1 &amp; 4, pp. 5–6).</b> Notice two lessons: (1) feature targets dominate frozen evaluation, and (2) masking design matters even more than the loss—random tubes drop K400 by &gt;21 points, and causal-only masking lags until you add actions (V-JEPA 2-AC). Also note that attentive cross-attention probing beats average pooling by ~17 points (Table 3). Source: Bardes et al., TMLR 2024, arXiv:2404.08471.</figcaption>
</figure>

<h3>4.3 V-JEPA 2 and V-JEPA 2-AC: from 1M-hour video pretraining to real Franka robots</h3>
<p class="role-note"><b>Role in the big picture:</b> Turns a frozen 1B-parameter video foundation encoder into a zero-shot real-robot world model using fewer than 62 hours of unlabeled DROID robot video—and cleanly exposes the four open problems driving 2026 research.</p>

<figure class="wide paper-fig" id="fig-paper-vjepa2-stage">
  <div class="paper-canvas">
    <div class="paper-stack">
      <div class="paper-sub">
        <img src="assets/latent-wm/19-vjepa2-overview.png" alt="V-JEPA 2 Figure 1 showing 1M hours internet video pretraining branching into Language Alignment, Attentive Probes, and 62-hour Action-Conditioned Post-Training" loading="lazy"/>
        <div class="sub-cap">(a) One foundation encoder, three downstream tracks (Fig. 1)</div>
      </div>
      <div class="paper-sub">
        <img src="assets/latent-wm/20-vjepa2-two-stage.png" alt="V-JEPA 2 Figure 2 comparing Stage 1 V-JEPA with mask tokens z vs Stage 2 V-JEPA 2-AC with frozen encoder and robot actions and poses as z" loading="lazy"/>
        <div class="sub-cap">(b) Stage 1 (mask tokens) → Stage 2 (robot actions &amp; poses) (Fig. 2)</div>
      </div>
    </div>
  </div>
  <figcaption><b>Figure 19. V-JEPA 2 scaling ecosystem and two-stage JEPA transition.</b> Look at the red circle $z$ in panel (b): in Stage 1 (left), $z$ tells the predictor <i>where the mask hole is</i>; in Stage 2 (right), the encoder is frozen and $z$ becomes <i>robot actions and end-effector poses</i>. <span class="fig-credit">Source: Assran et al., V-JEPA 2, 2025, Figs. 1–2 (pp. 2, 4), arXiv:2506.09985.</span></figcaption>
</figure>

<p><b>Stage 1 scaling ingredients (6-task average gain over ViT-L/16 V-JEPA):</b> Scaling data from 2M to <b>22M videos</b> (&gt;1M hours + 1M images, VideoMix22M) adds <b>+1.0</b>; scaling encoder from ViT-L (300M) to <b>ViT-g (1B params)</b> adds <b>+1.5</b>; extending warmup-constant-decay schedule from 90k to 252k steps adds <b>+0.8</b>; and <b>progressive resolution/length training</b> (up to 64 frames / 16 s at 384 px) avoids the ~60 GPU-years that naive full-res training would burn. Frozen attentive probes hit <b>77.3%</b> on SSv2 and <b>39.7 R@5</b> on Epic-Kitchens-100 action anticipation; language alignment hits <b>84.0</b> on PerceptionTest.</p>

<p><b>Stage 2 (V-JEPA 2-AC) — how the 300M action-conditioned predictor is actually trained:</b> Freezing ViT-g prevents representation drift on small robot datasets (&lt;62 hours of DROID). A 300M block-causal Transformer predictor $P_\phi$ interleaves frame patch grids $z_k$ with robot actions $a_k$ and end-effector poses $s_k$, trained with the sum of two complementary losses shown directly in Figure 20:</p>

<figure class="wide paper-fig" id="fig-paper-vjepa2-ac-train">
  <div class="paper-canvas">
    <img src="assets/latent-wm/21-vjepa2-ac-training.png" alt="V-JEPA 2 Figure 6 comparing Teacher Forcing Loss on left vs Autoregressive Rollout Loss on right with purple predicted grids fed back via dotted arrows" loading="lazy"/>
  </div>
  <figcaption><b>Figure 20. Inside V-JEPA 2-AC training: Teacher Forcing (left) vs. Rollout Loss (right).</b> Trace the dark-grey action/pose squares interleaved beside each $3\times 3$ patch grid: on the left, ground-truth latents $z_0 \dots z_3$ predict $\hat{z}_1 \dots \hat{z}_4$ in one parallel pass; on the right, dotted arrows feed the model's own purple predictions $\hat{z}_1, \hat{z}_2, \hat{z}_3$ back as input so $P_\phi$ learns to survive compounding error. <span class="fig-credit">Source: Assran et al., V-JEPA 2, 2025, Fig. 6 (p. 10), arXiv:2506.09985.</span></figcaption>
</figure>

$$\mathcal{L}_{\text{AC}} = \underbrace{\frac{1}{T}\sum_{k=1}^{T}\big\|P_\phi(a_{1:k}, s_{1:k}, z_{1:k}) - z_{k+1}\big\|_1}_{\mathcal{L}_{\text{teacher-forcing}}\;(T=15,\;\text{Eq. 2})} \;+\; \underbrace{\big\|P_\phi^{(T_{\text{roll}})}(a_{1:T_{\text{roll}}}, s_1, z_1) - z_{T_{\text{roll}}+1}\big\|_1}_{\mathcal{L}_{\text{rollout}}\;(T_{\text{roll}}=2,\;\text{Eq. 3})}$$

<p><b>Test-time zero-shot planning on real Franka arms (Figure 21):</b> Given a current camera frame and a goal image, encode both with frozen $E_\theta$, roll out $800$ candidate action sequences through $P_\phi$, and run 10 CEM iterations to minimize the $L_1$ latent energy $\mathcal{E}(a_{1:H}) = \|\hat{z}_H - z_{\text{goal}}\|_1$. Execute only the first action, observe the new camera image, and re-plan.</p>

<figure class="wide paper-fig" id="fig-paper-vjepa2-ac-plan">
  <div class="paper-canvas">
    <img src="assets/latent-wm/22-vjepa2-ac-planning.png" alt="V-JEPA 2 Figure 7 showing Current Observation encoded by E_theta, CEM Gaussian action samples rolled out through P_phi to purple imagined latent, L1 energy to Goal Image encoded by E_theta" loading="lazy"/>
  </div>
  <figcaption><b>Figure 21. V-JEPA 2-AC zero-shot CEM planning to a goal image.</b> No reward function, no task-specific policy, and no fine-tuning in the target lab—just minimizing $L_1$ energy between the purple imagined patch grid and the goal image's patch grid. <span class="fig-credit">Source: Assran et al., V-JEPA 2, 2025, Fig. 7 (p. 11), arXiv:2506.09985.</span></figcaption>
</figure>

<figure class="wide" id="tbl-vjepa2-real">
  <div class="table-wrap">
    <table class="cvpr-table compact">
      <thead>
        <tr>
          <th>Real Franka benchmark (2 unseen labs, monocular RGB)</th>
          <th>Reach</th>
          <th>Grasp cup</th>
          <th>Reach w/ cup</th>
          <th>Pick &amp; place cup</th>
          <th>Planning latency</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">Octo (VLA baseline, Table 2)</td><td>100%</td><td>15%</td><td>15%</td><td>15%</td><td>Real-time policy</td></tr>
        <tr><td class="row-key cell-rd">Cosmos video-gen WM (Lab 2, 80 samples, Table 3)</td><td>80%</td><td>—</td><td>—</td><td class="cell-rd">0%</td><td class="cell-rd">4 min / action</td></tr>
        <tr><td class="row-key cell-hi">V-JEPA 2-AC (800 samples × 10 CEM iters, Tables 2–3)</td><td class="cell-hi">100%</td><td class="cell-hi">65%</td><td class="cell-hi">75%</td><td class="cell-hi">80%</td><td class="cell-hi">16 s / action (RTX 4090)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 5. Real-robot zero-shot transfer on Franka arms (V-JEPA 2 Tables 2–3, p. 14).</b> Latent planning evaluates $10\times$ more candidate trajectories $15\times$ faster than pixel video generation (Cosmos) while jumping from 0% to 80% on pick-and-place cup (box pick-and-place averages 65%). Source: Assran et al., arXiv:2506.09985.</figcaption>
</figure>

<div class="callout callout--trap">
  <b>Four honest limitations stated by the V-JEPA 2 authors (Sec. 4.3, pp. 14–15)—each is an active 2026 research thread:</b> (1) <b>Camera sensitivity:</b> inferring 3D action axes from one uncalibrated monocular camera is ill-posed if the robot base is out of frame; (2) <b>Long horizons:</b> autoregressive error and CEM search grow rapidly past short horizons (→ HWM &amp; VLWM in Part 5); (3) <b>Goal specification:</b> requires a goal image rather than natural language (→ ThinkJEPA &amp; VLA-JEPA); (4) <b>Planning latency:</b> 16 s per action is still far too slow for reactive control (→ LeWorldModel right below).
</div>

<h3>4.4 LeJEPA and SIGReg: replacing EMA/stop-grad heuristics with one math principle</h3>
<p class="role-note"><b>Role in the big picture:</b> Proves theoretically that an isotropic Gaussian embedding minimizes downstream prediction risk—eliminating EMA teachers, stop-gradients, momentum schedules, and multi-weight VICReg tuning in ~50 lines of code.</p>

<p>Every method in Sections 4.1–4.3 still leans on brittle engineering heuristics: carefully tuned EMA decay schedules, asymmetric predictors, and stop-gradients. <b>LeJEPA</b> (Balestriero &amp; LeCun, 2025) <a href="#ref-16">[16]</a> asks a fundamental theoretical question: <i>what distribution should embeddings follow so collapse is mathematically impossible AND downstream linear/nonlinear probes incur minimum risk?</i> Their theorem proves the unique optimal distribution is the <b>isotropic standard Gaussian</b> $\mathcal{N}(0, I_D)$.</p>

<p>Testing multivariate Gaussianity in $D=1024$ dimensions directly is computationally intractable (curse of dimensionality). LeJEPA's <b>SIGReg (Sketched Isotropic Gaussian Regularization)</b> invokes the <b>Cramér–Wold theorem</b>: a high-dimensional distribution is isotropic Gaussian <i>if and only if</i> every 1D projection $u^\top z$ (for unit vectors $u \in \mathbb{S}^{D-1}$) follows a 1D standard normal $\mathcal{N}(0, 1)$!</p>

<figure class="wide paper-fig" id="fig-paper-lejepa">
  <div class="paper-canvas">
    <img src="assets/latent-wm/23-lejepa-sigreg.png" alt="LeJEPA Figure 2 showing curved 3D Swiss-roll data manifold mapped by f_theta to 2D embedding distribution, random unit projection arrows, and 1D projected densities with hatched error against Gaussian" loading="lazy"/>
  </div>
  <figcaption><b>Figure 22. How SIGReg enforces isotropic Gaussianity via random 1D slices.</b> Left: raw data lives on a tangled non-linear manifold. Middle: encoder $f_\theta$ embeds a batch and draws random unit directions (orange, gold, green arrows). Right: along each direction, SIGReg measures the hatched mismatch between the empirical 1D projected density and $\mathcal{N}(0, 1)$ using the Epps–Pulley characteristic-function test. <span class="fig-credit">Source: Balestriero &amp; LeCun, LeJEPA, 2025, Fig. 2 (p. 3), arXiv:2511.08544.</span></figcaption>
</figure>

$$\mathcal{L}_{\text{LeJEPA}} = \mathcal{L}_{\text{pred}} + \lambda \cdot \operatorname{SIGReg}(Z), \qquad \operatorname{SIGReg}(Z) = \frac{1}{K}\sum_{k=1}^{K} \int_{-\infty}^{\infty} \Big|\hat{\phi}_{u_k^\top Z}(t) - e^{-t^2/2}\Big|^2 w(t)\,dt$$

<p><b>Why this equation is a breakthrough in simplicity:</b> Here $\hat{\phi}_{u_k^\top Z}(t) = \frac{1}{B}\sum_{i=1}^B e^{i t (u_k^\top z_i)}$ is the empirical characteristic function of the batch projected onto random direction $u_k$, and $e^{-t^2/2}$ is the exact characteristic function of $\mathcal{N}(0, 1)$. Evaluated via fixed quadrature points, SIGReg runs in <b>$O(B)$ linear time and memory</b>, needs <b>one hyperparameter $\lambda$</b>, zero EMA teachers, zero stop-gradients, works across 60+ architectures (ViTs, ResNets, ConvNets) hitting <b>79% ImageNet-1k frozen linear probe</b> on ViT-H/14, and—uniquely among SSL losses—its training loss correlates cleanly with downstream accuracy so you can select checkpoints without labels.</p>

<h3>4.5 LeWorldModel (LeWM): end-to-end pixel JEPA in under 1 second</h3>
<p class="role-note"><b>Role in the big picture:</b> Drops SIGReg directly into a pixel-to-latent world model trained from scratch—slashing token count ~200× and CEM planning latency from 47 s down to 0.98 s on a single GPU.</p>

<figure class="wide paper-fig" id="fig-paper-lewm">
  <div class="paper-canvas">
    <img src="assets/latent-wm/24-leworldmodel-arch.png" alt="LeWorldModel Figure 1 showing raw frames o_t and o_t+1 through shared Encoder to z_t and z_t+1, Predictor taking z_t and a_t to z_hat_t+1, MSE loss, and SIGReg zoomed inset" loading="lazy"/>
  </div>
  <figcaption><b>Figure 23. LeWorldModel (LeWM): two losses, no EMA, no frozen backbone, 15M parameters.</b> Left: one shared encoder maps $o_t, o_{t+1}$ from raw pixels straight into 192-d vectors $z_t, z_{t+1}$; a predictor maps $(z_t, a_t) \to \hat{z}_{t+1}$ under MSE while SIGReg prevents collapse on both latents. Right: zoom-in of SIGReg pushing random 1D slices to $\mathcal{N}(0, 1)$. <span class="fig-credit">Source: Maes, Le Lidec, Scieur, LeCun &amp; Balestriero, LeWorldModel, 2026, Fig. 1 (p. 1), arXiv:2603.19312.</span></figcaption>
</figure>

$$\mathcal{L}_{\text{LeWM}} = \big\|g_\phi(f_\theta(o_t), a_t) - f_\theta(o_{t+1})\big\|_2^2 + \lambda \cdot \operatorname{SIGReg}(Z)$$

<p><b>Why LeWM became the default 2026 academic backbone:</b> Compared to PLDM (6 loss hyperparameters), LeWM needs just <b>1</b> ($\lambda$). Compared to DINO-WM (hundreds of patch tokens per frame), LeWM encodes each frame into a single <b>192-d vector</b> (~200× fewer tokens), training a 15M-parameter model on one GPU in a few hours. In LeWM's controlled benchmarks (Fig. 3, p. 3; Sec. 4.2, p. 6), full CEM planning drops from <b>47 s</b> (DINO-WM) to <b>0.98 s</b> (~48× faster), fixed-FLOPs PushT jumps from <b>13%</b> to <b>90%</b> (+18% over PLDM), OGB-Cube rises from <b>48%</b> to <b>74%</b>, and prediction surprise detects physically implausible events zero-shot. Consequently, almost the entire 2026 planning wave (<code>RC-aux</code>, <code>TD-JEPA</code>, <code>VLWM</code>, <code>MemWM</code>) builds directly on LeWM.</p>

<details class="worked">
  <summary>Beyond core vision: JEPA theory (Cluster C) and non-vision modalities (Cluster D)</summary>
  <div class="worked-body">
    <p><b>Cluster C (JEPA theory &amp; collapse analysis):</b> <b>C-JEPA</b> (NeurIPS 2024) shows EMA alone does not rigorously prevent collapse and adds VICReg terms for faster ImageNet convergence; <b>IWM (Image World Models)</b> (2024) conditions JEPA on photometric transforms to dial smoothly between invariant and equivariant features; <b>Aux-task JEPA theory</b> (2025) proves a "No Unhealthy Representation Collapse" theorem for deterministic MDPs with an auxiliary regression head; <b>VJEPA / BJEPA</b> (2026) makes JEPA variational to output distributions over future latents linked to Bayesian filtering; <b>NextLat</b> (2025) adds next-latent prediction to autoregressive transformers so hidden states converge toward belief states.</p>
    <p><b>Cluster D (Modality-agnostic JEPA):</b> Because JEPA never needs pixel decoders or image augmentations, the exact same recipe transfers everywhere: <b>Point-JEPA</b> (WACV, 93.7% ModelNet40) and <b>3D-JEPA</b> on point clouds; <b>Audio-JEPA</b> on mel-spectrograms (&lt;1/5 data of wav2vec 2.0); <b>T-JEPA</b> on tabular data and trajectories; <b>VL-JEPA</b> (ICLR, predicts text embeddings instead of tokens—50% fewer params, 2.85× fewer decoding ops); <b>AD-L-JEPA</b> (AAAI, LiDAR BEV with 1.9–2.7× fewer GPU hours); and <b>Sparsh</b> (CoRL, 460k+ tactile images for touch-based robotics).</p>
  </div>
</details>
</section>

<!-- ==================== PART 5: LATENT PLANNING & PLANNABILITY ==================== -->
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

<p><b>Big picture for Part 5:</b> A trained JEPA world model is only a forward simulator; it does not emit robot actions by itself. Part 5 turns latent predictions into zero-shot goal-reaching control via <b>test-time MPC optimization</b> (<b>5.1</b>), compares the three dominant planning architectures—frozen patches vs. end-to-end learned vectors vs. generative diffusion (<b>5.2</b>), tackles the defining geometric discovery of 2026—why an accurate predictor can still be completely unplannable (<b>5.3</b>), and surveys adaptation, memory, structure, and verifier tools (<b>5.4</b>).</p>

<figure class="wide" id="fig-part5-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 900 236" role="img" aria-label="Part 5 big picture: CEM latent search and curved vs straightened latent trajectory geometry">
      <rect class="n-pn" x="14" y="14" width="430" height="208" rx="4"/>
      <text class="fl-b" x="229" y="36" text-anchor="middle">(a) 5.1 Online CEM / MPPI search in latent space</text>
      <rect class="n-wh" x="28" y="48" width="402" height="158" rx="3"/>

      <circle cx="72" cy="156" r="7" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.5"/>
      <text class="fl-b" x="72" y="179" text-anchor="middle"><tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">0</tspan></text>

      <circle cx="366" cy="98" r="7.5" fill="#E2EEE1" stroke="#6FA36A" stroke-width="1.6"/>
      <text class="fl-b" x="366" y="81" text-anchor="middle"><tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">goal</tspan></text>

      <path d="M78,151 Q148,96 220,74" fill="none" stroke="#B8B8B8" stroke-width="1.2"/>
      <path d="M78,153 Q166,110 258,87" fill="none" stroke="#B8B8B8" stroke-width="1.2"/>
      <path d="M79,158 Q174,174 274,162" fill="none" stroke="#B8B8B8" stroke-width="1.2"/>
      <path d="M79,160 Q168,184 244,183" fill="none" stroke="#B8B8B8" stroke-width="1.2"/>

      <path d="M79,154 Q212,126 346,102" fill="none" stroke="#C46A00" stroke-width="2" marker-end="url(#arr-hi)"/>
      <path d="M79,155 Q214,134 348,110" fill="none" stroke="#C46A00" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text class="fs" x="232" y="114" text-anchor="middle" fill="#C46A00">top-K elites</text>

      <text class="fs" x="229" y="196" text-anchor="middle">Minimize ‖<tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">H</tspan> − <tspan class="fm">z</tspan><tspan font-size="8.5" dy="2">goal</tspan>‖, execute <tspan class="fm">a</tspan><tspan font-size="8.5" dy="2">0</tspan>, re-plan</text>

      <rect class="n-pn" x="458" y="14" width="428" height="208" rx="4"/>
      <text class="fl-b" x="672" y="36" text-anchor="middle">(b) 5.3 Predictive ≠ plannable (Temporal Straightening)</text>

      <rect class="n-wh" x="472" y="48" width="194" height="158" rx="3"/>
      <text class="fs" x="569" y="66" text-anchor="middle">Curved latent (raw SSL)</text>
      <path d="M500,162 C490,94 568,86 570,132 C572,174 624,162 638,98" fill="none" stroke="#5B7FB0" stroke-width="2"/>
      <line class="edge-rd" x1="504" y1="159" x2="631" y2="103" stroke-dasharray="4 3" marker-end="url(#arr-rd)"/>
      <circle cx="500" cy="162" r="4.5" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.3"/>
      <circle cx="638" cy="98" r="4.5" fill="#E2EEE1" stroke="#6FA36A" stroke-width="1.3"/>
      <text class="fs" x="569" y="196" text-anchor="middle" fill="#B04A45">Shortcut hits invalid states</text>

      <rect class="n-wh" x="678" y="48" width="194" height="158" rx="3"/>
      <text class="fs" x="775" y="66" text-anchor="middle">Straightened latent</text>
      <line class="edge-gr" x1="706" y1="158" x2="836" y2="102" marker-end="url(#arr-gr)"/>
      <circle cx="706" cy="158" r="4.5" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.3"/>
      <circle cx="751" cy="139" r="3" fill="#6FA36A"/>
      <circle cx="796" cy="120" r="3" fill="#6FA36A"/>
      <circle cx="842" cy="98" r="4.5" fill="#E2EEE1" stroke="#6FA36A" stroke-width="1.3"/>
      <text class="fs" x="775" y="196" text-anchor="middle" fill="#3B6E36">Distance tracks true steps</text>
    </svg>
  </div>
  <figcaption><b>Figure 24. Part 5 big picture: latent MPC search works only when latent geometry aligns with physical reachability.</b> (a) CEM/MPPI refines action sequences toward $z_{\text{goal}}$. (b) When raw SSL trajectories bend into curves, Euclidean shortcuts slice through impossible physical states.</figcaption>
</figure>

<h3>5.1 How latent planning works: MPC with CEM, MPPI, and gradient descent</h3>
<p class="role-note"><b>Role in the big picture:</b> Converts any differentiable or black-box latent predictor $g_\phi$ into a zero-shot controller for arbitrary goal images $o_g$—with zero reward engineering or task-specific RL.</p>

<p>Given current latent $z_0 = f_\theta(o_0)$ and goal latent $z_g = f_\theta(o_g)$, <b>Model Predictive Control (MPC)</b> solves $\arg\min_{a_{0:H-1}} \mathcal{J}(a_{0:H-1})$ at every real step, executes only the first action $a_0$ (or a short chunk), re-observes the real world, and re-plans. Three optimizers dominate the literature:</p>
<ul>
  <li><b>CEM (Cross-Entropy Method — PlaNet, DINO-WM, V-JEPA 2-AC, LeWM):</b> Initialize Gaussian $\mathcal{N}(\mu^{(0)}, \Sigma^{(0)})$ over horizon-$H$ action sequences. For $i = 1 \dots I$ iterations: sample $J$ candidate sequences $a^{(j)}_{0:H-1}$; unroll each inside $g_\phi$ to get $\hat{z}^{(j)}_H$; score $c_j = \|\hat{z}^{(j)}_H - z_g\|_p$ ($L_2$ in DINO-WM/LeWM, $L_1$ in V-JEPA 2-AC); keep the best $K$ elites $\mathcal{E}$ and refit $\mu^{(i+1)} = \frac{1}{K}\sum_{j \in \mathcal{E}} a^{(j)}$, $\sigma^{(i+1)} = \operatorname{std}(\mathcal{E})$.</li>
  <li><b>MPPI (Model Predictive Path Integral — PLDM, TD-MPC2):</b> Softens CEM's hard top-$K$ cutoff by weighting <i>every</i> candidate smoothly via Boltzmann weights $w_j \propto \exp(-c_j / \lambda)$ and updating $\mu \leftarrow \sum_j w_j a^{(j)}$—lower variance on smooth costs.</li>
  <li><b>Gradient-based planning (Temporal Straightening, HWM):</b> Because $g_\phi$ is a neural network, backpropagate $\nabla_{a_{0:H-1}} \|\hat{z}_H - z_g\|_2^2$ directly through the unrolled predictor. Far faster than sampling hundreds of rollouts—<i>if and only if</i> the latent loss surface is smooth and free of folded local minima (Section 5.3).</li>
</ul>

<h3>5.2 The three planning archetypes: DINO-WM, PLDM, and NWM</h3>
<p class="role-note"><b>Role in the big picture:</b> Contrasts the three ways to build a reward-free world model for planning—(1) frozen foundation patch grids, (2) end-to-end learned compact vectors, and (3) generative diffusion videos.</p>

<p><b>1. Frozen foundation patch grids — DINO-WM</b> (Zhou, Pan, LeCun &amp; Pinto, ICML 2025) <a href="#ref-18">[18]</a> freezes DINOv2 completely, trains a causal ViT predictor $p_\theta$ with teacher forcing on offline action-labeled trajectories (no rewards, no expert demos), and plans zero-shot with CEM directly on the spatial patch grid:</p>

<figure class="wide paper-fig" id="fig-paper-dinowm">
  <div class="paper-canvas">
    <img src="assets/latent-wm/25-dinowm-arch.png" alt="DINO-WM Figure 2 showing PushT frame history through frozen DINOv2 to patch token grids, ViT predictor p_theta unrolling test-time optimized actions a_t..a_T-1 against goal patch grid z_g" loading="lazy"/>
  </div>
  <figcaption><b>Figure 25. DINO-WM zero-shot planning on frozen DINOv2 patch tokens.</b> Follow the blue latent lane: frame history $o_{t-k}\dots o_t$ becomes a stack of patch-feature grids $z_{t-k}\dots z_t$; predictor $p_\theta$ autoregressively predicts future patch grids $\hat{z}_{t+1}\dots \hat{z}_T$ while CEM optimizes the orange dashed actions $a_t \dots a_{T-1}$ to match goal grid $z_g$. <span class="fig-credit">Source: Zhou, Pan, LeCun &amp; Pinto, DINO-WM, ICML 2025, Fig. 2 (p. 4), arXiv:2411.04983.</span></figcaption>
</figure>

<p><b>The most important ablation in DINO-WM (Table 2, p. 6 — why spatial patch tokens crush global vectors):</b> Swapping only the frozen encoder inside the exact same world model proves that ImageNet linear accuracy does <i>not</i> predict robotic manipulation performance:</p>

<figure class="wide" id="tbl-dinowm-encoders">
  <div class="table-wrap">
    <table class="cvpr-table compact">
      <thead>
        <tr>
          <th>Frozen encoder inside DINO-WM (Table 2)</th>
          <th>Maze SR ↑</th>
          <th>Wall SR ↑</th>
          <th>Reach SR ↑</th>
          <th>PushT SR ↑</th>
          <th>Rope CD ↓</th>
          <th>Granular CD ↓</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">ResNet</td><td>0.98</td><td>0.12</td><td>0.06</td><td>0.20</td><td>1.08</td><td>0.90</td></tr>
        <tr><td class="row-key">R3M (robot video SSL)</td><td>0.94</td><td>0.34</td><td>0.40</td><td>0.42</td><td>1.13</td><td>0.95</td></tr>
        <tr><td class="row-key cell-rd">DINOv2 CLS (single global vector)</td><td>0.96</td><td>0.58</td><td>0.60</td><td class="cell-rd">0.44</td><td>0.84</td><td>0.79</td></tr>
        <tr><td class="row-key cell-hi">DINOv2 patch grid</td><td class="cell-hi">0.98</td><td class="cell-hi">0.96</td><td class="cell-hi">0.92</td><td class="cell-hi">0.90</td><td class="cell-hi">0.41</td><td class="cell-hi">0.26</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 6. DINO-WM frozen encoder ablation (Table 2, p. 6).</b> On simple navigation (Maze), every encoder works; on contact-rich PushT, Rope, and Granular manipulation, collapsing a frame to one CLS vector loses exact object coordinates and halves success (0.44 vs. 0.90). The price: Table 10 (p. 18) reports 0.014 s per batch-32 forward pass but <b>53.0 s per full CEM plan</b> (100×10 on an A6000).</figcaption>
</figure>

<p><b>2. End-to-end learned JEPA dynamics — PLDM</b> (Sobal et al., NeurIPS 2025) <a href="#ref-19">[19]</a> answers the strategic question every RL practitioner asks: <i>when does planning with a latent JEPA world model actually beat offline model-free RL (GCIQL, HIQL, CRL, HILP)?</i></p>

<figure class="wide paper-fig" id="fig-paper-pldm">
  <div class="paper-canvas">
    <img src="assets/latent-wm/27-pldm-arch.png" alt="PLDM Figure 1 showing 23 offline reward-free datasets, 6 evaluated methods, PLDM checkmark superiority on new layouts/tasks/stitching, and VICReg + dynamics latent learning box" loading="lazy"/>
  </div>
  <figcaption><b>Figure 26. PLDM controlled benchmark across 23 offline reward-free datasets and its VICReg-regularized latent dynamics architecture.</b> Right box: shared encoder maps $s_t, s_{t+1} \to z_t, z_{t+1}$, supervised by dynamics prediction similarity plus VICReg feature diversity (and inverse dynamics), planned online via MPPI. <span class="fig-credit">Source: Sobal et al., PLDM, NeurIPS 2025, Fig. 1 (p. 2), arXiv:2502.14819.</span></figcaption>
</figure>

<p><b>PLDM's clear decision rule (pp. 1–5):</b> Offline model-free RL wins when you have abundant, high-quality, in-domain demonstrations and need fast inference (PLDM replanning every step is ~4× slower). Conversely, <b>latent world-model planning wins decisively</b> on <b>unseen spatial layouts</b>, <b>scarce data</b>, and <b>suboptimal/random exploration logs</b>, while matching top model-free methods on trajectory stitching. PLDM also served as the exact end-to-end reference that LeWM simplified from 6 loss weights to 1.</p>

<p><b>3. Generative latent-diffusion alternative — Navigation World Model (NWM)</b> (Bar et al., CVPR 2025) <a href="#ref-20">[20]</a> shows what happens when you keep a visual decoder (Stable Diffusion VAE + a 1B-parameter <b>Conditional Diffusion Transformer, CDiT</b> with 4× fewer FLOPs than standard DiT):</p>

<figure class="wide paper-fig" id="fig-paper-nwm">
  <div class="paper-canvas">
    <img src="assets/latent-wm/26-nwm-cdit.webp" alt="NWM Figure 1 showing (a) CDiT conditioned on navigation delta-x, delta-y, delta-phi, k, (b) ranking synthesized indoor corridor videos against a recycling-bin goal image, and (c) simulating unknown outdoor environments" loading="lazy"/>
  </div>
  <figcaption><b>Figure 27. Navigation World Model (NWM): planning by synthesizing video rollouts.</b> (a) CDiT takes past frames plus navigation delta $(\Delta x, \Delta y, \Delta\phi, k)$ and denoises future frames. (b) Two candidate trajectories down an indoor hallway are simulated out to $t=16$ and scored against the goal image (blue &amp; grey recycling bins); the top path hits the bins (green Score), while the turn-around path fails (red Score). (c) Single-image imagination in unknown outdoor environments. <span class="fig-credit">Source: Bar, Zhou, Tran, Darrell &amp; LeCun, Navigation World Models, CVPR 2025, Fig. 1 (p. 1), arXiv:2412.03572.</span></figcaption>
</figure>

<p><b>Contrast with JEPA world models:</b> NWM's rollouts are directly inspectable by humans (you literally see the recycling bins appear at $t=16$), but every candidate rollout requires iterative diffusion denoising—orders of magnitude heavier than a single forward pass of LeWM or DINO-WM.</p>

<h3>5.3 "Predictive ≠ plannable": Temporal Straightening, HWM, and the 2026 geometry fixes</h3>
<p class="role-note"><b>Role in the big picture:</b> Solves the #1 failure mode of 2025 JEPA planners—discovering why zero prediction error still produces terrible plans, and fixing both local latent curvature and long-horizon search.</p>

<p>A subtle trap haunted early JEPA world models: you can train a predictor with near-zero MSE on $(z_t, a_t) \to z_{t+1}$ and <i>still fail miserably at planning</i>. Why? Because the planner minimizes Euclidean distance $\|\hat{z}_H - z_g\|_2$, implicitly assuming that straight-line distance in latent space tracks <i>how many robot actions separate two states</i>. Look at what actually happens in frozen DINO features when an agent walks through a doorway in a wall:</p>

<figure class="wide paper-fig" id="fig-paper-straighten">
  <div class="paper-canvas">
    <img src="assets/latent-wm/28-temporal-straightening.png" alt="Temporal Straightening Figure 1 comparing Original Space trajectories through a wall doorway, tangled hairpin PCA(DINO) curves, and cleanly unrolled PCA(Ours) straight lines" loading="lazy"/>
  </div>
  <figcaption><b>Figure 28. Why accurate SSL features still break latent planning—and how Temporal Straightening fixes them.</b> Left: three clean paths passing through a doorway in physical space. Middle: PCA of frozen DINO features twists all three paths into a folded hairpin—so a Euclidean gradient shortcut slices straight across impossible states. Right: adding a curvature penalty unrolls the latent manifold so Euclidean distance matches geodesic action distance. <span class="fig-credit">Source: Wang et al., Temporal Straightening for Latent Planning, ICML 2026, Fig. 1 (p. 1), arXiv:2603.12231.</span></figcaption>
</figure>

<p><b>Temporal Straightening</b> (Wang et al., ICML 2026) <a href="#ref-21">[21]</a> adds a tiny geometric curvature penalty on consecutive latent displacements $\Delta z_t = z_{t+1} - z_t$ during joint JEPA training, making latent trajectories locally straight and unlocking fast, stable gradient-based planning:</p>

$$\mathcal{L}_{\text{straight}} = \sum_{t} \left(1 - \frac{\Delta z_t^\top \Delta z_{t+1}}{\|\Delta z_t\|_2\,\|\Delta z_{t+1}\|_2 + \epsilon}\right) \qquad \text{(or second-difference penalty }\|\Delta z_{t+1} - \Delta z_t\|_2^2\text{)}$$

<p><b>Solving long horizons — Hierarchical World Models (HWM)</b> (CoRL 2026) <a href="#ref-22">[22]</a> attacks V-JEPA 2's second bottleneck: single-step autoregressive search collapses over multi-stage tasks because compounding error and exponential search trees explode after ~10 steps. Look at HWM's two-scale nested architecture:</p>

<figure class="wide paper-fig" id="fig-paper-hwm">
  <div class="paper-canvas">
    <img src="assets/latent-wm/29-hwm-hierarchy.png" alt="HWM Figure 2 showing shared encoder E, high-level world model F(2) with macro-actions l_t1..l_tH minimizing L_high to z_goal, and low-level world model F(1) with primitive actions a_1..a_h minimizing L_low to first subgoal z_hat_t2" loading="lazy"/>
  </div>
  <figcaption><b>Figure 29. Hierarchical Planning with Latent World Models (HWM).</b> Shared encoder $E$ maps start $s_1$ and $s_{\text{goal}}$ into one latent space. Top lane: high-level world model $F^{(2)}$ searches over compressed latent macro-actions $l_{t_1}\dots l_{t_H}$ to minimize $\mathcal{L}_{\text{high}}$ to $z_{\text{goal}}$. Bottom lane: low-level world model $F^{(1)}$ searches over primitive actions $a_1\dots a_h$ to hit the <i>first high-level subgoal</i> $\hat{z}_{t_2}$ via $\mathcal{L}_{\text{low}}$. <span class="fig-credit">Source: Hierarchical Planning with Latent World Models, CoRL 2026, Fig. 2 (p. 3), arXiv:2604.03208.</span></figcaption>
</figure>

<p>On real Franka pick-and-place from a single goal image, HWM jumps from <b>0%</b> (single-level latent planning) to <b>70% success</b> while cutting planning compute by <b>up to $3\times$</b>. Four companion 2026 papers attack the same "predictive ≠ plannable" gap from complementary angles:</p>
<ul>
  <li><b>RC-aux</b> (NeurIPS 2026) <a href="#ref-23">[23]</a>: Adds multi-horizon open-loop prediction plus a budget-conditioned <i>reachability classifier</i> trained with hard negatives on top of LeWM—penalizing Euclidean shortcuts that are dynamically unreachable within $H$ steps.</li>
  <li><b>TD-JEPA</b> (2026) <a href="#ref-24">[24]</a>: Mines a directed <i>temporal-distance</i> cost directly from reward-free trajectory ordering (same-trajectory forward pairs = positives) on the LeWM backbone.</li>
  <li><b>D-JEPA</b> (2026): Trains a permutation-equivariant ordinal ranker that directly scores which candidate future will execute successfully (<b>87.89%</b> PushT, <b>+15.04 pts</b> RoboTwin, <b>+17 pts</b> real robot).</li>
  <li><b>VLWM</b> (2026): Predicts latents across variable-length action sequences with a horizon curriculum, gaining <b>+13%</b> average success over LeWM.</li>
</ul>

<h3>5.4 Adaptation, uncertainty, structure, and world models as verifiers (Clusters H, I, J)</h3>
<p class="role-note"><b>Role in the big picture:</b> Patches the remaining real-world deployment cracks—dynamics shift, stochasticity, partial observability, object slots, and using a world model as a runtime critic for generative policies.</p>

<ul>
  <li><b>Adaptation &amp; Memory (Cluster H):</b> <b>JEPA-TTT</b> (NeurIPS 2026) <a href="#ref-25">[25]</a> adapts <i>only</i> the predictor at test time using dense online replay while keeping encoder/heads frozen—cutting latent error by <b>83%</b> and boosting planning by <b>+153%</b> across 8 dynamics shifts; <b>AdaJEPA</b> takes one gradient step per MPC replan; <b>Flow-JEPA</b> replaces deterministic point regression with flow-matching over latent trajectories (clean 86% → <b>92%</b>, noisy 67% → <b>86%</b>); <b>MemWM</b> conditions the predictor on a content-addressable memory bank via AdaLN to match DINO-WM (<b>89.9%</b> vs. 89.3%) with ~4× fewer trainable parameters; <b>Safety Gaps</b> (2025) introduces mutual-information diagnostics for estimation vs. prediction gaps on a Franka arm.</li>
  <li><b>Structure &amp; Physics Priors (Cluster I):</b> <b>Slot-JEPA</b> decomposes dense JEPA features into semantic object slots + spatial masks (with unbalanced optimal transport) to keep DINO-WM's spatial precision at LeWM-like token speed; <b>Phys-JEPA</b> &amp; <b>PIWM</b> split latents into physics-constrained + residual subspaces; <b>ThinkJEPA</b> pairs a dense JEPA dynamics branch with a sparse VLM "thinker" for long-horizon semantics.</li>
  <li><b>World Models as Tools/Verifiers (Cluster J):</b> Instead of replacing policies, latent world models can <i>score and steer</i> generative models: <b>WMReward</b> (CVPR 2026) uses V-JEPA 2 surprise to steer video diffusion to <b>62.64%</b> (1st place PhysicsIQ); <b>FOREWARN</b> (RSS 2025) aligns a VLM to latent dynamics for runtime steering of generative robot policies; <b>ReL-NWM</b> runs navigation world modeling in DINOv3 space on a real Unitree G1 humanoid.</li>
</ul>

<figure class="wide" id="tbl-planning">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr>
          <th>Model</th>
          <th>Encoder</th>
          <th>Latent representation</th>
          <th>Planner</th>
          <th>Verified cost &amp; headline result</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">DINO-WM <a href="#ref-18">[18]</a></td><td>DINOv2 (frozen)</td><td>Dense patch grid</td><td>CEM</td><td>53 s / plan (100×10); patch 0.90 vs. CLS 0.44 PushT</td></tr>
        <tr><td class="row-key">V-JEPA 2-AC <a href="#ref-15">[15]</a></td><td>V-JEPA 2 ViT-g (frozen)</td><td>Patch tokens</td><td>CEM (800)</td><td>16 s / action vs. 4 min Cosmos; 80% real Franka P&amp;P cup</td></tr>
        <tr><td class="row-key">PLDM <a href="#ref-19">[19]</a></td><td>End-to-end (VICReg + IDM)</td><td>Learned vector</td><td>MPPI</td><td>~4× slower than RL; best unseen-layout generalization</td></tr>
        <tr><td class="row-key cell-hi">LeWM <a href="#ref-17">[17]</a></td><td class="cell-hi">End-to-end (SIGReg)</td><td class="cell-hi">One 192-d vector</td><td>CEM</td><td class="cell-hi">0.98 s vs. 47 s DINO-WM (~48×); 90 vs. 13 fixed-FLOP PushT</td></tr>
        <tr><td class="row-key">NWM <a href="#ref-20">[20]</a></td><td>SD-VAE + CDiT (1B)</td><td>Diffusion image latent</td><td>Rank / CEM</td><td>Visual video rollouts; 4× fewer FLOPs than standard DiT</td></tr>
        <tr><td class="row-key">HWM <a href="#ref-22">[22]</a></td><td>2-scale JEPA WM</td><td>Latents + macro-actions</td><td>Nested CEM</td><td>70% vs. 0% real Franka P&amp;P; up to 3× less compute</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 7. Goal-conditioned latent planning models side by side.</b> The central engineering trade-off is unmistakable: spatial patch grids win on contact precision but cost tens of seconds per plan, while compact end-to-end vectors plan in under a second but require geometric/hierarchical structure (Section 5.3) to stay plannable.</figcaption>
</figure>
</section>

<!-- ==================== PART 6: LATENT ACTIONS & WAMs ==================== -->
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

<p><b>Big picture for Part 6:</b> Parts 3–5 still assumed every training trajectory came with explicit robot joint/action labels $a_t$. Teleoperation datasets are tiny, whereas internet video of humans cooking, folding, and assembling objects is effectively infinite—just missing action labels. Part 6 unlocks unlabeled video by learning an unsupervised <b>latent action</b> $\tilde{a}_t$ capturing "what changed between $o_t$ and $o_{t+k}$," tracing four progressively cleaner definitions: <b>pixel VQ codes</b> (Genie &amp; LAPA, 6.1) → <b>language-disentangled DINOv2 codes</b> (UniVLA, 6.2) → <b>compressed optical flow</b> (Motus, 6.2) → <b>leakage-free JEPA future targets</b> (VLA-JEPA &amp; La-JEPA, 6.3).</p>

<figure class="wide" id="fig-part6-big">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 232" role="img" aria-label="Part 6 big picture: inverse-forward latent action bottleneck vs leakage-free VLA-JEPA">
      <rect class="n-pn" x="14" y="14" width="438" height="204" rx="4"/>
      <text class="fl-b" x="233" y="36" text-anchor="middle">(a) 6.1–6.2: Latent-action bottleneck (Genie · LAPA · UniVLA)</text>

      <rect class="n-gr" x="28" y="66" width="76" height="44" rx="4"/>
      <text class="fl" x="66" y="85" text-anchor="middle"><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2">, </tspan><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t+k</tspan></text>
      <text class="fs" x="66" y="101" text-anchor="middle">unlabeled</text>
      <line class="edge" x1="104" y1="88" x2="128" y2="88" marker-end="url(#arr)"/>

      <rect class="n-bl" x="128" y="66" width="78" height="44" rx="4"/>
      <text class="fl-b" x="167" y="85" text-anchor="middle">Inverse</text>
      <text class="fs" x="167" y="101" text-anchor="middle">encoder</text>
      <line class="edge" x1="206" y1="88" x2="228" y2="88" marker-end="url(#arr)"/>

      <rect class="n-hi" x="228" y="66" width="76" height="44" rx="4"/>
      <text class="fl-b" x="266" y="85" text-anchor="middle">Code <tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan></text>
      <text class="fs" x="266" y="101" text-anchor="middle">VQ / flow</text>
      <line class="edge" x1="304" y1="88" x2="326" y2="88" marker-end="url(#arr)"/>

      <rect class="n-bl" x="326" y="66" width="110" height="44" rx="4"/>
      <text class="fl-b" x="381" y="85" text-anchor="middle">Forward</text>
      <text class="fs" x="381" y="101" text-anchor="middle">(<tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2">, </tspan><tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2">) → </tspan><tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">t+k</tspan></text>

      <path class="edge-dash" d="M66,110 V142 H381 V110" marker-end="url(#arr-g)"/>
      <text class="fs" x="223" y="159" text-anchor="middle">Tight bottleneck forces <tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> to capture only "what changed"</tspan></text>

      <rect class="n-wh" x="28" y="176" width="408" height="28" rx="3"/>
      <text class="fs" x="232" y="194" text-anchor="middle">Pretrain VLM to predict <tspan class="fm">ã</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> → fine-tune small robot head</tspan></text>

      <rect class="n-pn" x="468" y="14" width="438" height="204" rx="4"/>
      <text class="fl-b" x="687" y="36" text-anchor="middle">(b) 6.3: Leakage-free VLA-JEPA (2026)</text>

      <rect class="n-gr" x="482" y="56" width="84" height="44" rx="4"/>
      <text class="fl" x="524" y="75" text-anchor="middle"><tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t</tspan><tspan dy="-2"> + text</tspan></text>
      <text class="fs" x="524" y="91" text-anchor="middle">current only</text>
      <line class="edge" x1="566" y1="78" x2="590" y2="78" marker-end="url(#arr)"/>

      <rect class="n-bl" x="590" y="56" width="96" height="44" rx="4"/>
      <text class="fl-b" x="638" y="75" text-anchor="middle">VLA</text>
      <text class="fs" x="638" y="91" text-anchor="middle">latent action</text>
      <line class="edge" x1="686" y1="78" x2="710" y2="78" marker-end="url(#arr)"/>

      <rect class="n-hi" x="710" y="56" width="96" height="44" rx="4"/>
      <text class="fl-b" x="758" y="75" text-anchor="middle">Predictor</text>
      <text class="fs" x="758" y="91" text-anchor="middle">→ <tspan class="fm">ẑ</tspan><tspan font-size="8.5" dy="2">t+k</tspan></text>

      <rect class="n-op" x="482" y="132" width="84" height="44" rx="4"/>
      <text class="fl-b" x="524" y="151" text-anchor="middle">Future <tspan class="fm">o</tspan><tspan font-size="8.5" dy="2">t+k</tspan></text>
      <text class="fs" x="524" y="167" text-anchor="middle">target only</text>
      <line class="edge" x1="566" y1="154" x2="590" y2="154" marker-end="url(#arr)"/>

      <rect class="n-op" x="590" y="132" width="96" height="44" rx="4"/>
      <text class="fl-b" x="638" y="151" text-anchor="middle">Target enc.</text>
      <text class="fs" x="638" y="167" text-anchor="middle">stop-grad</text>

      <rect class="n-rd" x="830" y="94" width="66" height="44" rx="4"/>
      <text class="fl-b" x="863" y="113" text-anchor="middle">JEPA</text>
      <text class="fs" x="863" y="129" text-anchor="middle">loss</text>
      <line class="edge" x1="806" y1="78" x2="830" y2="104" marker-end="url(#arr)"/>
      <line class="edge" x1="686" y1="154" x2="830" y2="128" marker-end="url(#arr)"/>

      <rect class="n-wh" x="482" y="182" width="414" height="24" rx="3"/>
      <text class="fs" x="689" y="198" text-anchor="middle">Future frames never enter the VLA—zero temporal leakage</text>
    </svg>
  </div>
  <figcaption><b>Figure 30. Part 6 big picture: how unlabeled video trains language-conditioned robot policies.</b> (a) Inverse-forward bottlenecks infer discrete or continuous pseudo-actions. (b) VLA-JEPA eliminates the inverse encoder altogether by supervising latent actions directly against future JEPA embeddings.</figcaption>
</figure>

<h3>6.1 Pixel-VQ latent actions: Genie (ICML 2024) and LAPA (ICLR 2025)</h3>
<p class="role-note"><b>Role in the big picture:</b> Proves you can discover a discrete "virtual joystick" from unlabeled video alone via an information bottleneck, then transfer that exact recipe to pretrain generalist robot VLAs 30× more efficiently.</p>

<p><b>Genie</b> (Bruce et al., ICML 2024) <a href="#ref-26">[26]</a> trained an <b>11B-parameter</b> interactive world model on 30,000 hours of filtered unlabeled 2D platformer and robotics video with <i>zero action or text labels</i>:</p>

<figure class="wide paper-fig" id="fig-paper-genie">
  <div class="paper-canvas">
    <div class="paper-pair paper-pair--equal">
      <div class="paper-sub">
        <img src="assets/latent-wm/30-genie-overview.png" alt="Genie Figure 3 showing T input frames splitting into blue Video tokenizer (tokens z) and yellow Latent action model (actions a_tilde) feeding orange Dynamics model" loading="lazy"/>
        <div class="sub-cap">(a) Genie three-component architecture (Fig. 3)</div>
      </div>
      <div class="paper-sub">
        <img src="assets/latent-wm/31-genie-lam-vq.png" alt="Genie Figure 5 showing LAM Encoder taking past frames x_1:t and x_t+1 to VQ code a_t, LAM Decoder taking skip-connected x_1:t plus a_t to reconstruct x_hat_t+1" loading="lazy"/>
        <div class="sub-cap">(b) Inside the Latent Action Model (LAM) with |A|=8 VQ codes (Fig. 5)</div>
      </div>
    </div>
  </div>
  <figcaption><b>Figure 31. Genie's unsupervised Latent Action Model (LAM).</b> Look at the bottom skip arrow in panel (b): because the LAM Decoder already receives the past frames $x_{1:t}$ directly, and the bottleneck $a_t$ can only pick 1 of <b>8 discrete VQ codes</b> ($|\mathcal{A}| = 8$), $a_t$ cannot memorize pixels—it is forced to encode pure motion semantics ("jump," "move right"). At inference, a human presses keys 0–7 to play any image like a video game. <span class="fig-credit">Source: Bruce et al., Genie, ICML 2024, Figs. 3 &amp; 5 (pp. 3–4), arXiv:2402.15391.</span></figcaption>
</figure>

<p><b>LAPA (Latent Action Pretraining for Actions)</b> (Ye et al., ICLR 2025) <a href="#ref-27">[27]</a> turned Genie's LAM directly into a 3-stage VLA pretraining pipeline:</p>

<figure class="wide paper-fig" id="fig-paper-lapa">
  <div class="paper-canvas">
    <img src="assets/latent-wm/32-lapa-pipeline.png" alt="LAPA Figure 2 showing 1. Latent Action Quantization on water bottle frame pair (x_1, x_2) with VQ codebook, 2. Latent Pretraining VLM on instruction Knock down the water bottle, and 3. Action Finetuning on real robot sink task" loading="lazy"/>
  </div>
  <figcaption><b>Figure 32. LAPA's three-stage latent-action VLA pipeline.</b> Stage 1 learns a discrete latent-action codebook from unlabeled frame pairs $(x_1, x_2)$. Stage 2 pretrains a VLM (LWM-Chat) to predict latent action $z_1$ from $(x_1, \text{text})$. Stage 3 swaps the latent head for a real robot action head $a_1$ and fine-tunes on a small teleoperated robot dataset. <span class="fig-credit">Source: Ye et al., LAPA, ICLR 2025, Fig. 2 (p. 4), arXiv:2410.11758.</span></figcaption>
</figure>

<p><b>Honest empirical picture from LAPA Table 1 (Language Table, p. 6):</b> LAPA achieves <b>+6.22%</b> over OpenVLA on real robots at <b>&gt;30× better pretraining efficiency</b> and shows positive transfer even from human-only video. In controlled simulation (Table 1), LAPA crushes every action-free baseline—Scratch (15.6% in-dom seen), UniPi (22.0%), and VPT (44.0%)—reaching <b>62.0%</b> in-domain seen, <b>73.2%</b> cross-task seen, and <b>33.6%</b> cross-environment seen; yet a fully action-labeled VLA upper bound still leads cross-environment (64.8% vs. 33.6%). Why? Because pixel-level VQ reconstruction still wastes codes on camera shake and background distractions.</p>

<h3>6.2 Task-centric feature codes &amp; optical flow: UniVLA (RSS 2025) and Motus (2025)</h3>
<p class="role-note"><b>Role in the big picture:</b> Solves LAPA's pixel-distractor problem in two distinct ways—UniVLA moves latent actions into frozen DINOv2 feature space disentangled by language, while Motus compresses optical flow into embodiment-agnostic "delta actions" inside a 5-mode Mixture-of-Transformers.</p>

<p><b>UniVLA</b> (Bu et al., RSS 2025) <a href="#ref-28">[28]</a> observed that pixel VQ codes waste capacity modeling <i>"task-irrelevant dynamics, such as movements of non-ego agents or unpredictable camera shifts."</i> Its clean two-stage solution lives inside frozen DINOv2 space:</p>

<figure class="wide paper-fig" id="fig-paper-univla">
  <div class="paper-canvas">
    <div class="paper-stack">
      <div class="paper-sub">
        <img src="assets/latent-wm/33-univla-latent-action.png" alt="UniVLA Figure 2 showing Stage 1 DINOv2 + frozen T5 instruction learning green task-irrelevant codes a_TI, copying weights to Stage 2 to isolate red task-centric codes a_TC" loading="lazy"/>
        <div class="sub-cap">(a) Two-stage task-centric latent actions in DINOv2 space (Fig. 2)</div>
      </div>
      <div class="paper-sub">
        <img src="assets/latent-wm/34-univla-policy.png" alt="UniVLA Figure 3 showing Third-view RGB through DINOv2+SigLIP and Task Instruction into Autoregressive Transformer emitting latent action tokens decoded per heterogeneous robot embodiment" loading="lazy"/>
        <div class="sub-cap">(b) Cross-embodiment policy + lightweight Action Decoder (Fig. 3)</div>
      </div>
    </div>
  </div>
  <figcaption><b>Figure 33. UniVLA's disentangled DINOv2 latent actions and cross-embodiment VLA policy.</b> (a) Stage 1 feeds frozen DINOv2 patch features plus frozen T5 task instructions so green codes $a_{\text{TI}}$ absorb all task-irrelevant camera/background motion; Stage 2 freezes Stage 1 and adds red codes $a_{\text{TC}}$ that capture <i>only</i> the task-relevant action. (b) An autoregressive Prismatic-7B VLM predicts discrete tokens <code>&lt;ACT_1&gt;..&lt;ACT_C&gt;</code>, and a tiny embodiment-specific Action Decoder maps them to any robot arm or navigation base. <span class="fig-credit">Source: Bu et al., UniVLA, RSS 2025, Figs. 2–3 (pp. 3–4), arXiv:2505.06111.</span></figcaption>
</figure>

<p>Moving from pixels to disentangled DINOv2 codes yields massive gains over OpenVLA at <b>&lt;1/20 pretraining compute</b>: <b>+18.5%</b> on LIBERO (<b>95.2%</b> avg), <b>+29.6%</b> on navigation, and <b>+36.7%</b> on real robots.</p>

<p><b>Motus</b> (Bi et al., 2025) <a href="#ref-29">[29]</a> goes even further, unifying video world modeling, VLA control, inverse dynamics, and video generation inside a single <b>Tri-model Mixture-of-Transformers (MoT)</b> with optical-flow latent actions:</p>

<figure class="wide paper-fig" id="fig-paper-motus">
  <div class="paper-canvas">
    <div class="paper-pair paper-pair--wide-left">
      <div class="paper-sub">
        <img src="assets/latent-wm/35-motus-five-modes.webp" alt="Motus Figure 1 showing Tri-model Joint Attention across Video Gen Model with noise level tau_v, Action Expert with noise level tau_a, and frozen Pre-trained VLM Understanding Expert" loading="lazy"/>
        <div class="sub-cap">(a) Tri-model Joint Attention with independent noise levels $\tau_v, \tau_a$ (Fig. 1)</div>
      </div>
      <div class="paper-sub">
        <img src="assets/latent-wm/36-motus-flow-delta.webp" alt="Motus Figure 3 showing DPFlow optical flow compressed by DC-AE and Encoder into latent action z_t and decoded back to optical flow" loading="lazy"/>
        <div class="sub-cap">(b) Optical-flow "delta action" via DPFlow + DC-AE (Fig. 3)</div>
      </div>
    </div>
  </div>
  <figcaption><b>Figure 34. Motus: one unified World-Action Model operating in five modes.</b> (a) Three specialized experts—Video Gen Model (conditioned on noise $\tau_v$), Action Expert ($\tau_a$), and frozen VLM Understanding Expert—exchange context via <i>Tri-model Joint Attention</i>. Setting which streams are clean vs. noisy switches seamlessly among 5 modes: World Model (clean $a$, denoise video), VLA (denoise $a$), IDM (clean video, denoise $a$), video generation, or joint video+action co-generation. (b) Optical flow (<code>DPFlow</code>) compressed through a Deep Compression Autoencoder (<code>DC-AE</code>) defines an appearance-free continuous latent action $z_t$. <span class="fig-credit">Source: Bi et al., Motus, 2025, Figs. 1 &amp; 3 (pp. 2, 5), arXiv:2512.13030.</span></figcaption>
</figure>

<p>Trained with a 3-phase schedule over a 6-layer data pyramid, Motus reports <b>+15%</b> over X-VLA and <b>+45%</b> over $\pi_{0.5}$ in simulation, plus <b>+11–48%</b> in real-world scenarios.</p>

<h3>6.3 Leakage-free JEPA VLAs: VLA-JEPA, La-JEPA, and ACT-JEPA (2026)</h3>
<p class="role-note"><b>Role in the big picture:</b> Closes the loop between Part 4 (JEPA) and Part 6 (VLAs)—eliminating the two-stage inverse encoder completely so future frames never leak into the policy, while introducing compact non-VLM JEPA policies.</p>

<p>Notice a structural flaw shared by Genie, LAPA, and UniVLA: their Stage-1 inverse encoder takes <i>both</i> $o_t$ and $o_{t+k}$ as input, creating a subtle risk of appearance or temporal leakage into the latent action codebook. <b>VLA-JEPA</b> (Sun et al., 2026) <a href="#ref-30">[30]</a> deletes the inverse encoder entirely—following one iron rule: <i>"future information is used solely as supervision targets, never as input."</i></p>

<figure class="paper-fig" id="fig-paper-vlajepa">
  <div class="paper-canvas">
    <img src="assets/latent-wm/37-vla-jepa-arch.png" alt="VLA-JEPA Figure 1 showing current frame I_t into V-JEPA Encoder (E_t) and VLA (Latent action), Projector mapping both to predicted E_hat_t+1, compared via loss L against future frame I_t+1 encoded only by right-hand V-JEPA target encoder" loading="lazy"/>
  </div>
  <figcaption><b>Figure 35. VLA-JEPA leakage-free JEPA pretraining for Vision-Language-Action models.</b> Trace the three bottom circles: current frame $I_t$ feeds the frozen/student V-JEPA encoder ($E_t$) and the VLA backbone (emitting latent action tokens); a Predictor/Projector maps $(E_t, \text{latent action}) \to \hat{E}_{t+1}$; future frame $I_{t+1}$ enters <i>only</i> the right-hand target encoder ($E_{t+1}$) for supervision loss $L$. <span class="fig-credit">Source: Sun et al., VLA-JEPA, 2026, Fig. 1 (p. 2), arXiv:2602.10098.</span></figcaption>
</figure>

<p><b>The compact counter-trend (Cluster K):</b> Do you even need a 7B VLM backbone for strong manipulation? <b>La-JEPA</b> (2026) <a href="#ref-31">[31]</a> freezes a <b>V-JEPA 2.1</b> encoder and trains a lightweight policy transformer from scratch to predict <i>both</i> future features and actions during training—then drops feature prediction at inference for fast execution, setting SOTA among policies without embodied pretraining on <b>RoboTwin 2.0</b> (clean &amp; randomized) and <b>LIBERO-Plus</b>. Similarly, <b>ACT-JEPA</b> (2025) jointly predicts action chunks and latent observation trajectories end-to-end (up to 40% better world-model understanding).</p>

<figure class="wide" id="tbl-wam">
  <div class="table-wrap">
    <table class="cvpr-table compact">
      <thead>
        <tr>
          <th>Method (VLA-JEPA Table 1, p. 6)</th>
          <th>Latent-action signal</th>
          <th>Spatial</th>
          <th>Object</th>
          <th>Goal</th>
          <th>Long</th>
          <th>LIBERO Avg ↑</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">LAPA (ICLR '25)</td><td>Pixel VQ codebook</td><td>73.8</td><td>74.6</td><td>58.8</td><td>55.4</td><td>65.7</td></tr>
        <tr><td class="row-key">villa-X</td><td>Latent action VLA</td><td>97.5</td><td>97.0</td><td>91.5</td><td>74.5</td><td>90.1</td></tr>
        <tr><td class="row-key">$\pi_0$</td><td>Flow-matching VLA</td><td>96.8</td><td>98.8</td><td>95.8</td><td>85.2</td><td>94.2</td></tr>
        <tr><td class="row-key cell-hi">UniVLA (RSS '25)</td><td class="cell-hi">2-stage DINOv2 VQ</td><td>96.5</td><td>96.8</td><td>95.6</td><td>92.0</td><td class="cell-hi">95.2</td></tr>
        <tr><td class="row-key">$\pi_{0.5}$</td><td>Co-trained VLA</td><td>98.8</td><td>98.2</td><td>98.0</td><td>92.4</td><td>96.9</td></tr>
        <tr><td class="row-key">OpenVLA-OFT</td><td>Optimized fine-tune</td><td>97.6</td><td>98.4</td><td>97.9</td><td>94.5</td><td>97.1</td></tr>
        <tr><td class="row-key cell-hi">VLA-JEPA (2026)</td><td class="cell-hi">Leakage-free JEPA targets</td><td>96.2</td><td class="cell-hi">99.6</td><td>97.2</td><td class="cell-hi">95.8</td><td class="cell-hi">97.2 (96.1 w/o human vid)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 8. Shared LIBERO comparison across latent-action and frontier VLAs (VLA-JEPA Table 1, p. 6).</b> Notice the clean trend in latent-action signal: pixel VQ (65.7%) → DINOv2 task-centric codes (95.2%) → leakage-free JEPA targets (97.2%). <i>Benchmark warning:</i> standard LIBERO is now saturated at 95–97%; harder robustness suites (LIBERO-Plus, RoboTwin 2.0) and real-robot evaluations carry much stronger signal. Source: Sun et al., arXiv:2602.10098.</figcaption>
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

<p><b>Big picture for Part 7:</b> Autonomous driving faces the exact same bottleneck as manipulation: millions of miles of cheap multi-view camera logs, but expensive 3D bounding-box and HD-map annotations. Latent world models enter end-to-end driving in three roles: (1) <b>free auxiliary self-supervision</b> predicting next-frame scene latents conditioned on the ego car's planned waypoints (<code>LAW</code>, <code>World4Drive</code>, <code>Auto-JEPA</code>), (2) <b>imagined rollouts for RL fine-tuning &amp; latent chain-of-thought</b> (<code>WorldRFT</code>, <code>DreamerAD</code>, <code>LCDrive</code>, <code>LatentDriver</code>), and (3) <b>4D pretraining, occupancy forecasting, &amp; synthetic data</b> (<code>DriveWorld</code>, <code>RenderWorld</code>, <code>DriveDreamer4D</code>, <code>DualTopo</code>).</p>

<p><b>LAW (Enhancing End-to-End Autonomous Driving with Latent World Model)</b> (Li et al., ICLR 2025) <a href="#ref-32">[32]</a> demonstrates the cleanest JEPA-style transfer into driving:</p>

<figure class="wide paper-fig" id="fig-paper-law">
  <div class="paper-canvas">
    <img src="assets/latent-wm/38-law-driving-wm.png" alt="LAW Figure 2 showing top multi-view camera pipeline at T producing Visual Latents and Waypoints fused into Action-aware Latents fed to Latent World Model supervised by T+1 Visual Latents, plus bottom comparison of Perception-free Perspective-view vs Perception-based BEV" loading="lazy"/>
  </div>
  <figcaption><b>Figure 36. LAW: ego-action-conditioned latent world model for end-to-end driving.</b> Top row: six multi-view cameras at $T$ encode into Visual Latents; the Waypoint Decoder predicts future ego waypoints; fusing Visual Latents + predicted waypoints forms <i>Action-aware Latents</i> fed into the orange Latent World Model to predict next-frame latents, supervised for free (green arrows) by the real $T+1$ Visual Latents. Bottom row: works identically with <b>Perception-free Perspective-view features</b> (bottom-left, zero 3D box/map labels) or <b>Perception-based BEV features</b> (bottom-right). <span class="fig-credit">Source: Li et al., LAW, ICLR 2025, Fig. 2 (p. 4), arXiv:2406.08481.</span></figcaption>
</figure>

<ol class="fig-walk">
  <li><b>Why conditioning on planned waypoints matters:</b> Because the latent world model receives the planner's own proposed trajectory $\tau_t$, gradients from the future-latent prediction loss flow straight back through $\tau_t$ and the encoder—teaching the car the physical consequences of steering and braking without a single 3D box label.</li>
  <li><b>Zero pixel decoder:</b> Just like V-JEPA 2-AC and LeWM, LAW never decodes camera images—adding negligible inference overhead (the world model is discarded at deployment!). On nuScenes (perception-based), LAW hits <b>0.49 m</b> average L2 error and <b>0.19%</b> collision rate; on NAVSIM v1 completely <i>perception-free</i>, it reaches <b>84.6 PDMS</b>.</li>
  <li><b>How 2025–2026 driving papers build on LAW (Clusters L &amp; M):</b> <b>World4Drive</b> (ICCV 2025) adds intention-aware physical latents to select trajectories whose imagined futures match (85.1 PDMS, −46.7% collision, 3.75× faster convergence); <b>WorldRFT</b> (2025) adds reinforcement fine-tuning inside latent imagination (nuScenes collision 0.30% → 0.05%, 87.8 PDMS); <b>DreamerAD</b> (2026) runs RL inside a latent driving world model (87.7 EPDMS, 80× speedup vs. pixel video); <b>Auto-JEPA</b> (2026) models continuous intent in JEPA space (91.3 PDMS v1, 89.1 EPDMS v2); <b>LCDrive</b> interleaves action proposals and world-model tokens as latent chain-of-thought; <b>LatentDriver</b> achieves expert-level closed-loop driving on Waymax; while <b>DriveWorld</b> (CVPR 2024), <b>RenderWorld</b> (3D Gaussian splatting), and <b>DriveDreamer4D</b> use world models for 4D pretraining and novel-trajectory synthesis.</li>
</ol>

<figure class="wide" id="tbl-driving">
  <div class="table-wrap">
    <table class="cvpr-table compact">
      <thead>
        <tr>
          <th>Driving planner</th>
          <th>Role of latent WM</th>
          <th>Benchmark</th>
          <th>Reported score</th>
          <th>Source &amp; caveat</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">LAW (perception-free) <a href="#ref-32">[32]</a></td><td>Auxiliary future-latent loss</td><td>NAVSIM v1</td><td>84.6 PDMS</td><td>LAW Table 2 (re-reported as 83.8 in World4Drive Table 2)</td></tr>
        <tr><td class="row-key">World4Drive (ICCV '25)</td><td>Intention-aware physical latent WM</td><td>NAVSIM v1</td><td>85.1 PDMS</td><td>World4Drive Table 2 (−46.7% collision vs. baseline)</td></tr>
        <tr><td class="row-key">WorldRFT (2025)</td><td>Latent WM + RL fine-tuning</td><td>NAVSIM v1</td><td>87.8 PDMS</td><td>WorldRFT p. 1 (vs. 88.1 DiffusionDrive; nuScenes 0.05% coll.)</td></tr>
        <tr><td class="row-key cell-hi">Auto-JEPA (2026)</td><td class="cell-hi">JEPA continuous-intent WM</td><td>NAVSIM v1 / v2</td><td class="cell-hi">91.3 PDMS / 89.1 EPDMS</td><td>Auto-JEPA p. 1</td></tr>
        <tr><td class="row-key">DreamerAD (2026)</td><td>Imagined RL in latent driving WM</td><td>NAVSIM v2</td><td>87.7 EPDMS</td><td>DreamerAD p. 1 (80× speed-up vs. pixel video)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 9. Driving planners powered by latent world models on NAVSIM.</b> <i>Benchmark discipline rule:</i> NAVSIM v1 (<code>PDMS</code>) and v2 (<code>EPDMS</code>) are incompatible scales, and re-run baselines routinely shift (LAW 84.6 vs. 83.8)—always compare methods within one controlled table and remember that open-loop metrics are weaker proxies than closed-loop simulators like Waymax.</figcaption>
</figure>
</section>

<!-- ==================== PART 8: MASTER SYNTHESIS & GAPS ==================== -->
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

<p><b>Big picture for Part 8:</b> Placing all 78 papers onto one 2D grid—<b>where prediction lives</b> (rows) against <b>what the model is used for</b> (columns)—reveals the structural arc of the entire 2018–2026 decade in a single glance: moving down the rows strips away pixel decoders and reward dependence, shifting the burden onto self-supervised representation quality and anti-collapse geometry.</p>

<figure class="wide" id="tbl-master-taxonomy">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr>
          <th>Prediction space</th>
          <th>SSL pretraining</th>
          <th>Imagined RL</th>
          <th>Planning (MPC)</th>
          <th>Latent actions / VLA</th>
          <th>Driving</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="row-key">Pixels / video tokens</td>
          <td>MAE</td>
          <td>World Models, IRIS</td>
          <td>NWM</td>
          <td>Genie, LAPA</td>
          <td>DriveDreamer4D</td>
        </tr>
        <tr>
          <td class="row-key">Latent + pixel decoder</td>
          <td>—</td>
          <td>PlaNet, DreamerV3</td>
          <td>PlaNet (CEM)</td>
          <td>Motus (flow)</td>
          <td>DriveWorld, RenderWorld</td>
        </tr>
        <tr>
          <td class="row-key">Reward / value latent</td>
          <td>—</td>
          <td>MuZero, TD-MPC2, UniZero</td>
          <td>MCTS, MPPI</td>
          <td>—</td>
          <td>WorldRFT, DreamerAD</td>
        </tr>
        <tr>
          <td class="row-key cell-bl">Frozen SSL features</td>
          <td class="cell-bl">DINO, DINOv2</td>
          <td>—</td>
          <td class="cell-hi">DINO-WM, V-JEPA 2-AC, ReL-NWM</td>
          <td class="cell-hi">UniVLA, La-JEPA</td>
          <td>—</td>
        </tr>
        <tr>
          <td class="row-key cell-hi">Joint JEPA (no decoder)</td>
          <td class="cell-hi">I/V-JEPA, LeJEPA, Clusters C–D</td>
          <td>—</td>
          <td class="cell-hi">PLDM, LeWM, Clusters G–I</td>
          <td class="cell-hi">VLA-JEPA, ACT-JEPA</td>
          <td class="cell-hi">LAW, World4Drive, Auto-JEPA</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 10. Master 2D taxonomy of the 2018–2026 latent world-model literature.</b> Nearly all 2024–2026 momentum concentrates in the bottom two rows—frozen foundation SSL features and jointly learned decoder-free JEPA latents.</figcaption>
</figure>

<div class="callout callout--check">
  <b>Six claims strongly supported by current evidence:</b>
  <ul>
    <li><b>Predict features, not pixels, for frozen understanding:</b> V-JEPA beats pixel prediction on all four frozen benchmarks (+5.1 K400); I-JEPA matches augmentation-based SSL without hand-made augmentations.</li>
    <li><b>Frozen SSL patch grids are strong world-model states:</b> DINO-WM patch features reach 0.90 PushT vs. 0.20–0.44 for global vectors; V-JEPA 2-AC transfers zero-shot to Franka arms across two unseen labs.</li>
    <li><b>Reward-free latent planning generalizes cleanly:</b> PLDM beats offline model-free RL on unseen spatial layouts, scarce data, and suboptimal exploration trajectories.</li>
    <li><b>End-to-end JEPA world models are now academic-scale:</b> LeWM trains in a few hours on one GPU (15M params, two loss terms) and plans in 0.98 s.</li>
    <li><b>Latent actions unlock unlabeled video for VLAs:</b> LAPA, UniVLA, Motus, and VLA-JEPA consistently beat action-only baselines at a fraction of labeled robot compute.</li>
    <li><b>Latent prediction is a free auxiliary loss in driving:</b> LAW improves end-to-end trajectory planning even completely perception-free.</li>
  </ul>
</div>

<h3>Six concrete research gaps ready for a first paper</h3>
<ol>
  <li><b>G1 — Plannability metrics &amp; geometry:</b> No standardized, fast diagnostic predicts whether an encoder's latent space is <i>plannable</i> before running hours of MPC (ImageNet linear probe fails completely—DINO CLS vs. patch). <i>First experiment:</i> correlate trajectory straightness, local reachability AUC, and Lipschitz continuity across frozen encoders against PushT/Franka CEM success.</li>
  <li><b>G2 — Object-centric spatial compression (bridging DINO-WM and LeWM):</b> DINO-WM's dense patch grid gets 0.90 PushT but takes 47–53 s; LeWM's single 192-d vector takes 0.98 s but drops fine spatial layout on multi-object scenes. <i>First experiment:</i> compress DINOv2/V-JEPA 2 patches into 8–16 object slots trained with SIGReg and measure the speed–precision Pareto frontier.</li>
  <li><b>G3 — Language-conditioned latent goals without pixel generation:</b> V-JEPA 2-AC, DINO-WM, LeWM, and HWM all require a <i>goal image</i>, which humans cannot provide for novel tasks. <i>First experiment:</i> train a lightweight text-to-goal-latent predictor (VL-JEPA style) that outputs a goal embedding directly inside LeWM/V-JEPA 2 space for hierarchical CEM.</li>
  <li><b>G4 — Stochastic &amp; multimodal JEPA dynamics on real robots:</b> Most JEPA world models regress the conditional mean $\mathbb{E}[z_{t+1} \mid z_t, a_t]$, which blurs branching contact outcomes (slip vs. grasp). <i>First experiment:</i> evaluate Flow-JEPA / variational BJEPA predictors on stochastic real-world contact manipulation with risk-sensitive MPPI.</li>
  <li><b>G5 — Camera-pose &amp; embodiment-invariant action conditioning:</b> V-JEPA 2 Sec. 4.3 explicitly flags monocular camera sensitivity (requiring manual camera placement). <i>First experiment:</i> condition the predictor on camera extrinsics or Plücker rays (or 3D/multi-view tokens) and test zero-shot robustness across $30^\circ\text{–}90^\circ$ unseen camera viewpoints.</li>
  <li><b>G6 — Controlled scaling laws &amp; non-saturated benchmarks:</b> Standard LIBERO is saturated at 95–97% and PushT is tiny; meanwhile, V-JEPA 2 measured scaling laws for video understanding (+1.0 / +1.5 / +0.8), <i>not</i> for closed-loop planning success. <i>First experiment:</i> measure planning success vs. data/params/horizon on RoboTwin 2.0, LIBERO-Plus, and closed-loop Waymax under fixed FLOPs.</li>
</ol>
</section>

<!-- ==================== REFERENCES ==================== -->
<section id="references">
<h2 data-toc="references">References</h2>
<ol class="refs-list">
  <li id="ref-1">T. Chen et al., "A Simple Framework for Contrastive Learning of Visual Representations (SimCLR)," <i>ICML 2020</i>. <a href="https://arxiv.org/abs/2002.05709" target="_blank" rel="noopener">arXiv:2002.05709</a></li>
  <li id="ref-2">J.-B. Grill et al., "Bootstrap Your Own Latent (BYOL)," <i>NeurIPS 2020</i>. <a href="https://arxiv.org/abs/2006.07733" target="_blank" rel="noopener">arXiv:2006.07733</a></li>
  <li id="ref-3">M. Caron et al., "Emerging Properties in Self-Supervised Vision Transformers (DINO)," <i>ICCV 2021</i>. <a href="https://arxiv.org/abs/2104.14294" target="_blank" rel="noopener">arXiv:2104.14294</a></li>
  <li id="ref-4">M. Oquab et al., "DINOv2: Learning Robust Visual Features without Supervision," <i>TMLR 2024</i>. <a href="https://arxiv.org/abs/2304.07193" target="_blank" rel="noopener">arXiv:2304.07193</a></li>
  <li id="ref-5">A. Bardes, J. Ponce &amp; Y. LeCun, "VICReg: Variance-Invariance-Covariance Regularization," <i>ICLR 2022</i>. <a href="https://arxiv.org/abs/2105.04906" target="_blank" rel="noopener">arXiv:2105.04906</a></li>
  <li id="ref-6">D. Ha &amp; J. Schmidhuber, "World Models," <i>2018</i>. <a href="https://arxiv.org/abs/1803.10122" target="_blank" rel="noopener">arXiv:1803.10122</a></li>
  <li id="ref-7">D. Hafner et al., "Learning Latent Dynamics for Planning from Pixels (PlaNet)," <i>ICML 2019</i>. <a href="https://arxiv.org/abs/1811.04551" target="_blank" rel="noopener">arXiv:1811.04551</a></li>
  <li id="ref-8">D. Hafner et al., "Dream to Control: Learning Behaviors by Latent Imagination (Dreamer)," <i>ICLR 2020</i>. <a href="https://arxiv.org/abs/1912.01603" target="_blank" rel="noopener">arXiv:1912.01603</a></li>
  <li id="ref-9">D. Hafner et al., "Mastering Diverse Domains through World Models (DreamerV3)," <i>Nature 2025</i>. <a href="https://arxiv.org/abs/2301.04104" target="_blank" rel="noopener">arXiv:2301.04104</a></li>
  <li id="ref-10">J. Schrittwieser et al., "Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model (MuZero)," <i>Nature 2020</i>. <a href="https://arxiv.org/abs/1911.08265" target="_blank" rel="noopener">arXiv:1911.08265</a></li>
  <li id="ref-11">N. Hansen, H. Su &amp; X. Wang, "TD-MPC2: Scalable, Robust World Models for Continuous Control," <i>ICLR 2024</i>. <a href="https://arxiv.org/abs/2310.16828" target="_blank" rel="noopener">arXiv:2310.16828</a></li>
  <li id="ref-12">M. Assran et al., "Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture (I-JEPA)," <i>CVPR 2023</i>. <a href="https://arxiv.org/abs/2301.08243" target="_blank" rel="noopener">arXiv:2301.08243</a></li>
  <li id="ref-13">V. Micheli, E. Alonso &amp; F. Fleuret, "Transformers are Sample-Efficient World Models (IRIS)," <i>ICLR 2023</i>. <a href="https://arxiv.org/abs/2209.00588" target="_blank" rel="noopener">arXiv:2209.00588</a></li>
  <li id="ref-14">A. Bardes et al., "Revisiting Feature Prediction for Learning Visual Representations from Video (V-JEPA)," <i>TMLR 2024</i>. <a href="https://arxiv.org/abs/2404.08471" target="_blank" rel="noopener">arXiv:2404.08471</a></li>
  <li id="ref-15">M. Assran et al., "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning," <i>2025</i>. <a href="https://arxiv.org/abs/2506.09985" target="_blank" rel="noopener">arXiv:2506.09985</a></li>
  <li id="ref-16">R. Balestriero &amp; Y. LeCun, "LeJEPA: Provable and Scalable Self-Supervised Learning Without the Heuristics," <i>2025</i>. <a href="https://arxiv.org/abs/2511.08544" target="_blank" rel="noopener">arXiv:2511.08544</a></li>
  <li id="ref-17">L. Maes et al., "LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels," <i>2026</i>. <a href="https://arxiv.org/abs/2603.19312" target="_blank" rel="noopener">arXiv:2603.19312</a></li>
  <li id="ref-18">G. Zhou, H. Pan, Y. LeCun &amp; L. Pinto, "DINO-WM: World Models on Pre-trained Visual Features enable Zero-shot Planning," <i>ICML 2025</i>. <a href="https://arxiv.org/abs/2411.04983" target="_blank" rel="noopener">arXiv:2411.04983</a></li>
  <li id="ref-19">V. Sobal et al., "Learning from Reward-Free Offline Data: A Case for Planning with Latent Dynamics Models (PLDM)," <i>NeurIPS 2025</i>. <a href="https://arxiv.org/abs/2502.14819" target="_blank" rel="noopener">arXiv:2502.14819</a></li>
  <li id="ref-20">A. Bar et al., "Navigation World Models (NWM)," <i>CVPR 2025</i>. <a href="https://arxiv.org/abs/2412.03572" target="_blank" rel="noopener">arXiv:2412.03572</a></li>
  <li id="ref-21">Y. Wang et al., "Temporal Straightening for Latent Planning," <i>ICML 2026</i>. <a href="https://arxiv.org/abs/2603.12231" target="_blank" rel="noopener">arXiv:2603.12231</a></li>
  <li id="ref-22">Hierarchical Planning with Latent World Models (HWM), <i>CoRL 2026</i>. <a href="https://arxiv.org/abs/2604.03208" target="_blank" rel="noopener">arXiv:2604.03208</a></li>
  <li id="ref-23">Predictive but Not Plannable: Reachability-Conditioned Latent World Models (RC-aux), <i>NeurIPS 2026</i>. <a href="https://arxiv.org/abs/2605.07278" target="_blank" rel="noopener">arXiv:2605.07278</a></li>
  <li id="ref-24">TD-JEPA: Directed Temporal-Distance Cost for Latent Planning, <i>2026</i>. <a href="https://arxiv.org/abs/2607.25337" target="_blank" rel="noopener">arXiv:2607.25337</a></li>
  <li id="ref-25">JEPA-TTT: Test-Time Training for Latent World Models, <i>NeurIPS 2026</i>.</li>
  <li id="ref-26">J. Bruce et al., "Genie: Generative Interactive Environments," <i>ICML 2024</i>. <a href="https://arxiv.org/abs/2402.15391" target="_blank" rel="noopener">arXiv:2402.15391</a></li>
  <li id="ref-27">S. Ye et al., "Latent Action Pretraining from Videos (LAPA)," <i>ICLR 2025</i>. <a href="https://arxiv.org/abs/2410.11758" target="_blank" rel="noopener">arXiv:2410.11758</a></li>
  <li id="ref-28">Q. Bu et al., "UniVLA: Learning to Act Anywhere with Task-centric Latent Actions," <i>RSS 2025</i>. <a href="https://arxiv.org/abs/2505.06111" target="_blank" rel="noopener">arXiv:2505.06111</a></li>
  <li id="ref-29">H. Bi et al., "Motus: A Unified Latent Action World Model," <i>2025</i>. <a href="https://arxiv.org/abs/2512.13030" target="_blank" rel="noopener">arXiv:2512.13030</a></li>
  <li id="ref-30">J. Sun et al., "VLA-JEPA: Enhancing Vision-Language-Action Model with Latent World Model," <i>2026</i>. <a href="https://arxiv.org/abs/2602.10098" target="_blank" rel="noopener">arXiv:2602.10098</a></li>
  <li id="ref-31">La-JEPA: Compact World-Action Policies in V-JEPA 2.1 Feature Space, <i>2026</i>.</li>
  <li id="ref-32">Y. Li et al., "Enhancing End-to-End Autonomous Driving with Latent World Model (LAW)," <i>ICLR 2025</i>. <a href="https://arxiv.org/abs/2406.08481" target="_blank" rel="noopener">arXiv:2406.08481</a></li>
  <li id="ref-33">K. He et al., "Masked Autoencoders Are Scalable Vision Learners (MAE)," <i>CVPR 2022</i>. <a href="https://arxiv.org/abs/2111.06377" target="_blank" rel="noopener">arXiv:2111.06377</a></li>
</ol>
</section>

</div>
