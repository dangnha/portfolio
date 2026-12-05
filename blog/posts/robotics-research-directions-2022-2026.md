---
title: "Where Robotics Research Is Actually Going (2022–2026)"
date: "2026-12-05"
category: "Robotics & VLA"
summary: "A data-backed survey of 15,031 titles from CoRL, RSS, ICRA, and IROS, 46 award papers, and 17 leading labs: which directions are really rising, how the modern stack connects, and where the open gaps sit."
deck: "What 15,031 conference titles, 46 award entries, and 17 labs show when you check the hype against the proceedings."
seoDescription: "A survey of 15,031 titles from CoRL, RSS, ICRA, and IROS. Compare robotics research trends in vision-language-action models, world models, and humanoids."
tags: ["Robotics", "Survey", "VLA", "World Models", "Conferences"]
readTime: "16 min read"
format: "html"
seoTitle: "Robotics Research Trends 2022–2026: A Conference Survey"
image: "blog/images/robotics-research-directions-2022-2026.jpg"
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

<p>Spend ten minutes on social media and robotics looks settled: every paper is a vision-language-action (VLA) model on a humanoid, reinforcement learning is over, and classical SLAM belongs in a textbook. Checking the actual conference proceedings tells a quieter, more useful story.</p>

<p>This survey is built from scraped proceedings rather than impressions: <b>15,031 cleaned titles</b> across CoRL (2022–2025), RSS (2022–2026), ICRA (2022–2026), and IROS (2022–2025), <b>46 award winners and finalists</b>, <b>41 core papers</b> read in full, and <b>17 active labs</b> checked against their verified publications.</p>

