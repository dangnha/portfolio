---
title: "How a Research Idea Becomes a Paper"
date: "2026-12-04"
category: "Research Notes"
summary: "A practical guide for ML and CV researchers: find a real gap, write a hypothesis that can fail, rule out the boring explanations, and write the paper from the results outward."
deck: "One running example, from a vague topic to a result you can defend."
seoDescription: "Find a literature gap, write a falsifiable hypothesis, run matched experiments, and turn your results into your first AI or machine learning paper."
tags: ["Research Methodology", "Machine Learning", "Experiment Design", "Academic Writing"]
readTime: "14 min read"
format: "html"
seoTitle: "AI Research Methodology: How a Research Idea Becomes a Paper"
image: "blog/images/from-research-idea-to-first-ai-paper.jpg"
updated: "2026-12-05"
---

<div class="academic-article" id="top">
<svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">
  <defs>
    <marker id="arr" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#222222"/></marker>
    <marker id="arr-hi" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#C46A00"/></marker>
    <marker id="arr-gr" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#6FA36A"/></marker>
    <marker id="arr-rd" viewBox="0 0 8 6" refX="7.5" refY="3" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0,0.5 L7.5,3 L0,5.5 z" fill="#B04A45"/></marker>
  </defs>
</svg>

<p>Your new module beats the baseline by 1.8 points. Is that a finding?</p>

<p>Not yet. The same number can come from at least four places. Maybe your idea works. Maybe the module just added parameters. Maybe the split leaked. Maybe you ran twenty seeds and kept the best one.</p>

<figure id="fig-four-causes">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 176" role="img" aria-label="One benchmark gain explained by four competing causes">
      <rect class="n-pn" x="12" y="16" width="212" height="144" rx="4"/>
      <text class="fl-b" x="118" y="38" text-anchor="middle">Observed score</text>
      <text class="fs" x="28" y="76">Baseline</text>
      <rect class="n-bl" x="88" y="62" width="84" height="20" rx="3"/>
      <text class="fs" x="178" y="76">84.0</text>
      <text class="fs" x="28" y="114">New run</text>
      <rect class="n-hi" x="88" y="100" width="102" height="20" rx="3"/>
      <text class="fl-b" x="196" y="115">85.8</text>
      <text class="fs" x="118" y="144" text-anchor="middle">+1.8 (illustrative)</text>

      <path class="edge" d="M224,88 H262 V35 H296" marker-end="url(#arr)"/>
      <path class="edge" d="M262,88 V70 H296" marker-end="url(#arr)"/>
      <path class="edge" d="M262,88 V105 H296" marker-end="url(#arr)"/>
      <path class="edge" d="M262,88 V140 H296" marker-end="url(#arr)"/>

      <rect class="n-gr" x="296" y="20" width="184" height="30" rx="4"/>
      <text class="fl-b" x="388" y="40" text-anchor="middle">The idea works</text>
      <line class="edge-gr" x1="480" y1="35" x2="516" y2="35" marker-end="url(#arr-gr)"/>
      <text class="fs" x="524" y="39">what you hope</text>

      <rect class="n-rd" x="296" y="55" width="184" height="30" rx="4"/>
      <text class="fl" x="388" y="75" text-anchor="middle">More parameters</text>
      <line class="edge-rd" x1="480" y1="70" x2="516" y2="70" marker-end="url(#arr-rd)"/>
      <text class="fs" x="524" y="74">matched control</text>

      <rect class="n-rd" x="296" y="90" width="184" height="30" rx="4"/>
      <text class="fl" x="388" y="110" text-anchor="middle">Leaky split</text>
      <line class="edge-rd" x1="480" y1="105" x2="516" y2="105" marker-end="url(#arr-rd)"/>
      <text class="fs" x="524" y="109">identity-disjoint split</text>

      <rect class="n-rd" x="296" y="125" width="184" height="30" rx="4"/>
      <text class="fl" x="388" y="145" text-anchor="middle">Lucky seed</text>
      <line class="edge-rd" x1="480" y1="140" x2="516" y2="140" marker-end="url(#arr-rd)"/>
      <text class="fs" x="524" y="144">3+ seeds</text>
    </svg>
  </div>
  <figcaption><b>Figure 1. One number, four stories.</b> Each red explanation has a cheap test (right). A finding is what is left after those tests.</figcaption>
</figure>

<p>Most of research is ruling out the boring explanations. This post walks through that work with one running example, from a vague topic to a result you can defend. The numbers in the example are illustrative. The process is not.</p>

<section id="shape">
<h2 data-toc="shape">The shape of a project</h2>

<p>Good projects have an hourglass shape. You start wide, reading a whole area. You narrow to one question small enough to test. You go deep in a single controlled setting until you understand why something works. Then you widen again, but only as far as your evidence reaches.</p>

<figure id="fig-hourglass">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 300" role="img" aria-label="Hourglass shape of a research project">
      <polygon class="n-bl" points="200,24 520,24 392,132 328,132"/>
      <circle cx="250" cy="38" r="3.5" fill="#5B7FB0"/>
      <circle cx="302" cy="50" r="3.5" fill="#5B7FB0"/>
      <circle cx="356" cy="36" r="3.5" fill="#5B7FB0"/>
      <circle cx="414" cy="48" r="3.5" fill="#5B7FB0"/>
      <circle cx="468" cy="36" r="3.5" fill="#5B7FB0"/>
      <circle cx="330" cy="80" r="3.5" fill="#5B7FB0"/>
      <circle cx="392" cy="76" r="3.5" fill="#5B7FB0"/>
      <circle cx="360" cy="112" r="3.5" fill="#5B7FB0"/>

      <rect class="n-hi" x="328" y="132" width="64" height="64"/>
      <circle cx="360" cy="164" r="5" fill="#C46A00"/>

      <polygon class="n-gr" points="328,196 392,196 480,284 240,284"/>

      <text class="fl-b" x="180" y="80" text-anchor="end" fill="#5B7FB0">Narrow</text>
      <text class="fl-b" x="180" y="168" text-anchor="end" fill="#C46A00">Deepen</text>
      <text class="fl-b" x="180" y="248" text-anchor="end" fill="#3B6E36">Broaden</text>

      <line class="edge-dash" x1="506" y1="40" x2="540" y2="40"/>
      <text class="fl" x="548" y="44">Broad topic</text>
      <line class="edge-dash" x1="452" y1="86" x2="540" y2="86"/>
      <text class="fl" x="548" y="90">Problem matrix</text>
      <line class="edge-dash" x1="406" y1="124" x2="540" y2="124"/>
      <text class="fl" x="548" y="128">One testable question</text>
      <line class="edge-dash" x1="398" y1="164" x2="540" y2="164"/>
      <text class="fl" x="548" y="168">Controlled runs</text>
      <line class="edge-dash" x1="452" y1="250" x2="540" y2="250"/>
      <text class="fl" x="548" y="254">Claim with scope</text>
    </svg>
  </div>
  <figcaption><b>Figure 2. Narrow, deepen, broaden.</b> Dots are papers you read. The bottom is narrower than the top on purpose: your final claim covers less ground than the topic you started with.</figcaption>
</figure>

<p>The running example: train a facial expression classifier on RAF-DB, test it on AffectNet, and ask it to reject an expression it never saw in training (contempt). This combines two known problems, dataset shift and open-set recognition, which is often where the open questions are.</p>
</section>

<section id="gap">
<h2 data-toc="gap">Read by problem, not by paper</h2>
<ol class="stage-bar" aria-label="Project progress">
  <li class="current"><a href="#gap">Gap</a></li>
  <li><a href="#hypothesis">Hypothesis</a></li>
  <li><a href="#instrument">Instrument</a></li>
  <li><a href="#loop">Loop</a></li>
  <li><a href="#pivot">Pivot</a></li>
  <li><a href="#writing">Write</a></li>
</ol>

<p>The usual first month looks like this: forty PDFs, one summary per paper, and no clear idea of where the field is stuck. Summaries describe papers. You need something that describes the problem.</p>

<p>Start by reading less of each paper. Keshav's three-pass method <a href="#ref-2">[2]</a> is a good filter:</p>
<ol>
  <li><b>Pass 1, 5–10 minutes.</b> Title, abstract, introduction, figures. Keep or drop.</li>
  <li><b>Pass 2, up to an hour.</b> Tables, baselines, ablations. Is the evidence convincing?</li>
  <li><b>Pass 3, several hours.</b> Only for the 5–10 papers you will build on. Re-derive the method and read the code.</li>
</ol>

<p>Once you have 15–20 papers, stop writing summaries and fill a matrix instead. Rows are methods. Columns are the questions you care about.</p>

<figure class="wide" id="fig-matrix">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead>
        <tr><th>Method</th><th>Rejects a face when</th><th>Assumes</th><th>Tested on</th></tr>
      </thead>
      <tbody>
        <tr><td class="row-key">Max-Logit</td><td>top class score $&lt; \tau$</td><td>a threshold tuned on the source still works</td><td class="cell-rd">same dataset</td></tr>
        <tr><td class="row-key">Prototypes</td><td>far from every class center</td><td>known classes form tight clusters</td><td class="cell-rd">same dataset</td></tr>
        <tr><td class="row-key">Reconstruction</td><td>reconstruction error is high</td><td>unknowns reconstruct worse</td><td class="cell-rd">same dataset</td></tr>
        <tr><td class="row-key">Ensembles</td><td>members disagree</td><td>disagreement is calibrated</td><td class="cell-rd">same dataset</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 1. A problem matrix (illustrative).</b> Read down the columns, not across the rows. The last column is the gap: no method was tested after a change of dataset.</figcaption>
</figure>

<p>Reading down a column is what a summary can never give you. Here, every method assumes its threshold transfers, and nobody checked. That suggests a question: <i>does open-set rejection survive a change of dataset?</i></p>