<figure id="fig-hype-vs-data">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 226" role="img" aria-label="Change in topic share from 2022 to the latest edition across four robotics conferences">
      <text class="fl-b" x="360" y="24" text-anchor="middle">Share of conference titles: 2022 vs. latest edition</text>

      <!-- Baseline zero line for grouped horizontal bars -->
      <line stroke="#9A9A9A" stroke-width="1" x1="176" y1="40" x2="176" y2="196"/>
      <text class="fs" x="176" y="212" text-anchor="middle">0%</text>
      <line stroke="#ECEAE4" stroke-width="1" x1="276" y1="40" x2="276" y2="196"/>
      <text class="fs" x="276" y="212" text-anchor="middle">5%</text>
      <line stroke="#ECEAE4" stroke-width="1" x1="376" y1="40" x2="376" y2="196"/>
      <text class="fs" x="376" y="212" text-anchor="middle">10%</text>
      <line stroke="#ECEAE4" stroke-width="1" x1="476" y1="40" x2="476" y2="196"/>
      <text class="fs" x="476" y="212" text-anchor="middle">15%</text>

      <!-- Row 1: LLM / VLM (CoRL+RSS: 3.7 -> 10.1, peak 12.6) -->
      <text class="fl" x="166" y="58" text-anchor="end">LLM / VLM (CoRL+RSS)</text>
      <rect class="n-bl" x="176" y="44" width="74" height="9" rx="2"/>
      <rect class="n-hi" x="176" y="55" width="202" height="10" rx="2"/>
      <line stroke="#C46A00" stroke-width="1.3" stroke-dasharray="2 2" x1="428" y1="43" x2="428" y2="66"/>
      <text class="fs" x="434" y="59">3.7 → 10.1% (peak 12.6%)</text>

      <!-- Row 2: Diffusion / flow (CoRL+RSS: 0 -> 7.3) -->
      <text class="fl" x="166" y="88" text-anchor="end">Diffusion / flow</text>
      <rect class="n-bl" x="176" y="74" width="2" height="9" rx="1"/>
      <rect class="n-hi" x="176" y="85" width="146" height="10" rx="2"/>
      <text class="fs" x="330" y="94">0.0 → 7.3% (CoRL+RSS)</text>

      <!-- Row 3: VLA (0 -> 6.7 at RSS 2026) -->
      <text class="fl" x="166" y="118" text-anchor="end">VLA</text>
      <rect class="n-bl" x="176" y="104" width="2" height="9" rx="1"/>
      <rect class="n-hi" x="176" y="115" width="134" height="10" rx="2"/>
      <text class="fs" x="318" y="124">0.0 → 6.7% (RSS '26; 2.1% ICRA)</text>

      <!-- Row 4: Humanoid (0 -> 6.2 at RSS 2026) -->
      <text class="fl" x="166" y="148" text-anchor="end">Humanoid</text>
      <rect class="n-bl" x="176" y="134" width="2" height="9" rx="1"/>
      <rect class="n-hi" x="176" y="145" width="124" height="10" rx="2"/>
      <text class="fs" x="308" y="154">0.0 → 6.2% (RSS '26)</text>

      <!-- Row 5: Safety & SLAM (ICRA+IROS: Safety 6.2 -> 8.2) -->
      <text class="fl" x="166" y="178" text-anchor="end">Safety (ICRA+IROS)</text>
      <rect class="n-bl" x="176" y="164" width="124" height="9" rx="2"/>
      <rect class="n-gr" x="176" y="175" width="164" height="10" rx="2"/>
      <text class="fs" x="348" y="184">6.2 → 8.2% (SLAM steady ~8–9%)</text>

      <!-- Legend -->
      <rect class="n-bl" x="546" y="198" width="12" height="9" rx="1"/>
      <text class="fs" x="562" y="206">2022</text>
      <rect class="n-hi" x="610" y="198" width="12" height="9" rx="1"/>
      <text class="fs" x="626" y="206">Latest</text>
    </svg>
  </div>
  <figcaption><b>Figure 1. What actually changed in 15,031 robotics titles.</b> VLAs, diffusion policies, and humanoids rose sharply from near zero, yet remain a single-digit share of all papers. Meanwhile, safety grew everywhere and SLAM never shrank.</figcaption>
</figure>

<p>Two caveats before reading any chart below. First, topic shares match regular expressions on <i>titles only</i>, so a paper that uses diffusion without naming it in the title is missed; treat numbers as relative direction, not exact headcount. Second, ICRA and IROS titles come from OpenAlex, whose coverage varies by year, so compare percentages rather than raw paper counts. CoRL 2026 (behind an OpenReview bot gate) and IROS 2026 (not yet indexed) are omitted.</p>

<section id="venues">
<h2 data-toc="venues">1. Four conferences, two speeds</h2>
<ol class="stage-bar" aria-label="Survey sections">
  <li class="current"><a href="#venues">1. Trends</a></li>
  <li><a href="#stack">2. Stack</a></li>
  <li><a href="#vla-axis">3. VLAs</a></li>
  <li><a href="#world-models">4. World models</a></li>
  <li><a href="#bodies-and-core">5. Bodies &amp; core</a></li>
  <li><a href="#labs">6. Labs</a></li>
  <li><a href="#open-gap">7. Open gaps</a></li>
</ol>

<p>Robotics publishing splits into two venue tiers that move at different speeds:</p>
<ul>
  <li><b>CoRL and RSS</b> are single-track and selective. CoRL grew from 197 to 263 papers (2022–2025) and focuses purely on robot learning. RSS nearly tripled from 74 to 210 papers (2022–2026), blending planning and control theory with learning.</li>
  <li><b>ICRA and IROS</b> are massive multi-track IEEE flagships with 1,600–1,988 indexed titles per year. They carry the entire discipline: hardware, SLAM, aerial drones, medical robots, and field systems.</li>
</ul>

<p>Plotting the same learning paradigms across both tiers exposes a reliable forecasting rule: <b>ideas debut at CoRL and RSS, then show up at ICRA and IROS one to two years later.</b></p>

<figure class="wide" id="fig-lag">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 900 250" role="img" aria-label="Learning paradigm title shares at CoRL+RSS versus ICRA+IROS from 2022 to 2026">
      <!-- Panel (a): CoRL + RSS -->
      <rect class="n-pn" x="12" y="12" width="428" height="226" rx="4"/>
      <text class="fl-b" x="226" y="34" text-anchor="middle">(a) CoRL + RSS (leading indicator)</text>

      <!-- Plot box x=66..412, y=48..198 (0% at 198, 14% at 48 => 10.71 px per 1%) -->
      <rect class="n-wh" x="66" y="48" width="346" height="150" rx="2"/>
      <line stroke="#ECEAE4" stroke-width="1" x1="66" y1="144" x2="412" y2="144"/>
      <line stroke="#ECEAE4" stroke-width="1" x1="66" y1="91" x2="412" y2="91"/>
      <line class="edge" x1="66" y1="198" x2="412" y2="198"/>
      <line class="edge" x1="66" y1="198" x2="66" y2="48"/>

      <!-- Y ticks -->
      <text class="fs" x="58" y="202" text-anchor="end">0%</text>
      <text class="fs" x="58" y="148" text-anchor="end">5%</text>
      <text class="fs" x="58" y="95" text-anchor="end">10%</text>
      <!-- X ticks: 2022=92, 2023=168, 2024=244, 2025=320, '26(RSS)=386 -->
      <text class="fs" x="92" y="214" text-anchor="middle">2022</text>
      <text class="fs" x="168" y="214" text-anchor="middle">2023</text>
      <text class="fs" x="244" y="214" text-anchor="middle">2024</text>
      <text class="fs" x="320" y="214" text-anchor="middle">2025</text>
      <text class="fs" x="386" y="214" text-anchor="middle">RSS '26</text>
      <line stroke="#D2D2D2" stroke-width="1" stroke-dasharray="3 3" x1="354" y1="48" x2="354" y2="198"/>

      <!-- LLM/VLM (green): 3.7 (158), 8.6 (106), 12.6 (63), 10.1 (90) -->
      <polyline fill="none" stroke="#6FA36A" stroke-width="2" points="92,158 168,106 244,63 320,90"/>
      <circle cx="92" cy="158" r="3" fill="#6FA36A"/>
      <circle cx="244" cy="63" r="3.5" fill="#6FA36A"/>
      <circle cx="320" cy="90" r="3" fill="#6FA36A"/>
      <text class="fs" x="244" y="57" text-anchor="middle" fill="#3B6E36">LLM 12.6%</text>

      <!-- RL (blue): 11.1 (79), 9.4 (97), 7.8 (114), 6.6 (127); RSS26 6.7 (126) -->
      <polyline fill="none" stroke="#5B7FB0" stroke-width="2" points="92,79 168,97 244,114 320,127"/>
      <line stroke="#5B7FB0" stroke-width="1.5" stroke-dasharray="3 2" x1="320" y1="127" x2="386" y2="126"/>
      <circle cx="92" cy="79" r="3" fill="#5B7FB0"/>
      <circle cx="320" cy="127" r="3" fill="#5B7FB0"/>
      <circle cx="386" cy="126" r="3.5" fill="#5B7FB0"/>
      <text class="fs" x="100" y="75" fill="#5B7FB0">RL 11.1%</text>

      <!-- Diffusion (amber): 0 (198), 2.5 (171), 5.6 (138), 7.3 (120) -->
      <polyline fill="none" stroke="#C46A00" stroke-width="2" points="92,198 168,171 244,138 320,120"/>
      <circle cx="92" cy="198" r="3" fill="#C46A00"/>
      <circle cx="320" cy="120" r="3.5" fill="#C46A00"/>
      <text class="fs" x="322" y="112" text-anchor="middle" fill="#C46A00">Diff. 7.3%</text>

      <!-- VLA (red): 0 (198), 0.3 (195), 0.8 (189), 3.8 (157); RSS26 6.7 (126 -> offset slightly 132) -->
      <polyline fill="none" stroke="#B04A45" stroke-width="2" points="92,198 168,195 244,189 320,157"/>
      <line stroke="#B04A45" stroke-width="1.8" stroke-dasharray="3 2" x1="320" y1="157" x2="386" y2="126"/>
      <circle cx="320" cy="157" r="3" fill="#B04A45"/>
      <circle cx="386" cy="126" r="3.5" fill="#B04A45"/>
      <text class="fs" x="386" y="144" text-anchor="middle" fill="#B04A45">VLA 6.7%</text>

      <!-- World models (grey): 2.2 (174) -> 3.3 (163) -->
      <polyline fill="none" stroke="#777777" stroke-width="1.6" points="92,174 168,176 244,173 320,163"/>
      <text class="fs" x="180" y="191" text-anchor="middle" fill="#525862">WM 3.3%</text>

      <!-- Panel (b): ICRA + IROS -->
      <rect class="n-pn" x="460" y="12" width="428" height="226" rx="4"/>
      <text class="fl-b" x="674" y="34" text-anchor="middle">(b) ICRA + IROS (follows 1–2 years later)</text>

      <rect class="n-wh" x="514" y="48" width="346" height="150" rx="2"/>
      <line stroke="#ECEAE4" stroke-width="1" x1="514" y1="144" x2="860" y2="144"/>
      <line stroke="#ECEAE4" stroke-width="1" x1="514" y1="91" x2="860" y2="91"/>
      <line class="edge" x1="514" y1="198" x2="860" y2="198"/>
      <line class="edge" x1="514" y1="198" x2="514" y2="48"/>

      <text class="fs" x="506" y="202" text-anchor="end">0%</text>
      <text class="fs" x="506" y="148" text-anchor="end">5%</text>
      <text class="fs" x="506" y="95" text-anchor="end">10%</text>
      <text class="fs" x="540" y="214" text-anchor="middle">2022</text>
      <text class="fs" x="616" y="214" text-anchor="middle">2023</text>
      <text class="fs" x="692" y="214" text-anchor="middle">2024</text>
      <text class="fs" x="768" y="214" text-anchor="middle">2025</text>
      <text class="fs" x="834" y="214" text-anchor="middle">ICRA '26</text>
      <line stroke="#D2D2D2" stroke-width="1" stroke-dasharray="3 3" x1="802" y1="48" x2="802" y2="198"/>

      <!-- LLM/VLM (green): 0.6 (192), 1.6 (181), 3.8 (157), 6.3 (131); ICRA26 7.9 (113) -->
      <polyline fill="none" stroke="#6FA36A" stroke-width="2" points="540,192 616,181 692,157 768,131"/>
      <line stroke="#6FA36A" stroke-width="1.8" stroke-dasharray="3 2" x1="768" y1="131" x2="834" y2="113"/>
      <circle cx="768" cy="131" r="3" fill="#6FA36A"/>
      <circle cx="834" cy="113" r="3.5" fill="#6FA36A"/>
      <text class="fs" x="826" y="104" text-anchor="middle" fill="#3B6E36">LLM 7.9%</text>

      <!-- RL (blue): flat ~5.5% (139) -->
      <polyline fill="none" stroke="#5B7FB0" stroke-width="2" points="540,141 616,138 692,139 768,140"/>
      <text class="fs" x="580" y="131" fill="#5B7FB0">RL ~5–6%</text>

      <!-- Diffusion (amber): 0.2 (196), 0.7 (190), 1.9 (178), 3.4 (162); ICRA26 5.1 (143) -->
      <polyline fill="none" stroke="#C46A00" stroke-width="2" points="540,196 616,190 692,178 768,162"/>
      <line stroke="#C46A00" stroke-width="1.8" stroke-dasharray="3 2" x1="768" y1="162" x2="834" y2="143"/>
      <circle cx="768" cy="162" r="3" fill="#C46A00"/>
      <circle cx="834" cy="143" r="3.5" fill="#C46A00"/>
      <text class="fs" x="824" y="158" text-anchor="middle" fill="#C46A00">Diff. 5.1%</text>

      <!-- VLA (red): 0 -> 0.2 (196) -> ICRA26 2.1 (175) -->
      <polyline fill="none" stroke="#B04A45" stroke-width="2" points="540,198 616,198 692,197 768,196"/>
      <line stroke="#B04A45" stroke-width="1.8" stroke-dasharray="3 2" x1="768" y1="196" x2="834" y2="175"/>
      <circle cx="834" cy="175" r="3.5" fill="#B04A45"/>
      <text class="fs" x="824" y="191" text-anchor="middle" fill="#B04A45">VLA 2.1%</text>
    </svg>
  </div>
  <figcaption><b>Figure 2. CoRL and RSS forecast ICRA and IROS by one to two years.</b> Language-model papers peaked at CoRL+RSS in 2024 (12.6%) and are still climbing at ICRA 2026 (7.9%). Diffusion and VLA follow the same lag. Dashed segments show single-venue 2026 editions.</figcaption>
</figure>

<p>Title counts show volume, not quality. To check what juries actually reward, we grouped 46 best-paper winners and finalists across all four venues (2022–2026) into one primary theme each. The result is surprisingly flat.</p>

<figure id="fig-awards">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 226" role="img" aria-label="Distribution of 46 conference award entries across seven robotics themes">
      <text class="fl-b" x="360" y="22" text-anchor="middle">46 best-paper winners &amp; finalists by theme (CoRL · RSS · ICRA · IROS)</text>

      <!-- Bars: x=204..444 (30 px per paper; max 8 = 240 px) -->
      <text class="fl" x="194" y="54" text-anchor="end">VLA / LLM / data</text>
      <rect class="n-hi" x="204" y="40" width="240" height="18" rx="3"/>
      <text class="fl-b" x="452" y="54">8</text>
      <text class="fs" x="472" y="54">OpenVLA, π₀.₅, FAST, Open X</text>

      <text class="fl" x="194" y="80" text-anchor="end">Planning, control &amp; theory</text>
      <rect class="n-bl" x="204" y="66" width="210" height="18" rx="3"/>
      <text class="fl-b" x="422" y="80">7</text>
      <text class="fs" x="442" y="80">GCS, Fabrica, ergodic search</text>

      <text class="fl" x="194" y="106" text-anchor="end">Humanoid &amp; legged</text>
      <rect class="n-hi" x="204" y="92" width="210" height="18" rx="3"/>
      <text class="fl-b" x="422" y="106">7</text>
      <text class="fs" x="442" y="106">OmniRetarget, UniFP, HumanPlus</text>

      <text class="fl" x="194" y="132" text-anchor="end">RL &amp; sim-to-real</text>
      <rect class="n-bl" x="204" y="118" width="180" height="18" rx="3"/>
      <text class="fl-b" x="392" y="132">6</text>
      <text class="fs" x="412" y="132">FlashSAC, DSRL, Robot Parkour</text>

      <text class="fl" x="194" y="158" text-anchor="end">Imitation &amp; diffusion</text>
      <rect class="n-bl" x="204" y="144" width="180" height="18" rx="3"/>
      <text class="fl-b" x="392" y="158">6</text>
      <text class="fs" x="412" y="158">Muninn, Equivariant DP, MimicPlay</text>

      <text class="fl" x="194" y="184" text-anchor="end">3D &amp; representations</text>
      <rect class="n-gr" x="204" y="170" width="180" height="18" rx="3"/>
      <text class="fl-b" x="392" y="184">6</text>
      <text class="fs" x="412" y="184">Feature Fields, MAC-VO, LERF</text>

      <text class="fl" x="194" y="210" text-anchor="end">Systems &amp; hardware</text>
      <rect class="n-pn" x="204" y="196" width="180" height="18" rx="3"/>
      <text class="fl-b" x="392" y="210">6</text>
      <text class="fs" x="412" y="210">DexUMI, FEAST, NeuralActuator</text>
    </svg>
  </div>
  <figcaption><b>Figure 3. Juries reward real-world capability, not just foundation models.</b> Planning, control theory, whole-body systems, and hardware win nearly as often as VLAs.</figcaption>
</figure>
</section>

<section id="stack">
<h2 data-toc="stack">2. One map of the modern robot stack</h2>
<ol class="stage-bar" aria-label="Survey sections">
  <li class="done"><a href="#venues">1. Trends</a></li>
  <li class="current"><a href="#stack">2. Stack</a></li>
  <li><a href="#vla-axis">3. VLAs</a></li>
  <li><a href="#world-models">4. World models</a></li>
  <li><a href="#bodies-and-core">5. Bodies &amp; core</a></li>
  <li><a href="#labs">6. Labs</a></li>
  <li><a href="#open-gap">7. Open gaps</a></li>
</ol>

<p>Before comparing individual papers, it helps to see where each direction sits inside one robot control loop. Almost every active area in robotics today targets one of seven layers: high-level reasoning, visual representation, generalist VLA backbone, continuous action head, world model, data engine, or physical body control.</p>

<figure class="wide" id="fig-stack">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 264" role="img" aria-label="Modern robot-learning stack showing solid VLA forward pass and dashed world-model loop">
      <!-- Top optional reasoning layer -->
      <rect class="n-pn" x="356" y="12" width="224" height="36" rx="4"/>
      <text class="fl-b" x="468" y="34" text-anchor="middle">Reasoning / subtasks</text>
      <line class="edge-dash" x1="468" y1="48" x2="468" y2="76" marker-end="url(#arr-g)"/>

      <!-- Main forward VLA pass (solid) -->
      <rect class="n-gr" x="14" y="76" width="138" height="54" rx="4"/>
      <text class="fl-b" x="83" y="99" text-anchor="middle">Inputs</text>
      <text class="fs" x="83" y="117" text-anchor="middle">RGB · text · joints</text>
      <line class="edge" x1="152" y1="103" x2="180" y2="103" marker-end="url(#arr)"/>

      <rect class="n-bl" x="180" y="76" width="148" height="54" rx="4"/>
      <text class="fl-b" x="254" y="99" text-anchor="middle">Representation</text>
      <text class="fs" x="254" y="117" text-anchor="middle">DINOv2 · SigLIP · 3D</text>
      <line class="edge" x1="328" y1="103" x2="356" y2="103" marker-end="url(#arr)"/>

      <rect class="n-bl" x="356" y="76" width="168" height="54" rx="4"/>
      <text class="fl-b" x="440" y="99" text-anchor="middle">Generalist VLM</text>
      <text class="fs" x="440" y="117" text-anchor="middle">PaliGemma · Eagle-2</text>
      <line class="edge" x1="524" y1="103" x2="552" y2="103" marker-end="url(#arr)"/>

      <rect class="n-hi" x="552" y="76" width="174" height="54" rx="4"/>
      <text class="fl-b" x="639" y="99" text-anchor="middle">Action head</text>
      <text class="fs" x="639" y="117" text-anchor="middle">Flow · Diffusion · FAST</text>
      <line class="edge" x1="726" y1="103" x2="754" y2="103" marker-end="url(#arr)"/>

      <rect class="n-wh" x="754" y="76" width="152" height="54" rx="4"/>
      <text class="fl-b" x="830" y="99" text-anchor="middle">Robot &amp; control</text>
      <text class="fs" x="830" y="117" text-anchor="middle">50–120 Hz · force</text>

      <!-- Dashed World-Model Loop -->
      <path class="edge-hi" stroke-dasharray="5 3" d="M639,130 V168 H566" marker-end="url(#arr-hi)"/>
      <rect class="n-hi" x="334" y="150" width="232" height="38" rx="4" stroke-dasharray="5 3"/>
      <text class="fl-b" x="450" y="173" text-anchor="middle">World model (predict next)</text>
      <path class="edge-hi" stroke-dasharray="5 3" d="M334,169 H254 V130" marker-end="url(#arr-hi)"/>
      <text class="fs" x="720" y="172" fill="#C46A00">dashed = missing in most VLAs</text>

      <!-- Data Engine Base Band -->
      <rect class="n-op" x="14" y="206" width="892" height="44" rx="4"/>
      <text class="fl-b" x="460" y="226" text-anchor="middle">Data engine</text>
      <text class="fs" x="460" y="242" text-anchor="middle">Pooled datasets (Open X) · Standard fleets (DROID) · Hand-held rigs (UMI) · Human video &amp; sim RL (OmniRetarget)</text>
    </svg>
  </div>
  <figcaption><b>Figure 4. How the active research directions connect inside one loop.</b> Solid arrows trace the forward pass of a deployed VLA (50 Hz in $\pi_0$, 120 Hz in GR00T N1). The dashed branch is what world models add: imagining the effect of a candidate action before moving the robot.</figcaption>
</figure>

<p>The rest of this survey walks through the stack in three groups: the VLA axis (planners, action heads, data, and VLAs), world models and visual features, and physical bodies plus the classical core.</p>
</section>

<section id="vla-axis">
<h2 data-toc="vla-axis">3. From language planners to end-to-end VLAs</h2>
<ol class="stage-bar" aria-label="Survey sections">
  <li class="done"><a href="#venues">1. Trends</a></li>
  <li class="done"><a href="#stack">2. Stack</a></li>
  <li class="current"><a href="#vla-axis">3. VLAs</a></li>
  <li><a href="#world-models">4. World models</a></li>
  <li><a href="#bodies-and-core">5. Bodies &amp; core</a></li>
  <li><a href="#labs">6. Labs</a></li>
  <li><a href="#open-gap">7. Open gaps</a></li>
</ol>

<p>The shift from 2022 to 2026 did not happen in one jump. Four distinct waves stacked on top of each other, and each wave solved a specific bottleneck left by the one before it.</p>

<h3>Wave 1: Language models as planners (2022–2024)</h3>
<p>The first foundation-model wave asked whether an LLM could decide <i>what</i> to do if low-level skills already existed. <b>SayCan</b> <a href="#ref-1">[1]</a> multiplied an LLM's skill score with a learned value function ("can the robot actually do this right now?"), hitting 84% planning and 74% execution success on 101 real kitchen tasks. <b>VoxPoser</b> <a href="#ref-2">[2]</a> removed fixed skill libraries by having an LLM write code that populates 3D voxel value maps for a motion planner. <b>ReKep</b> <a href="#ref-3">[3]</a> went further, asking a VLM to write cost functions over 3D object keypoints solved in real time.</p>

<p>These systems worked with almost no robot training data, which drove LLM/VLM titles to 12.6% of CoRL+RSS in 2024. Their ceiling was just as clear: language models handle <i>what</i>, while geometry and fixed primitives still handle <i>how</i>—so contact-rich skills like folding cloth remained out of reach.</p>

<h3>Wave 2: Generative action heads (2023–2025)</h3>
<p>Two RSS 2023 papers unlocked contact-rich manipulation from dozens of demonstrations. <b>ALOHA / ACT</b> <a href="#ref-4">[4]</a> predicted chunks of future actions with a CVAE transformer, reaching 80–90% success on fine bimanual tasks from 10 minutes of teleoperation on an under-20k USD rig. <b>Diffusion Policy</b> <a href="#ref-5">[5]</a> replaced MSE regression with conditional denoising in action space, handling multimodal demonstrations (going left <i>or</i> right of an obstacle instead of averaging straight into it) and beating prior baselines by +46.9% across 15 tasks.</p>

<p>Follow-ups moved in two directions: feeding 3D point clouds into the same head (<b>DP3</b> <a href="#ref-6">[6]</a> solved 72 simulated tasks from 10 demos each, +24.2% relative) and improving frozen diffusion policies with sample-efficient RL in their input noise space (<b>DSRL</b> <a href="#ref-7">[7]</a>, a CoRL 2025 finalist that also steers $\pi_0$).</p>

<h3>Wave 3: The data engine</h3>
<p>Robots have no internet of actions. Between 2023 and 2026, data collection became a core research topic of its own (benchmark/dataset titles tripled at CoRL+RSS from 1.1% to 3.3%), split across four competing strategies:</p>
<ul>
  <li><b>Pool existing lab datasets:</b> <b>Open X-Embodiment</b> <a href="#ref-8">[8]</a> (ICRA 2024 Best Paper) standardized 60 datasets across 22 robot embodiments from 21 institutions, proving positive cross-embodiment transfer.</li>
  <li><b>Standardize the hardware across sites:</b> <b>DROID</b> <a href="#ref-9">[9]</a> deployed identical Franka + stereo camera rigs across 52 buildings and 13 institutions (76k trajectories, 564 scenes), showing scene diversity beats raw lab volume.</li>
  <li><b>Remove the robot from data collection:</b> <b>UMI</b> <a href="#ref-10">[10]</a> records demos with a GoPro mounted on a 3D-printed hand-held gripper; <b>DexUMI</b> (CoRL 2025 finalist) extends the interface directly to the human hand.</li>
  <li><b>Retarget human motion:</b> <b>HumanPlus</b> <a href="#ref-11">[11]</a> and <b>OmniRetarget</b> <a href="#ref-12">[12]</a> (ICRA 2026 Best Paper) preserve body-object-terrain contacts while mapping human motion into physics simulation, then transfer zero-shot to humanoids.</li>
</ul>

<h3>Wave 4: End-to-end VLAs (2023–2026)</h3>
<p>VLAs fused Waves 1–3 into one network: take a pretrained VLM, co-train on web and robot data, and attach an action output. <b>RT-2</b> <a href="#ref-13">[13]</a> tokenized actions as text strings inside a 55B VLM. <b>OpenVLA</b> <a href="#ref-14">[14]</a> released open 7B weights (Llama 2 + DINOv2 + SigLIP on 970k Open X episodes) and beat RT-2-X by +16.5% absolute across 29 tasks.</p>

<p>The bottleneck quickly shifted to <b>control frequency and smoothness</b>. Per-dimension binning collapses at high rates because adjacent steps become highly correlated. Two solutions emerged in 2024–2025: continuous flow-matching or diffusion action experts ($\pi_0$ at 50 Hz, GR00T N1 System 1 at 120 Hz) and frequency-domain compression via DCT + BPE tokens (<b>FAST</b>, RSS 2025 finalist, up to 5× faster training than diffusion VLAs). Meanwhile, <b>$\pi_{0.5}$</b> and <b>GR00T N1</b> brought hierarchy back <i>inside</i> the VLA—predicting a slow text subtask or VLM embedding first, then running a fast continuous motor expert.</p>

<figure class="wide" id="fig-vla-table">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Model</th><th>Backbone</th><th>Action output</th><th>Data &amp; key trait</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key">RT-2 (2023) <a href="#ref-13">[13]</a></td><td>PaLI-X / PaLM-E (up to 55B)</td><td>Discrete bins as text</td><td>Web VQA + robot demos; closed</td></tr>
        <tr><td class="row-key">Octo (2024)</td><td>Small transformer from scratch</td><td>Diffusion head</td><td>800k Open X episodes; open, fast fine-tune</td></tr>
        <tr><td class="row-key">OpenVLA (2024) <a href="#ref-14">[14]</a></td><td>Llama 2 7B + DINOv2 / SigLIP</td><td>Discrete tokens</td><td>970k Open X episodes; open weights</td></tr>
        <tr><td class="row-key">RDT-1B (2024) <a href="#ref-19">[19]</a></td><td>Diffusion transformer (1.2B)</td><td>Diffusion</td><td>46 datasets, 1M+ trajectories; bimanual</td></tr>
        <tr><td class="row-key cell-hi">$\pi_0$ (2024) <a href="#ref-15">[15]</a></td><td>PaliGemma 3B</td><td class="cell-hi">Flow-matching expert (~300M)</td><td>&gt;10,000 h robot data; up to 50 Hz</td></tr>
        <tr><td class="row-key">FAST (2025) <a href="#ref-16">[16]</a></td><td>Autoregressive VLA</td><td>DCT + BPE action tokens</td><td>$\pi$ data + DROID; up to 5× faster training</td></tr>
        <tr><td class="row-key cell-hi">$\pi_{0.5}$ (2025) <a href="#ref-17">[17]</a></td><td>PaliGemma-based</td><td class="cell-hi">Tokens (pretrain) → flow (post)</td><td>~400 h mobile + web; predicts subtask text first</td></tr>
        <tr><td class="row-key cell-hi">GR00T N1 (2025) <a href="#ref-18">[18]</a></td><td>Eagle-2 VLM (System 2)</td><td class="cell-hi">Flow DiT (System 1)</td><td>Web, human video, sim, real; 120 Hz humanoid</td></tr>
        <tr><td class="row-key">Gemini Robotics (2025)</td><td>Gemini 2.0</td><td>Local action decoder</td><td>Cloud backbone + on-robot decoder; ALOHA 2</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 1. The VLA design space across nine landmark models.</b> All specifications are taken directly from each paper. Highlighted rows show the 2025 convergence on dual-rate VLM + continuous action experts.</figcaption>
</figure>
</section>

<section id="world-models">
<h2 data-toc="world-models">4. World models split into two bets</h2>
<ol class="stage-bar" aria-label="Survey sections">
  <li class="done"><a href="#venues">1. Trends</a></li>
  <li class="done"><a href="#stack">2. Stack</a></li>
  <li class="done"><a href="#vla-axis">3. VLAs</a></li>
  <li class="current"><a href="#world-models">4. World models</a></li>
  <li><a href="#bodies-and-core">5. Bodies &amp; core</a></li>
  <li><a href="#labs">6. Labs</a></li>
  <li><a href="#open-gap">7. Open gaps</a></li>
</ol>

<p>Title shares for stand-alone representation learning dipped from 6.6% to 4.5% at CoRL+RSS—not because representations stopped mattering, but because pretrained encoders moved <i>inside</i> larger systems. Early work like <b>R3M</b> <a href="#ref-20">[20]</a> trained frozen control features on Ego4D human video, and <b>Distilled Feature Fields</b> <a href="#ref-21">[21]</a> (CoRL 2023 Best Paper) lifted 2D CLIP/DINO features into 3D fields for few-shot grasping. Today, DINOv2, SigLIP, and V-JEPA sit inside nearly every VLA and latent world model.</p>

<p>World models themselves remain a small share of titles (2.2% → 3.3% at CoRL+RSS), but recent CoRL 2025 and RSS 2026 papers show them accelerating along two sharply different paths:</p>

<figure class="wide" id="fig-wm-split">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 900 238" role="img" aria-label="Comparison of pixel video world models versus latent predictive world models">
      <!-- Panel (a): Pixel / Video WM -->
      <rect class="n-pn" x="12" y="12" width="424" height="214" rx="4"/>
      <text class="fl-b" x="224" y="34" text-anchor="middle">(a) Pixel / video world models</text>
      <text class="fs" x="224" y="51" text-anchor="middle">UniSim · Cosmos · Gen2Act</text>

      <rect class="n-bl" x="28" y="72" width="96" height="44" rx="4"/>
      <text class="fl" x="76" y="92" text-anchor="middle">Frames + <tspan class="fm">a</tspan><tspan font-size="9" dy="2">t</tspan></text>
      <text class="fs" x="76" y="108" text-anchor="middle">history</text>
      <line class="edge" x1="124" y1="94" x2="152" y2="94" marker-end="url(#arr)"/>

      <rect class="n-hi" x="152" y="72" width="120" height="44" rx="4"/>
      <text class="fl-b" x="212" y="92" text-anchor="middle">Video model</text>
      <text class="fs" x="212" y="108" text-anchor="middle">DiT / AR tokens</text>
      <line class="edge" x1="272" y1="94" x2="300" y2="94" marker-end="url(#arr)"/>

      <rect class="n-gr" x="300" y="72" width="118" height="44" rx="4"/>
      <text class="fl" x="359" y="92" text-anchor="middle">Next pixels</text>
      <text class="fs" x="359" y="108" text-anchor="middle">data / sim eval</text>

      <rect class="n-wh" x="28" y="136" width="390" height="32" rx="3"/>
      <text class="fs" x="223" y="156" text-anchor="middle">Strength: synthetic training data, human-readable rollouts</text>
      <rect class="n-rd" x="28" y="178" width="390" height="32" rx="3"/>
      <text class="fs" x="223" y="198" text-anchor="middle">Limit: slow (~4 min/action in Cosmos planning), contact drift</text>

      <!-- Panel (b): Latent WM -->
      <rect class="n-pn" x="464" y="12" width="424" height="214" rx="4"/>
      <text class="fl-b" x="676" y="34" text-anchor="middle">(b) Latent / JEPA world models</text>
      <text class="fs" x="676" y="51" text-anchor="middle">DayDreamer · DINO-WM · V-JEPA 2-AC · LaDi-WM</text>

      <rect class="n-bl" x="480" y="72" width="96" height="44" rx="4"/>
      <text class="fl" x="528" y="92" text-anchor="middle">Encoder</text>
      <text class="fs" x="528" y="108" text-anchor="middle">frozen → <tspan class="fm">z</tspan><tspan font-size="9" dy="2">t</tspan></text>
      <line class="edge" x1="576" y1="94" x2="604" y2="94" marker-end="url(#arr)"/>

      <rect class="n-hi" x="604" y="72" width="122" height="44" rx="4"/>
      <text class="fl-b" x="665" y="92" text-anchor="middle">Predictor</text>
      <text class="fs" x="665" y="108" text-anchor="middle"><tspan class="fm">f</tspan><tspan font-size="9" dy="2">θ</tspan><tspan dy="-2">(</tspan><tspan class="fm">z</tspan><tspan font-size="9" dy="2">t</tspan><tspan dy="-2">, </tspan><tspan class="fm">a</tspan><tspan font-size="9" dy="2">t</tspan><tspan dy="-2">) → </tspan><tspan class="fm">ẑ</tspan><tspan font-size="9" dy="2">t+1</tspan></text>
      <line class="edge" x1="726" y1="94" x2="754" y2="94" marker-end="url(#arr)"/>

      <rect class="n-gr" x="754" y="72" width="118" height="44" rx="4"/>
      <text class="fl" x="813" y="92" text-anchor="middle">CEM / MPC</text>
      <text class="fs" x="813" y="108" text-anchor="middle">match <tspan class="fm">z</tspan><tspan font-size="9" dy="2">goal</tspan></text>

      <rect class="n-wh" x="480" y="136" width="392" height="32" rx="3"/>
      <text class="fs" x="676" y="156" text-anchor="middle">Strength: zero-shot planning (~16 s/action, &lt;62 h DROID)</text>
      <rect class="n-rd" x="480" y="178" width="392" height="32" rx="3"/>
      <text class="fs" x="676" y="198" text-anchor="middle">Limit: short horizons, camera sensitivity, needs action labels</text>
    </svg>
  </div>
  <figcaption><b>Figure 5. Two world-model families solve different jobs.</b> Video generators (UniSim, Cosmos) act as synthetic simulators and data engines. Latent predictors (DINO-WM, V-JEPA 2-AC) skip pixel reconstruction to plan directly in feature space.</figcaption>
</figure>

<ul>
  <li><b>Pixel / video world models</b> predict future RGB frames. <b>UniSim</b> <a href="#ref-22">[22]</a> trained an action-conditioned video diffusion model as an interactive simulator for zero-shot policy transfer. NVIDIA's <b>Cosmos</b> <a href="#ref-23">[23]</a> scaled this to ~100M clips curated from 20M hours of video as a pre-trained "physical AI" platform. They shine at generating synthetic data and visual rollouts, but generating pixels at control time is expensive (4 minutes per action when Cosmos is used as a planner, per V-JEPA 2 Table 3).</li>
  <li><b>Latent world models</b> predict compact embeddings instead of pixels. <b>DayDreamer</b> <a href="#ref-24">[24]</a> trained an A1 quadruped to roll over and walk in ~1 hour on real hardware via imagined latent rollouts, though one model per task. <b>DINO-WM</b> <a href="#ref-25">[25]</a> froze DINOv2 patch features and trained an offline, task-agnostic dynamics transformer for zero-shot goal planning. <b>V-JEPA 2-AC</b> <a href="#ref-26">[26]</a> pretrained on &gt;1M hours of video, froze the encoder, trained an action-conditioned predictor on under 62 hours of DROID, and ran zero-shot pick-and-place on Franka arms in two labs at 16 seconds per action. In locomotion, <b>Denoising World Model Learning</b> <a href="#ref-27">[27]</a> (RSS 2024 finalist) used a latent world model purely as a state estimator to let a humanoid cross snow and stairs.</li>
</ul>

<p>The newest CoRL 2025 and RSS 2026 titles—<i>LaDi-WM</i>, <i>DiWA</i>, <i>Act2Goal</i>, <i>Self-Improving Robot Policy with Compositional World Model</i>—show the next step starting: coupling latent world models directly to diffusion policies and VLAs for planning and online adaptation.</p>
</section>

<section id="bodies-and-core">
<h2 data-toc="bodies-and-core">5. Whole bodies, RL's new job, and the classical core</h2>
<ol class="stage-bar" aria-label="Survey sections">
  <li class="done"><a href="#venues">1. Trends</a></li>
  <li class="done"><a href="#stack">2. Stack</a></li>
  <li class="done"><a href="#vla-axis">3. VLAs</a></li>
  <li class="done"><a href="#world-models">4. World models</a></li>
  <li class="current"><a href="#bodies-and-core">5. Bodies &amp; core</a></li>
  <li><a href="#labs">6. Labs</a></li>
  <li><a href="#open-gap">7. Open gaps</a></li>
</ol>

<p>While VLAs grab headlines on tabletop arms, the steepest embodiment shift in the title data is off the table: <b>humanoids</b> climbed from 0% of CoRL+RSS titles in 2022–2023 to 4.9% in 2025 and 6.2% at RSS 2026, while <b>dexterous hands</b> more than doubled from 3.7% to 8.0%.</p>

<figure id="fig-embodiment">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 218" role="img" aria-label="Embodiment growth at CoRL+RSS versus enduring classical topics at ICRA+IROS">
      <!-- Panel (a): CoRL+RSS Embodiments -->
      <rect class="n-pn" x="12" y="12" width="340" height="194" rx="4"/>
      <text class="fl-b" x="182" y="34" text-anchor="middle">(a) CoRL + RSS: embodiments</text>
      <line stroke="#9A9A9A" stroke-width="1" x1="112" y1="48" x2="112" y2="186"/>

      <!-- scale: 20 px per 1% (max 10% = 200px) -->
      <text class="fs" x="104" y="68" text-anchor="end">Dexterous</text>
      <rect class="n-bl" x="112" y="54" width="74" height="9" rx="2"/>
      <rect class="n-hi" x="112" y="65" width="160" height="10" rx="2"/>
      <text class="fs" x="278" y="73">3.7 → 8.0%</text>

      <text class="fs" x="104" y="102" text-anchor="end">Legged</text>
      <rect class="n-bl" x="112" y="88" width="52" height="9" rx="2"/>
      <rect class="n-hi" x="112" y="99" width="132" height="10" rx="2"/>
      <text class="fs" x="250" y="107">2.6 → 6.6%</text>

      <text class="fs" x="104" y="136" text-anchor="end">Humanoid</text>
      <rect class="n-bl" x="112" y="122" width="2" height="9" rx="1"/>
      <rect class="n-hi" x="112" y="133" width="98" height="10" rx="2"/>
      <text class="fs" x="216" y="141">0 → 4.9% (6.2% '26)</text>

      <text class="fs" x="104" y="170" text-anchor="end">Tactile</text>
      <rect class="n-bl" x="112" y="156" width="88" height="9" rx="2"/>
      <rect class="n-hi" x="112" y="167" width="108" height="10" rx="2"/>
      <text class="fs" x="226" y="175">4.4 → 5.4%</text>

      <!-- Panel (b): ICRA+IROS Classical Core -->
      <rect class="n-pn" x="368" y="12" width="340" height="194" rx="4"/>
      <text class="fl-b" x="538" y="34" text-anchor="middle">(b) ICRA + IROS: classical core</text>
      <line stroke="#9A9A9A" stroke-width="1" x1="468" y1="48" x2="468" y2="186"/>

      <!-- scale: 11.5 px per 1% -->
      <text class="fs" x="460" y="68" text-anchor="end">3D / point cloud</text>
      <rect class="n-bl" x="468" y="54" width="101" height="9" rx="2"/>
      <rect class="n-gr" x="468" y="65" width="136" height="10" rx="2"/>
      <text class="fs" x="610" y="73">8.8 → 11.8%</text>

      <text class="fs" x="460" y="102" text-anchor="end">SLAM / loc.</text>
      <rect class="n-bl" x="468" y="88" width="98" height="9" rx="2"/>
      <rect class="n-gr" x="468" y="99" width="96" height="10" rx="2"/>
      <text class="fs" x="570" y="107">steady ~8–9%</text>

      <text class="fs" x="460" y="136" text-anchor="end">Safety</text>
      <rect class="n-bl" x="468" y="122" width="71" height="9" rx="2"/>
      <rect class="n-gr" x="468" y="133" width="94" height="10" rx="2"/>
      <text class="fs" x="568" y="141">6.2 → 8.2%</text>

      <text class="fs" x="460" y="170" text-anchor="end">3DGS / NeRF</text>
      <rect class="n-bl" x="468" y="156" width="2" height="9" rx="1"/>
      <rect class="n-gr" x="468" y="167" width="30" height="10" rx="2"/>
      <text class="fs" x="504" y="175">0.1 → 2.6%</text>
    </svg>
  </div>
  <figcaption><b>Figure 6. Two simultaneous layers of the field (2022 blue vs. 2025 amber/green).</b> Learning venues pushed into humanoids and dexterous hands, while broad robotics kept SLAM steady, grew safety everywhere, and adopted 3D Gaussian Splatting.</figcaption>
</figure>

<h3>RL did not die—it changed jobs</h3>
<p>You cannot teleoperate a quadruped jumping across gaps or a humanoid recovering from a shove. The winning recipe for agile bodies remains massively parallel simulation, privileged-teacher RL, and distillation to onboard depth (<b>Robot Parkour</b> <a href="#ref-28">[28]</a>, <b>Extreme Parkour</b>, <b>ANYmal Parkour</b>), increasingly fed by everyday human video reconstructed into 4D scenes (<b>VideoMimic</b>, CoRL 2025 Best Student Paper; <b>OmniRetarget</b>, ICRA 2026 Best Paper).</p>

<p>Two award winners show RL's resurgence in 2025–2026. <b>UniFP</b> <a href="#ref-29">[29]</a> (CoRL 2025 Best Paper) trains an RL policy to estimate contact forces from proprioception history without force sensors, lifting success on contact-rich loco-manipulation tasks by +39.5%. <b>FlashSAC</b> <a href="#ref-30">[30]</a> (RSS 2026 Outstanding Paper) stabilizes off-policy RL on high-DoF bodies using bounded norms and bigger networks, learning humanoid walking in ~20 minutes versus ~3 hours for PPO across 60+ tasks in 10 simulators.</p>

<h3>The classical core absorbs learning</h3>
<p>At ICRA and IROS, classical robotics is not shrinking—it is absorbing neural components where geometry or guarantees matter. SLAM holds 8–9% every year (<b>MAC-VO</b>, ICRA 2025 Best Paper, pairs learned stereo odometry with metric covariance). Convex optimization still wins top awards (<b>GCS</b> <a href="#ref-31">[31]</a> turns collision-free motion planning into shortest paths in graphs of convex sets; <b>Fabrica</b> won CoRL 2025 Best Paper by combining planning and learning for dual-arm assembly). <b>3D Gaussian Splatting</b> jumped from 0 to 71 titles for mapping and digital twins, and <b>safety / robustness</b> climbed at every conference (to 8.2% at ICRA+IROS and 12.9% at RSS 2026) precisely because learned policies need monitoring and guarantees.</p>
</section>

<section id="labs">
<h2 data-toc="labs">6. Who pushes which layer: 17 labs</h2>
<ol class="stage-bar" aria-label="Survey sections">
  <li class="done"><a href="#venues">1. Trends</a></li>
  <li class="done"><a href="#stack">2. Stack</a></li>
  <li class="done"><a href="#vla-axis">3. VLAs</a></li>
  <li class="done"><a href="#world-models">4. World models</a></li>
  <li class="done"><a href="#bodies-and-core">5. Bodies &amp; core</a></li>
  <li class="current"><a href="#labs">6. Labs</a></li>
  <li><a href="#open-gap">7. Open gaps</a></li>
</ol>

<p>Mapping 17 frequently awarded labs against their verified arXiv papers reveals a clean division of labor. <b>Industry labs</b> (Google DeepMind, Physical Intelligence, NVIDIA GEAR, Toyota Research Institute, Meta FAIR, Amazon FAR) set model scale, multi-thousand-hour datasets, and blind evaluation standards. <b>Academic labs</b> invent the mechanisms and data tools that industry scales—ACT and OpenVLA (Stanford IRIS), Diffusion Policy and UMI (Stanford REAL), Open X and DSRL (Berkeley RAIL), VideoMimic (BAIR), GCS and Feature Fields (MIT), FlashSAC (TU Darmstadt/KAIST), and RDT-1B / DWL / Seer / UniFP across China's frontier labs.</p>

<figure class="wide" id="fig-labs-table">
  <div class="table-wrap">
    <table class="cvpr-table lab-matrix">
      <thead>
        <tr>
          <th>Lab (Leads)</th>
          <th>LLM</th>
          <th>Diff.</th>
          <th>Data</th>
          <th>VLA</th>
          <th>WM</th>
          <th>Repr.</th>
          <th>RL/Leg</th>
          <th>Class.</th>
          <th>Verified anchor papers</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="row-key">Stanford IRIS (Finn)</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-on">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-on">●</td><td class="dot-off">·</td><td>ALOHA/ACT, OpenVLA, HumanPlus</td></tr>
        <tr><td class="row-key">Stanford SVL (Li, Wu)</td><td class="dot-on">●</td><td class="dot-on">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-on">●</td><td>VoxPoser, ReKep, BEHAVIOR-1K</td></tr>
        <tr><td class="row-key">Stanford REAL (Song)</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td>Diffusion Policy, UMI, DexUMI</td></tr>
        <tr><td class="row-key">Berkeley RAIL (Levine)</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-hi">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-off">·</td><td>Open X, Octo, SERL, DSRL</td></tr>
        <tr><td class="row-key">Berkeley BAIR</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-off">·</td><td>VideoMimic, DayDreamer, OmniRetarget</td></tr>
        <tr><td class="row-key">CMU (Pathak, Shi)</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-off">·</td><td>Extreme Parkour, LocoFormer, OmniRetarget</td></tr>
        <tr><td class="row-key">MIT (Tedrake, Isola)</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-hi">●</td><td>GCS, Distilled Feature Fields</td></tr>
        <tr><td class="row-key cell-bl">Google DeepMind</td><td class="dot-on">●</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td>SayCan, RT-2, Gemini Robotics</td></tr>
        <tr><td class="row-key cell-bl">Physical Intelligence</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-on">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-off">·</td><td>$\pi_0$, FAST, $\pi_{0.5}$</td></tr>
        <tr><td class="row-key cell-bl">NVIDIA GEAR</td><td class="dot-on">●</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-hi">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td>GR00T N1, Cosmos, DrEureka</td></tr>
        <tr><td class="row-key cell-bl">Toyota Research Inst.</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td>TRI LBM (~1,700 h), UMI</td></tr>
        <tr><td class="row-key cell-bl">Meta FAIR + NYU</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td>V-JEPA 2-AC, DINO-WM, Dobb-E</td></tr>
        <tr><td class="row-key">ETH Zurich RSL (Hutter)</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-on">●</td><td>ANYmal Parkour, field locomotion</td></tr>
        <tr><td class="row-key">TU Darmstadt IAS (Peters)</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-off">·</td><td>FlashSAC (RSS 2026)</td></tr>
        <tr><td class="row-key">Tsinghua (Zhu, Chen)</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-on">●</td><td class="dot-hi">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-off">·</td><td>RDT-1B, Denoising WM Humanoid</td></tr>
        <tr><td class="row-key">Shanghai AI Lab (Pang)</td><td class="dot-off">·</td><td class="dot-on">●</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td>Seer (predictive inverse dynamics)</td></tr>
        <tr><td class="row-key">BIGAI &amp; Amazon FAR</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-off">·</td><td class="dot-hi">●</td><td class="dot-off">·</td><td>UniFP (CoRL '25), OmniRetarget (ICRA '26)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 2. Verified lab-by-direction map across 17 active groups.</b> Dots reflect verified papers listed in the right column (not exhaustive lab descriptions); blue-shaded rows mark industry labs. Notice how sparse the overlap between the VLA column and the World Model column still is.</figcaption>
</figure>
</section>

<section id="open-gap">
<h2 data-toc="open-gap">7. Four live debates and the open gap</h2>
<ol class="stage-bar" aria-label="Survey sections">
  <li class="done"><a href="#venues">1. Trends</a></li>
  <li class="done"><a href="#stack">2. Stack</a></li>
  <li class="done"><a href="#vla-axis">3. VLAs</a></li>
  <li class="done"><a href="#world-models">4. World models</a></li>
  <li class="done"><a href="#bodies-and-core">5. Bodies &amp; core</a></li>
  <li class="done"><a href="#labs">6. Labs</a></li>
  <li class="current"><a href="#open-gap">7. Open gaps</a></li>
</ol>

<p>Across the 41 papers read in full, four technical debates remain genuinely unsettled. Neither side has knocked out the other:</p>

<figure class="wide" id="fig-debates">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Debate</th><th>Side A</th><th>Side B</th><th>Current read</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key">2D vs. 3D input</td><td>2D RGB + web VLM (RT-2, OpenVLA, $\pi_0$)</td><td>3D point clouds / fields (DP3 +24.2%, DFF, ReKep)</td><td>3D wins with few demos; 2D wins on web transfer</td></tr>
        <tr><td class="row-key">Tokens vs. flow</td><td>Discrete tokens (OpenVLA; FAST 5× faster train)</td><td>Diffusion / flow heads (DP, $\pi_0$, GR00T N1)</td><td>Flow/diffusion is default; FAST narrows the gap</td></tr>
        <tr><td class="row-key">Sim vs. real data</td><td>Real teleop at scale (DROID 76k, $\pi$ &gt;10k h, TRI 1.7k h)</td><td>Sim + RL + Cosmos video (Parkour, OmniRetarget)</td><td>Locomotion = sim; manipulation = real + growing sim</td></tr>
        <tr><td class="row-key">End-to-end vs. modular</td><td>One VLA ($\pi_{0.5}$, Gemini Robotics, GR00T N1)</td><td>Modular planners (SayCan, ReKep, GCS)</td><td>Hierarchy returned inside VLAs (subtasks, System 2/1)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 3. Four open architectural debates and the evidence on each side.</b> Watch how the field often resolves a debate by fusing both sides—such as dual-system VLAs reintroducing hierarchy inside end-to-end models.</figcaption>
</figure>

<h3>The core gap: VLAs act without predicting; world models predict without scale</h3>
<p>Look back at the VLA and World Model columns of Table 2. Today they mostly live in separate systems, and the limitations sections of the frontier papers admit why each side alone is incomplete:</p>
<ul>
  <li><b>Frontier VLAs</b> ($\pi_0$, OpenVLA, GR00T N1) map observation and text straight to an action chunk with no explicit model of consequences. When they fail on a new contact or scene, the fix is collecting more demonstrations or running RL post-training (DSRL).</li>
  <li><b>Latent world models</b> (DINO-WM, V-JEPA 2-AC) plan zero-shot from under 62 hours of data, but their own authors flag four walls: autoregressive error buildup over long horizons, sensitivity to camera viewpoint (V-JEPA 2-AC had to hand-pick a working camera pose), 16 s/action planning latency, and a need for labeled actions with broad state-action coverage (DINO-WM).</li>
</ul>

<figure id="fig-wam-gap">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 212" role="img" aria-label="Convergence of Vision-Language-Action models and latent world models around a shared latent state">
      <!-- Left top: VLA -->
      <rect class="n-bl" x="14" y="18" width="208" height="72" rx="4"/>
      <text class="fl-b" x="118" y="42" text-anchor="middle">VLAs (π₀ · OpenVLA)</text>
      <text class="fs" x="118" y="61" text-anchor="middle">Scales on web + real data</text>
      <text class="fs" x="118" y="77" text-anchor="middle" fill="#B04A45">Acts without predicting</text>

      <!-- Left bottom: Latent WM -->
      <rect class="n-gr" x="14" y="122" width="208" height="72" rx="4"/>
      <text class="fl-b" x="118" y="146" text-anchor="middle">Latent WMs (JEPA · DINO)</text>
      <text class="fs" x="118" y="165" text-anchor="middle">Zero-shot foresight (&lt;62 h)</text>
      <text class="fs" x="118" y="181" text-anchor="middle" fill="#B04A45">Short horizon · view-sensitive</text>

      <!-- Converging arrows -->
      <path class="edge" d="M222,54 H258 V106 H290" marker-end="url(#arr)"/>
      <path class="edge" d="M222,158 H258 V106"/>

      <!-- Center: Shared latent interface -->
      <rect class="n-hi" x="290" y="54" width="160" height="104" rx="4"/>
      <text class="fl-b" x="370" y="84" text-anchor="middle">Shared latent <tspan class="fm">z</tspan><tspan font-size="9" dy="2">t</tspan></text>
      <text class="fs" x="370" y="106" text-anchor="middle">3D &amp; view-invariant</text>
      <text class="fs" x="370" y="124" text-anchor="middle">Predictive + actionable</text>
      <text class="fs" x="370" y="144" text-anchor="middle" fill="#C46A00">(e.g., Seer, DiWA)</text>

      <!-- Outputs to dual heads -->
      <path class="edge" d="M450,106 H484 V56 H512" marker-end="url(#arr)"/>
      <path class="edge" d="M484,106 V156 H512" marker-end="url(#arr)"/>

      <rect class="n-wh" x="512" y="28" width="194" height="56" rx="4"/>
      <text class="fl-b" x="609" y="52" text-anchor="middle">Fast action expert</text>
      <text class="fs" x="609" y="70" text-anchor="middle">Propose candidate chunks</text>

      <rect class="n-wh" x="512" y="128" width="194" height="56" rx="4"/>
      <text class="fl-b" x="609" y="152" text-anchor="middle">Latent predictor</text>
      <text class="fs" x="609" y="170" text-anchor="middle">Verify &amp; score before acting</text>

      <!-- Feedback arrow between verifier and action -->
      <line class="edge-hi" x1="609" y1="128" x2="609" y2="84" marker-end="url(#arr-hi)"/>
    </svg>
  </div>
  <figcaption><b>Figure 7. Where the next wave of mechanism papers sits.</b> Training one 3D- and viewpoint-grounded latent state that supports both fast action generation and short-horizon latent verification closes the gap between VLAs and world models.</figcaption>
</figure>

<p>That intersection yields five concrete, academic-scale research directions grounded directly in published limitations:</p>
<ol>
  <li><b>Predict-then-act VLAs:</b> Add a latent future-prediction head to an open VLA (OpenVLA-OFT or $\pi_0$-style) and test whether foresight helps long-horizon tasks (building on <b>Seer</b> <a href="#ref-32">[32]</a>).</li>
  <li><b>World models as chunk verifiers:</b> Instead of slow CEM search from scratch, let a VLA propose $K$ candidate action chunks and use a fast latent world model to score and reject bad ones before execution—comparing directly against DSRL.</li>
  <li><b>Viewpoint-robust latents:</b> Attack V-JEPA 2-AC's camera-sensitivity limit directly by conditioning visual latents on camera extrinsics (the exact theme that won ICRA 2026's Robot Learning award).</li>
  <li><b>Action-free latent pretraining:</b> Infer latent actions from unlabeled human video so world models stop requiring ground-truth robot action coverage (DINO-WM's stated bottleneck).</li>
  <li><b>3D-aware contact latents:</b> Lift 2D features to 3D (following DFF and DP3) or estimate contact force (following UniFP) inside the world model for precision manipulation.</li>
</ol>

<details class="worked">
  <summary>Curated reading path through the 41 core papers (5 tiers)</summary>
  <div class="worked-body">
    <p><b>1 · Foundations:</b> SayCan, Code as Policies, ACT/ALOHA, Diffusion Policy, R3M, DayDreamer, GCS.<br>
    <b>2 · Data &amp; generalists:</b> Open X-Embodiment, DROID, UMI, Mobile ALOHA, Octo, RT-2, OpenVLA.<br>
    <b>3 · Frontier VLAs:</b> $\pi_0$, FAST, $\pi_{0.5}$, GR00T N1, Gemini Robotics, RDT-1B, TRI LBM, DSRL.<br>
    <b>4 · World models &amp; 3D features:</b> UniSim, Cosmos, DINO-WM, V-JEPA 2, Seer, Denoising WM Humanoid, Distilled Feature Fields, DP3.<br>
    <b>5 · Whole bodies &amp; control:</b> Robot Parkour, Extreme Parkour, ANYmal Parkour, HumanPlus, VideoMimic, OmniRetarget, UniFP, FlashSAC.</p>
  </div>
</details>

<p>If you want a step-by-step curriculum to build the math and code behind these papers, see <a href="robotics-research-roadmap-2026.html">Robotics and Embodied AI Research Roadmap</a>; for turning one of these gaps into a controlled experiment, see <a href="from-research-idea-to-first-ai-paper.html">How a Research Idea Becomes a Paper</a>.</p>
</section>

<section id="references">
<h2 data-toc="references">References</h2>
<ol class="refs-list">
  <li id="ref-1">M. Ahn et al. “Do As I Can, Not As I Say: Grounding Language in Robotic Affordances (SayCan).” <i>CoRL</i>, 2022. arXiv:2204.01691.</li>
  <li id="ref-2">W. Huang et al. “VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models.” <i>CoRL</i>, 2023. arXiv:2307.05973.</li>
  <li id="ref-3">W. Huang et al. “ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation.” <i>CoRL</i>, 2024. arXiv:2409.01652.</li>
  <li id="ref-4">T. Z. Zhao et al. “Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware (ALOHA / ACT).” <i>RSS</i>, 2023. arXiv:2304.13705.</li>
  <li id="ref-5">C. Chi et al. “Diffusion Policy: Visuomotor Policy Learning via Action Diffusion.” <i>RSS</i>, 2023. arXiv:2303.04137.</li>
  <li id="ref-6">Y. Ze et al. “3D Diffusion Policy (DP3).” <i>RSS</i>, 2024. arXiv:2403.03954.</li>
  <li id="ref-7">A. Wagenmaker et al. “Steering Your Diffusion Policy with Latent Space Reinforcement Learning (DSRL).” <i>CoRL</i> finalist, 2025. arXiv:2506.15799.</li>
  <li id="ref-8">Open X-Embodiment Collaboration. “Open X-Embodiment: Robotic Learning Datasets and RT-X Models.” <i>ICRA</i> Best Paper, 2024. arXiv:2310.08864.</li>
  <li id="ref-9">A. Khazatsky, K. Pertsch et al. “DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset.” <i>RSS</i>, 2024. arXiv:2403.12945.</li>
  <li id="ref-10">C. Chi et al. “Universal Manipulation Interface (UMI).” <i>RSS</i>, 2024. arXiv:2402.10329; X. Xu et al., “DexUMI,” <i>CoRL</i> finalist, 2025, arXiv:2505.21864.</li>
  <li id="ref-11">Z. Fu et al. “HumanPlus: Humanoid Shadowing and Imitation from Humans.” <i>CoRL</i> finalist, 2024. arXiv:2406.10454.</li>
  <li id="ref-12">L. Yang et al. “OmniRetarget: Interaction-Preserving Data Generation for Humanoid Whole-Body Loco-Manipulation.” <i>ICRA</i> Best Paper, 2026. arXiv:2509.26633.</li>
  <li id="ref-13">A. Brohan et al. “RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control.” <i>CoRL</i>, 2023. arXiv:2307.15818.</li>
  <li id="ref-14">M. J. Kim, K. Pertsch et al. “OpenVLA: An Open-Source Vision-Language-Action Model.” <i>CoRL</i> finalist, 2024. arXiv:2406.09246.</li>
  <li id="ref-15">K. Black et al. “$\pi_0$: A Vision-Language-Action Flow Model for General Robot Control.” <i>RSS</i>, 2025. arXiv:2410.24164.</li>
  <li id="ref-16">K. Pertsch et al. “FAST: Efficient Action Tokenization for Vision-Language-Action Models.” <i>RSS</i> finalist, 2025. arXiv:2501.09747.</li>
  <li id="ref-17">Physical Intelligence et al. “$\pi_{0.5}$: A Vision-Language-Action Model with Open-World Generalization.” <i>CoRL</i> finalist, 2025. arXiv:2504.16054.</li>
  <li id="ref-18">NVIDIA. “GR00T N1: An Open Foundation Model for Generalist Humanoid Robots.” 2025. arXiv:2503.14734.</li>
  <li id="ref-19">S. Liu et al. “RDT-1B: A Diffusion Foundation Model for Bimanual Manipulation.” <i>ICLR</i>, 2025. arXiv:2410.07864.</li>
  <li id="ref-20">S. Nair et al. “R3M: A Universal Visual Representation for Robot Manipulation.” <i>CoRL</i>, 2022. arXiv:2203.12601.</li>
  <li id="ref-21">W. Shen et al. “Distilled Feature Fields Enable Few-Shot Manipulation.” <i>CoRL</i> Best Paper, 2023. arXiv:2308.07931.</li>
  <li id="ref-22">M. Yang et al. “Learning Interactive Real-World Simulators (UniSim).” <i>ICLR</i>, 2024. arXiv:2310.06114.</li>
  <li id="ref-23">NVIDIA. “Cosmos World Foundation Model Platform for Physical AI.” 2025. arXiv:2501.03575.</li>
  <li id="ref-24">P. Wu et al. “DayDreamer: World Models for Physical Robot Learning.” <i>CoRL</i>, 2022. arXiv:2206.14176.</li>
  <li id="ref-25">G. Zhou, H. Pan, Y. LeCun, and L. Pinto. “DINO-WM: World Models on Pre-trained Visual Features enable Zero-shot Planning.” 2024. arXiv:2411.04983.</li>
  <li id="ref-26">M. Assran et al. “V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning.” 2025. arXiv:2506.09985.</li>
  <li id="ref-27">X. Gu et al. “Advancing Humanoid Locomotion: Mastering Challenging Terrains with Denoising World Model Learning.” <i>RSS</i> finalist, 2024. arXiv:2408.14472.</li>
  <li id="ref-28">Z. Zhuang et al. “Robot Parkour Learning.” <i>CoRL</i> finalist, 2023. arXiv:2309.05665.</li>
  <li id="ref-29">P. Zhi et al. “Learning a Unified Policy for Position and Force Control in Legged Loco-Manipulation (UniFP).” <i>CoRL</i> Best Paper, 2025. arXiv:2505.20829.</li>
  <li id="ref-30">J. Kim et al. “FlashSAC: Fast and Stable Off-Policy Reinforcement Learning for High-Dimensional Robot Control.” <i>RSS</i> Outstanding Paper, 2026. arXiv:2604.04539.</li>
  <li id="ref-31">T. Marcucci et al. “Motion Planning around Obstacles with Convex Optimization (GCS).” 2022. arXiv:2205.04422.</li>
  <li id="ref-32">Y. Tian et al. “Predictive Inverse Dynamics Models are Scalable Learners for Robotic Manipulation (Seer).” 2024. arXiv:2412.15109.</li>
</ol>
</section>
</div>