<p>Before committing, run the gap through four quick checks:</p>
<ul>
  <li><b>Does it matter?</b> Deployed systems always see new data, so yes.</li>
  <li><b>Is it really open?</b> Search neighboring terms (<i>universal domain adaptation</i>, <i>label-shift correction</i>). Many "gaps" are solved under another name.</li>
  <li><b>Can you measure it?</b> Both datasets are public and share six labels.</li>
  <li><b>Can one experiment test it?</b> Train on one, test on the other. Yes.</li>
</ul>
</section>

<section id="hypothesis">
<h2 data-toc="hypothesis">Write a hypothesis that can fail</h2>
<ol class="stage-bar" aria-label="Project progress">
  <li class="done"><a href="#gap">Gap</a></li>
  <li class="current"><a href="#hypothesis">Hypothesis</a></li>
  <li><a href="#instrument">Instrument</a></li>
  <li><a href="#loop">Loop</a></li>
  <li><a href="#pivot">Pivot</a></li>
  <li><a href="#writing">Write</a></li>
</ol>

<p>A useful question names five things <a href="#ref-3">[3]</a>: the setting, the change, the metric, the baseline, and what you refuse to sacrifice. For us:</p>

<p class="pull">On RAF-DB → AffectNet, can prototype-based rejection raise contempt AUROC over Max-Logit while keeping known-class accuracy within 1 point?</p>

<p>The last part matters. Without it, the easiest way to "reject unknowns" is to reject everything.</p>

<p>A hypothesis adds a reason: a prediction plus an explanation of why it should happen <a href="#ref-1">[1]</a>. The explanation is the part you are actually testing.</p>

<div class="pair-grid">
  <div class="pair-box pair-box--weak">
    <strong class="pair-head">Weak</strong>
    "Prototypes improve cross-dataset AUROC."<br>If AUROC goes up, you still don't know why.
  </div>
  <div class="pair-box pair-box--strong">
    <strong class="pair-head">Strong</strong>
    "Prototypes tighten known clusters, which pushes contempt faces farther away. If AUROC rises but that distance doesn't, we are wrong."
  </div>
</div>

<p>The strong version predicts something you can measure inside the model, not just the final score. Call it the <b>signature</b>. Different explanations leave different signatures, so writing them down before training lets one plot tell them apart.</p>

<figure class="wide" id="fig-signatures">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 860 206" role="img" aria-label="Two competing hypotheses and their different internal signatures">
      <rect class="n-pn" x="14" y="14" width="404" height="178" rx="4"/>
      <text class="fl-b" x="216" y="36" text-anchor="middle">(a) Idea A: tighter clusters</text>
      <rect class="n-wh" x="32" y="50" width="204" height="124" rx="3"/>
      <circle class="n-bl" cx="80" cy="100" r="23"/>
      <text class="fs" x="80" y="104" text-anchor="middle"><tspan class="fm">μ</tspan><tspan font-size="9" dy="2">1</tspan></text>
      <circle class="n-bl" cx="186" cy="88" r="21"/>
      <text class="fs" x="186" y="92" text-anchor="middle"><tspan class="fm">μ</tspan><tspan font-size="9" dy="2">2</tspan></text>
      <circle class="n-rd" cx="152" cy="150" r="10"/>
      <text class="fs" x="152" y="154" text-anchor="middle">U</text>
      <line class="edge-hi" x1="100" y1="114" x2="142" y2="143" marker-end="url(#arr-hi)"/>
      <text class="fs" x="44" y="166" fill="#C46A00">distance <tspan class="fm">d</tspan> ↑</text>
      <text class="fl-b" x="252" y="76">Signature</text>
      <text class="fs" x="252" y="98">cluster spread ↓</text>
      <text class="fs" x="252" y="118">distance <tspan class="fm">d</tspan> to unknowns ↑</text>
      <text class="fs" x="252" y="146" fill="#B04A45">Wrong if AUROC ↑</text>
      <text class="fs" x="252" y="162" fill="#B04A45">but <tspan class="fm">d</tspan> stays flat</text>

      <rect class="n-pn" x="442" y="14" width="404" height="178" rx="4"/>
      <text class="fl-b" x="644" y="36" text-anchor="middle">(b) Idea B: threshold drift</text>
      <rect class="n-wh" x="460" y="50" width="204" height="124" rx="3"/>
      <line class="edge" x1="472" y1="154" x2="652" y2="154"/>
      <path d="M476,154 Q514,82 554,154" fill="#F6D3D1" fill-opacity="0.8" stroke="#B04A45" stroke-width="1.2"/>
      <path d="M530,154 Q586,72 644,154" fill="#E2EEE1" fill-opacity="0.8" stroke="#6FA36A" stroke-width="1.2"/>
      <line class="edge-rd" x1="596" y1="66" x2="596" y2="158" stroke-dasharray="3 2"/>
      <text class="fs" x="602" y="78" fill="#B04A45"><tspan class="fm">τ</tspan><tspan font-size="9" dy="2">source</tspan></text>
      <line class="edge-hi" x1="546" y1="66" x2="546" y2="158"/>
      <text class="fs" x="540" y="78" text-anchor="end" fill="#C46A00"><tspan class="fm">τ</tspan><tspan font-size="9" dy="2">target</tspan></text>
      <text class="fs" x="506" y="169">unknown</text>
      <text class="fs" x="600" y="169">known</text>
      <text class="fl-b" x="680" y="76">Signature</text>
      <text class="fs" x="680" y="98">calibration error ↓</text>
      <text class="fs" x="680" y="118">gain vanishes when</text>
      <text class="fs" x="680" y="136">class mix is matched</text>
      <text class="fs" x="680" y="160" fill="#3B6E36">no feature change</text>
    </svg>
  </div>
  <figcaption><b>Figure 3. Same metric, different fingerprints.</b> If idea A is right, features move. If idea B is right, only the threshold moves. Measure both and the data picks between them.</figcaption>
</figure>

<p>Finally, don't attack the full problem first. Climb to it:</p>
<ol>
  <li><b>Reproduce closed-set accuracy on RAF-DB.</b> Give this two weeks, hard limit. It checks your pipeline.</li>
  <li><b>Open-set within RAF-DB.</b> Checks your metric and the "reject everything" failure.</li>
  <li><b>Open-set across datasets.</b> This is the paper.</li>
</ol>
</section>

<section id="instrument">
<h2 data-toc="instrument">Change one thing</h2>
<ol class="stage-bar" aria-label="Project progress">
  <li class="done"><a href="#gap">Gap</a></li>
  <li class="done"><a href="#hypothesis">Hypothesis</a></li>
  <li class="current"><a href="#instrument">Instrument</a></li>
  <li><a href="#loop">Loop</a></li>
  <li><a href="#pivot">Pivot</a></li>
  <li><a href="#writing">Write</a></li>
</ol>

<p>Your experiment is a measuring instrument. If it is noisy or biased, every result after it is too. Before testing any idea:</p>
<ul>
  <li>Reproduce the published baseline within its reported noise.</li>
  <li>Run 3 seeds and report the spread, not the best.</li>
  <li>Split by face identity, so the same person never appears in train and test.</li>
  <li>Log commit, config, seed, and raw predictions for every run.</li>
</ul>

<p>Then design comparisons where exactly one thing differs. Our prototype module adds an MLP head, which also adds parameters. So we need a control that adds the same MLP without prototypes.</p>

<figure id="fig-one-change">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 200" role="img" aria-label="Three pipelines that differ in only the head">
      <text class="fs" x="190" y="22" text-anchor="middle">same data</text>
      <text class="fs" x="334" y="22" text-anchor="middle">same backbone</text>
      <text class="fl-b" x="478" y="22" text-anchor="middle" fill="#C46A00">only change</text>
      <text class="fs" x="622" y="22" text-anchor="middle">same eval</text>

      <text class="fl-b" x="20" y="61">Baseline B</text>
      <rect class="n-pn" x="130" y="36" width="120" height="40" rx="4"/><text class="fl" x="190" y="61" text-anchor="middle">RAF-DB split</text>
      <line class="edge" x1="250" y1="56" x2="274" y2="56" marker-end="url(#arr)"/>
      <rect class="n-pn" x="274" y="36" width="120" height="40" rx="4"/><text class="fl" x="334" y="61" text-anchor="middle">ResNet-50</text>
      <line class="edge" x1="394" y1="56" x2="418" y2="56" marker-end="url(#arr)"/>
      <rect class="n-wh" x="418" y="36" width="120" height="40" rx="4"/><text class="fl" x="478" y="61" text-anchor="middle">Max-Logit</text>
      <line class="edge" x1="538" y1="56" x2="562" y2="56" marker-end="url(#arr)"/>
      <rect class="n-pn" x="562" y="36" width="120" height="40" rx="4"/><text class="fl" x="622" y="61" text-anchor="middle">3 seeds</text>

      <text class="fl-b" x="20" y="117">Control B+</text>
      <rect class="n-pn" x="130" y="92" width="120" height="40" rx="4"/><text class="fl" x="190" y="117" text-anchor="middle">RAF-DB split</text>
      <line class="edge" x1="250" y1="112" x2="274" y2="112" marker-end="url(#arr)"/>
      <rect class="n-pn" x="274" y="92" width="120" height="40" rx="4"/><text class="fl" x="334" y="117" text-anchor="middle">ResNet-50</text>
      <line class="edge" x1="394" y1="112" x2="418" y2="112" marker-end="url(#arr)"/>
      <rect class="n-bl" x="418" y="92" width="120" height="40" rx="4"/><text class="fl" x="478" y="117" text-anchor="middle">MLP + Max-Logit</text>
      <line class="edge" x1="538" y1="112" x2="562" y2="112" marker-end="url(#arr)"/>
      <rect class="n-pn" x="562" y="92" width="120" height="40" rx="4"/><text class="fl" x="622" y="117" text-anchor="middle">3 seeds</text>

      <text class="fl-b" x="20" y="173">Ours</text>
      <rect class="n-pn" x="130" y="148" width="120" height="40" rx="4"/><text class="fl" x="190" y="173" text-anchor="middle">RAF-DB split</text>
      <line class="edge" x1="250" y1="168" x2="274" y2="168" marker-end="url(#arr)"/>
      <rect class="n-pn" x="274" y="148" width="120" height="40" rx="4"/><text class="fl" x="334" y="173" text-anchor="middle">ResNet-50</text>
      <line class="edge" x1="394" y1="168" x2="418" y2="168" marker-end="url(#arr)"/>
      <rect class="n-hi" x="418" y="148" width="120" height="40" rx="4"/><text class="fl" x="478" y="173" text-anchor="middle">MLP + prototypes</text>
      <line class="edge" x1="538" y1="168" x2="562" y2="168" marker-end="url(#arr)"/>
      <rect class="n-pn" x="562" y="148" width="120" height="40" rx="4"/><text class="fl" x="622" y="173" text-anchor="middle">3 seeds</text>
    </svg>
  </div>
  <figcaption><b>Figure 4. B+ separates the idea from the extra capacity.</b> B vs. B+ measures what the MLP buys. B+ vs. Ours measures what prototypes buy. Without B+ the two are mixed together.</figcaption>
</figure>

<p>Before the first long run, do the cheap sanity checks from Karpathy's recipe <a href="#ref-4">[4]</a>: look at a batch of real inputs, check the loss at initialization, and make sure the model can overfit a single batch. Each takes minutes and catches bugs that would otherwise cost days.</p>
</section>

<section id="loop">
<h2 data-toc="loop">When a win is not a win</h2>
<ol class="stage-bar" aria-label="Project progress">
  <li class="done"><a href="#gap">Gap</a></li>
  <li class="done"><a href="#hypothesis">Hypothesis</a></li>
  <li class="done"><a href="#instrument">Instrument</a></li>
  <li class="current"><a href="#loop">Loop</a></li>
  <li><a href="#pivot">Pivot</a></li>
  <li><a href="#writing">Write</a></li>
</ol>

<p>Before run E-017 we wrote down two predictions: AUROC up by at least 0.04, and the distance from contempt faces to the nearest prototype up by at least $0.25\sigma$.</p>

<p>AUROC went up by 0.021. Smaller than hoped, but positive, and it held across seeds. Tempting to call it a result.</p>

<p>Then we checked the signature. The distance barely moved: $+0.01\sigma$. And the control B+, with the same MLP but no prototypes, gained 0.019 on its own.</p>

<figure id="fig-false-win">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 230" role="img" aria-label="AUROC gain alongside a flat prototype margin">
      <rect class="n-pn" x="12" y="12" width="340" height="210" rx="4"/>
      <text class="fl-b" x="182" y="34" text-anchor="middle">(a) AUROC: both runs gain</text>
      <line class="edge" x1="56" y1="190" x2="330" y2="190"/>
      <line class="edge" x1="56" y1="190" x2="56" y2="56"/>
      <text class="fs" x="50" y="194" text-anchor="end">0.62</text>
      <text class="fs" x="50" y="134" text-anchor="end">0.65</text>
      <text class="fs" x="50" y="74" text-anchor="end">0.68</text>
      <rect class="n-pn" x="80" y="148" width="60" height="42"/>
      <text class="fs" x="110" y="142" text-anchor="middle">0.641</text>
      <rect class="n-hi" x="170" y="106" width="60" height="84"/>
      <text class="fl-b" x="200" y="100" text-anchor="middle">0.662</text>
      <rect class="n-bl" x="260" y="110" width="60" height="80"/>
      <text class="fl-b" x="290" y="104" text-anchor="middle">0.660</text>
      <text class="fs" x="110" y="208" text-anchor="middle">Baseline</text>
      <text class="fs" x="200" y="208" text-anchor="middle">E-017 (ours)</text>
      <text class="fs" x="290" y="208" text-anchor="middle">B+</text>

      <rect class="n-pn" x="368" y="12" width="340" height="210" rx="4"/>
      <text class="fl-b" x="538" y="34" text-anchor="middle">(b) Signature: distance to unknowns</text>
      <line class="edge" x1="430" y1="190" x2="690" y2="190"/>
      <line class="edge" x1="430" y1="190" x2="430" y2="56"/>
      <text class="fs" x="424" y="194" text-anchor="end">0</text>
      <text class="fs" x="424" y="154" text-anchor="end">0.1σ</text>
      <text class="fs" x="424" y="114" text-anchor="end">0.2σ</text>
      <text class="fs" x="424" y="74" text-anchor="end">0.3σ</text>
      <rect class="n-op" x="470" y="90" width="70" height="100"/>
      <text class="fs" x="505" y="82" text-anchor="middle">≥ 0.25σ</text>
      <rect class="n-rd" x="600" y="186" width="70" height="4"/>
      <text class="fl-b" x="635" y="176" text-anchor="middle" fill="#B04A45">+0.01σ</text>
      <text class="fs" x="505" y="208" text-anchor="middle">predicted</text>
      <text class="fs" x="635" y="208" text-anchor="middle">observed</text>
    </svg>
  </div>
  <figcaption><b>Figure 5. The metric said yes, the signature said no (illustrative).</b> The control B+ explains almost the whole gain, and the predicted change in feature geometry never happened. The prototype idea is falsified.</figcaption>
</figure>

<p>Without the written prediction and the control, this would have become a paper about prototypes. The real cause was a bigger head.</p>

<p>Every run lands in one of four cells. Each cell tells you what to do next:</p>

<figure id="fig-two-by-two">
  <div class="table-wrap">
    <table class="cvpr-table compact">
      <thead><tr><th></th><th>Signature moved</th><th>Signature flat</th></tr></thead>
      <tbody>
        <tr><td class="row-key">Metric up</td><td class="cell-gr">Probably real. Replicate, then try to break it.</td><td class="cell-hi">Something else caused it. Run a matched control. <i>(E-017)</i></td></tr>
        <tr><td class="row-key">Metric flat</td><td>Idea works, something downstream blocks it. Check the threshold.</td><td class="cell-rd">Check the module was active. If so, drop it.</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 2. Read the metric and the signature together.</b> A broken implementation is not a negative result, so rule that out before dropping an idea.</figcaption>
</figure>

<p>Decide on a fixed schedule, for example every two weeks, so hope doesn't keep a dead idea alive. The choices are <b>continue</b> (with a deadline), <b>advance</b> to the next case, <b>pivot</b> to a new mechanism on the same problem, or <b>stop</b> and write a short post-mortem. Schulman's guide to ML research <a href="#ref-5">[5]</a> has good advice on when each is right.</p>
</section>

<section id="pivot">
<h2 data-toc="pivot">Let the failure point to the next idea</h2>
<ol class="stage-bar" aria-label="Project progress">
  <li class="done"><a href="#gap">Gap</a></li>
  <li class="done"><a href="#hypothesis">Hypothesis</a></li>
  <li class="done"><a href="#instrument">Instrument</a></li>
  <li class="done"><a href="#loop">Loop</a></li>
  <li class="current"><a href="#pivot">Pivot</a></li>
  <li><a href="#writing">Write</a></li>
</ol>

<p>A falsified idea is still data. We looked at which faces were wrongly accepted. 74% were predicted as <i>happy</i> or <i>neutral</i>, and those two classes make up a much larger share of AffectNet than of RAF-DB (illustrative figures).</p>

<p>That points at idea B from Figure 3. The class mix changed between datasets, so the score distribution shifted, and the threshold tuned on RAF-DB now sits in the wrong place. Features were never the problem.</p>

<p>The fix follows from the cause: estimate the target class mix from unlabeled AffectNet images <a href="#ref-6">[6]</a> and recalibrate the scores. The hypothesis also comes with a built-in control. If label shift is the cause, the gain should disappear when we resample AffectNet to match RAF-DB's class mix.</p>

<figure class="wide" id="fig-result">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 880 232" role="img" aria-label="Accuracy versus AUROC scatter and balanced-prior control bars">
      <rect class="n-pn" x="14" y="14" width="432" height="204" rx="4"/>
      <text class="fl-b" x="230" y="34" text-anchor="middle">(a) Accuracy vs. rejection</text>
      <rect class="n-wh" x="84" y="46" width="346" height="136" rx="2"/>
      <line class="edge" x1="84" y1="182" x2="430" y2="182"/>
      <line class="edge" x1="84" y1="182" x2="84" y2="46"/>
      <text class="fs" x="132" y="198" text-anchor="middle">50</text>
      <text class="fs" x="256" y="198" text-anchor="middle">53</text>
      <text class="fs" x="380" y="198" text-anchor="middle">56</text>
      <text class="fs" x="256" y="213" text-anchor="middle">Known-class accuracy (%)</text>
      <text class="fs" x="76" y="166" text-anchor="end">0.62</text>
      <text class="fs" x="76" y="116" text-anchor="end">0.68</text>
      <text class="fs" x="76" y="66" text-anchor="end">0.74</text>
      <g transform="translate(32,114) rotate(-90)"><text class="fs" x="0" y="0" text-anchor="middle">Contempt AUROC</text></g>
      <circle cx="148" cy="156" r="5" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.2"/>
      <text class="fs" x="158" y="160">Reconstruction</text>
      <circle cx="272" cy="148" r="5" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.2"/>
      <text class="fs" x="282" y="152">Max-Logit</text>
      <circle cx="256" cy="128" r="5" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.2"/>
      <text class="fs" x="246" y="132" text-anchor="end">B+</text>
      <circle cx="306" cy="120" r="5" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.2"/>
      <text class="fs" x="316" y="124">Ensemble</text>
      <line class="edge-hi" x1="274" y1="76" x2="306" y2="76"/>
      <line class="edge-hi" x1="290" y1="64" x2="290" y2="88"/>
      <rect class="n-hi" x="284" y="70" width="12" height="12" transform="rotate(45 290 76)"/>
      <text class="fl-b" x="304" y="74" fill="#C46A00">Recalibrated</text>

      <rect class="n-pn" x="464" y="14" width="402" height="204" rx="4"/>
      <text class="fl-b" x="665" y="34" text-anchor="middle">(b) Control: match the class mix</text>
      <rect class="n-wh" x="514" y="46" width="332" height="136" rx="2"/>
      <line class="edge" x1="514" y1="182" x2="846" y2="182"/>
      <line class="edge" x1="514" y1="182" x2="514" y2="46"/>
      <text class="fs" x="506" y="166" text-anchor="end">0.64</text>
      <text class="fs" x="506" y="116" text-anchor="end">0.70</text>
      <text class="fs" x="506" y="66" text-anchor="end">0.76</text>
      <rect class="n-bl" x="556" y="142" width="40" height="40" rx="2"/>
      <rect class="n-hi" x="602" y="84" width="40" height="98" rx="2"/>
      <text class="fl-b" x="622" y="76" text-anchor="middle" fill="#C46A00">+0.068</text>
      <text class="fs" x="599" y="198" text-anchor="middle">Real class mix</text>
      <rect class="n-bl" x="716" y="102" width="40" height="80" rx="2"/>
      <rect class="n-hi" x="762" y="99" width="40" height="83" rx="2"/>
      <text class="fs" x="782" y="91" text-anchor="middle">+0.003</text>
      <text class="fs" x="759" y="198" text-anchor="middle">Matched class mix</text>
      <rect class="n-bl" x="600" y="205" width="12" height="9" rx="1"/>
      <text class="fs" x="616" y="213">B+</text>
      <rect class="n-hi" x="660" y="205" width="12" height="9" rx="1"/>
      <text class="fs" x="676" y="213">Recalibrated (3 seeds)</text>
    </svg>
  </div>
  <figcaption><b>Figure 6. The gain appears only when the class mix differs (illustrative).</b> (a) Recalibration raises contempt AUROC from 0.660 to 0.728 at under 0.5 points of accuracy. (b) With the class mix matched, the gain drops to +0.003. Panel (b) is what makes the claim believable.</figcaption>
</figure>

<p>Panel (a) shows <i>what</i> improved. Panel (b) shows <i>why</i>. Reviewers can argue with the first. The second is much harder to argue with.</p>
</section>

<section id="writing">
<h2 data-toc="writing">Write from the results outward</h2>
<ol class="stage-bar" aria-label="Project progress">
  <li class="done"><a href="#gap">Gap</a></li>
  <li class="done"><a href="#hypothesis">Hypothesis</a></li>
  <li class="done"><a href="#instrument">Instrument</a></li>
  <li class="done"><a href="#loop">Loop</a></li>
  <li class="done"><a href="#pivot">Pivot</a></li>
  <li class="current"><a href="#writing">Write</a></li>
</ol>

<p>Readers go from title to discussion. Write in the opposite direction, starting from what you are most sure of. Start with the figure you would show if you had one minute to explain the paper <a href="#ref-7">[7]</a>. For us that is Figure 6.</p>

<figure id="fig-draft-order">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 140" role="img" aria-label="Reading order versus writing order">
      <text class="fs" x="14" y="40">Reader:</text>
      <rect class="n-pn" x="92" y="20" width="94" height="32" rx="4"/><text class="fl" x="139" y="41" text-anchor="middle">Abstract</text>
      <line class="edge" x1="186" y1="36" x2="202" y2="36" marker-end="url(#arr)"/>
      <rect class="n-pn" x="202" y="20" width="94" height="32" rx="4"/><text class="fl" x="249" y="41" text-anchor="middle">Intro</text>
      <line class="edge" x1="296" y1="36" x2="312" y2="36" marker-end="url(#arr)"/>
      <rect class="n-pn" x="312" y="20" width="94" height="32" rx="4"/><text class="fl" x="359" y="41" text-anchor="middle">Method</text>
      <line class="edge" x1="406" y1="36" x2="422" y2="36" marker-end="url(#arr)"/>
      <rect class="n-pn" x="422" y="20" width="94" height="32" rx="4"/><text class="fl" x="469" y="41" text-anchor="middle">Results</text>
      <line class="edge" x1="516" y1="36" x2="532" y2="36" marker-end="url(#arr)"/>
      <rect class="n-pn" x="532" y="20" width="94" height="32" rx="4"/><text class="fl" x="579" y="41" text-anchor="middle">Discussion</text>

      <text class="fl-b" x="14" y="106" fill="#C46A00">You:</text>
      <rect class="n-hi" x="92" y="86" width="104" height="32" rx="4"/><text class="fl-b" x="144" y="107" text-anchor="middle">1. Key figure</text>
      <line class="edge" x1="196" y1="102" x2="212" y2="102" marker-end="url(#arr)"/>
      <rect class="n-gr" x="212" y="86" width="94" height="32" rx="4"/><text class="fl" x="259" y="107" text-anchor="middle">2. Tables</text>
      <line class="edge" x1="306" y1="102" x2="322" y2="102" marker-end="url(#arr)"/>
      <rect class="n-bl" x="322" y="86" width="94" height="32" rx="4"/><text class="fl" x="369" y="107" text-anchor="middle">3. Method</text>
      <line class="edge" x1="416" y1="102" x2="432" y2="102" marker-end="url(#arr)"/>
      <rect class="n-bl" x="432" y="86" width="94" height="32" rx="4"/><text class="fl" x="479" y="107" text-anchor="middle">4. Intro</text>
      <line class="edge" x1="526" y1="102" x2="542" y2="102" marker-end="url(#arr)"/>
      <rect class="n-pn" x="542" y="86" width="104" height="32" rx="4"/><text class="fl" x="594" y="107" text-anchor="middle">5. Abstract</text>
    </svg>
  </div>
  <figcaption><b>Figure 7. Write in the order you become certain.</b> The introduction can only promise what the tables deliver, so write it after them.</figcaption>
</figure>

<p>Match each claim to its evidence. Tested on one dataset pair, you can say the method "improves contempt rejection from RAF-DB to AffectNet", but not that it "solves open-set FER". Zobel <a href="#ref-8">[8]</a> is a good reference for this kind of precise wording.</p>

<p>One last test before submitting: give a colleague only the abstract and the key figure. Ask them what was broken before and how you know your fix is the reason it works. If they can't answer, revise those two things first.</p>
</section>

<section id="brief">
<h2 data-toc="brief">A one-page project brief</h2>

<p>Fill this in before any multi-day run. Any line you can't fill tells you which section to go back to.</p>

<pre class="worksheet" id="brief-template">PROJECT BRIEF
Gap          What is known, what is not, and why it matters:
Question     In [setting], does [change] improve [metric] over [baseline]
             while keeping [constraint]?
Hypothesis   Prediction + reason + internal signature:
Wrong if     The result that would falsify it:
Control      The matched baseline that rules out capacity or tuning:
Next run     One change, expected result, compute budget:
Review date  When you decide to continue, advance, pivot, or stop:</pre>
<button class="copy-btn-clean" type="button" data-copy="brief-template" hidden>Copy brief</button>
<span class="copy-status" role="status"></span>

<details class="worked">
  <summary>The brief after the pivot (illustrative)</summary>
  <div class="worked-body">
    <p><b>Gap:</b> Open-set thresholds are tuned in-domain. Under a class-mix change, the source threshold is in the wrong place.<br>
    <b>Question:</b> On RAF-DB → AffectNet, does target-prior recalibration raise contempt AUROC over B+ while keeping accuracy within 1 point?<br>
    <b>Hypothesis:</b> Label shift moves the score distribution. Signature: calibration error drops.<br>
    <b>Wrong if:</b> The gain survives when the class mix is matched.<br>
    <b>Control:</b> B+ (same MLP head, no recalibration), 3 seeds.</p>
  </div>
</details>

<p>If you are moving into robotics, the same process applies. The companion post, <a href="robotics-research-roadmap-2026.html">Robotics and Embodied AI Research Roadmap</a>, covers the background you need first.</p>
</section>

<section id="references">
<h2 data-toc="references">References</h2>
<ol class="refs-list">
  <li id="ref-1">J. Hiebert, J. Cai, S. Hwang, A. K. Morris, and C. Hohensee. <i>Doing Research: A New Researcher’s Guide.</i> Springer, 2023. <a href="https://doi.org/10.1007/978-3-031-19078-0">doi:10.1007/978-3-031-19078-0</a></li>
  <li id="ref-2">S. Keshav. “How to Read a Paper.” <i>ACM SIGCOMM CCR</i> 37(3):83–84, 2007. <a href="https://doi.org/10.1145/1273445.1273458">doi:10.1145/1273445.1273458</a></li>
  <li id="ref-3">W. C. Booth, G. G. Colomb, J. M. Williams, J. Bizup, and W. T. FitzGerald. <i>The Craft of Research</i>, 4th ed. University of Chicago Press, 2016.</li>
  <li id="ref-4">A. Karpathy. “A Recipe for Training Neural Networks.” 2019. <a href="https://karpathy.github.io/2019/04/25/recipe/">karpathy.github.io</a></li>
  <li id="ref-5">J. Schulman. “An Opinionated Guide to ML Research.” 2020. <a href="http://joschu.net/blog/opinionated-guide-ml-research.html">joschu.net</a></li>
  <li id="ref-6">Z. Lipton, Y.-X. Wang, and A. Smola. “Detecting and Correcting for Label Shift with Black Box Predictors.” <i>ICML</i>, 2018.</li>
  <li id="ref-7">S. Peyton Jones. “How to Write a Great Research Paper.” Microsoft Research. <a href="https://www.microsoft.com/en-us/research/academic-program/write-great-research-paper/">microsoft.com/research</a></li>
  <li id="ref-8">J. Zobel. <i>Writing for Computer Science</i>, 3rd ed. Springer, 2014. <a href="https://doi.org/10.1007/978-1-4471-6639-9">doi:10.1007/978-1-4471-6639-9</a></li>
</ol>
</section>
</div>
