---
title: "From a Research Idea to Your First AI Paper"
date: "2026-12-03"
category: "Research Notes"
summary: "An illustrated workflow for new AI researchers, from finding a defensible literature gap to running trustworthy experiments and writing a paper whose evidence supports its claim."
featured: "true"
deck: "Your model beat the baseline. What did you actually learn?"
seoDescription: "A beginner’s guide to AI research methodology. Find a gap in the literature, design fair experiments, analyze results, and write an evidence-backed paper."
tags: ["Research Methodology", "Machine Learning", "Experiment Design", "Academic Writing"]
---

You walk into your first research meeting with twelve papers, an idea for a model, and a training run that beat the baseline. Your mentor asks, “What did we learn?” You can point to the number. Explaining what it settles is harder.

Maybe the proposed change helped. Maybe your baseline used an older preprocessing pipeline. Maybe the gain is real but concentrated in a setting that readers won’t care about. Those possibilities can produce the same score, and each one sends the project in a different direction. Research starts to make sense when you can tell which possibility your next action will help you distinguish.

This article is for someone who can read a machine-learning paper and has enough coding experience to run or inspect a baseline, but hasn’t yet seen how the pieces become a paper. We’ll follow the decisions in roughly the order you’ll face them. Each stage ends with something concrete you can write down, share with a mentor, or carry into the next stage.

<figure class="research-figure" id="fig-roadmap" aria-labelledby="fig-roadmap-title">
<div class="rf-title" id="fig-roadmap-title"><span>Figure 1</span> The research workflow and its outputs</div>
<div class="rf-panels"><div class="rf-panel"><div class="rf-panel-title"><b>(a)</b> Scope the problem</div><div class="rf-route"><div class="rf-node rf-input"><span class="rf-symbol rf-symbol--documents" aria-hidden="true" data-symbol="Literature"></span><strong>Prior work</strong><small>Papers and benchmarks</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-method"><strong>Compare evidence</strong><small>Look for an unresolved tension</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--target" aria-hidden="true" data-symbol="Question"></span><strong>Research question</strong><small>Setting, comparison, outcome</small></div></div>
</div>
<div class="rf-panel"><div class="rf-panel-title"><b>(b)</b> Establish evidence</div><div class="rf-route"><div class="rf-node rf-input"><span class="rf-symbol rf-symbol--target" aria-hidden="true" data-symbol="Question"></span><strong>Research question</strong><small>Define the primary test</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-method"><strong>Explore and validate</strong><small>Matched runs, diagnostics, controls</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--chart" aria-hidden="true" data-symbol="Evaluation"></span><strong>Defensible finding</strong><small>Effect and boundary</small></div></div>
</div>
<div class="rf-panel"><div class="rf-panel-title"><b>(c)</b> Build the paper</div><div class="rf-route"><div class="rf-node rf-input"><span class="rf-symbol rf-symbol--chart" aria-hidden="true" data-symbol="Evaluation"></span><strong>Finding</strong><small>Collect the decisive comparisons</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-method"><strong>Map claims to evidence</strong><small>Check what each result supports</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--note" aria-hidden="true" data-symbol="Record"></span><strong>Contribution</strong><small>A claim others can evaluate</small></div></div>
</div>
</div>
<div class="rf-feedback"><strong>Evidence gap</strong> Return from the draft to the comparison needed to support the claim.</div>
<div class="rf-legend" aria-label="Diagram legend"><span class="rf-input">Input</span><span class="rf-method">Research operation</span><span class="rf-output">Output</span><span class="rf-review">Feedback</span></div>
<figcaption>Follow the outputs from left to right. A stage is ready to move forward when its output is clear enough to support the next decision.</figcaption>
</figure>

## Find the question hiding in the reading

### Map the field before choosing where to work

“I want to work on computer vision” is a direction. Even “I want to improve robustness” leaves you with a dozen possible problems. Robust to what change? In whose setting? What gets worse, and how would you measure it? Write two or three possible answers before you decide which branch of the field to read deeply. Your first map can be rough. Its job is to expose the choices hidden inside the topic.

Start with a survey or introductory material to learn the vocabulary. Then trace the benchmark and baseline that show up repeatedly, because together they tell you what the research community has agreed to compare. Read a few close papers and at least one that approaches the same problem differently. That contrast is useful when you’re trying to see which assumptions the dominant setup makes.

Give each read a job. Use the abstract and introduction to decide whether the paper addresses your question. Look at the experiments early enough to see what the authors actually tested. Read the method, appendix, or code closely when an implementation detail would affect your own comparison. A paper can be a useful source for one detail even when the rest is outside your scope.

### Build a comparison table you can argue from

A page of one-paper summaries records what you’ve read. To see a gap, you need to put comparable observations beside each other. Make one row per relevant paper. Fill it with details tied to your problem. If an assumption is unstated, write “unclear” and look for it in the appendix or code before treating your inference as fact.

<figure class="research-figure" id="fig-literature" aria-labelledby="literature-table-title">
  <p class="rf-title" id="literature-table-title"><span>Figure 2</span> What to extract from a paper</p>
  <div class="rf-table-frame" tabindex="0" role="region" aria-label="Literature comparison worksheet">
  <table class="ledger">
    <thead><tr><th scope="col">Column</th><th scope="col">Question your note should answer</th></tr></thead>
    <tbody>
      <tr><th scope="row">Problem and setting</th><td>What do the authors predict or measure? Who or what is represented in their data?</td></tr>
      <tr><th scope="row">Assumptions</th><td>What labels, inputs, compute, or deployment conditions are available? Which of those would be absent in your intended setting?</td></tr>
      <tr><th scope="row">Comparison</th><td>Which baseline, split, and metric support the result? What changed between methods?</td></tr>
      <tr><th scope="row">Established result</th><td>What does the strongest table or figure actually show? Record the condition along with the result.</td></tr>
      <tr><th scope="row">Open uncertainty</th><td>What would you still need to test before applying that conclusion to your question?</td></tr>
    </tbody>
  </table>
  </div>
  <figcaption>Read the last column across papers. A repeated uncertainty is worth investigating when resolving it could change an explanation, a design decision, or how a result is used.</figcaption>
</figure>

There are several ways a real gap can appear. A **boundary gap** appears when the evidence comes from a narrow setting and you have a reason to expect different behavior elsewhere. An **explanation gap** appears when the reported improvement is real but several mechanisms could account for it. An **evaluation gap** appears when the usual metric or benchmark leaves out a behavior readers need to understand. Pick the one that matters to your project. Each calls for a different first test.

Before committing, actively look for a paper that makes your proposed gap disappear. Try alternative terminology and neighboring areas. Follow the closest paper’s references backward and look at later work that cites it. If you find an existing answer, compare its scope with yours. An existing result may settle the question, give you a baseline, or leave a narrower uncertainty that is still worth testing.

### Turn the gap into a question and a first case

Write a short note that goes from **what is established** to **what remains uncertain** to **why that uncertainty matters**. Then write the question. For a method study, it might have the form “Under [condition], how does [change] affect [outcome] relative to [baseline]?” For an analysis study, you might ask which condition causes a known result to break. Between the two, the analysis may make a better first paper if it answers a clearer question.

Now add a hypothesis. The question names the unknown. The hypothesis gives a proposed answer and a pattern you expect to observe if it’s right. A sentence like “the method should work better” leaves you little to diagnose. Specify where you expect the gain, what should stay roughly the same, and what result would weaken your explanation.

Choose a first case small enough to debug and related enough to teach you something about the real question. If your eventual study spans multiple datasets, one well-understood setting may be enough to verify the evaluation and see whether there’s a signal. Check fatal prerequisites in parallel. If you can’t obtain the required labels or can’t measure the key outcome, it’s better to discover that before building the model.

<aside class="research-note" aria-label="Literature deliverable"><p><strong>Leave the literature stage with a one-page brief.</strong> Include the closest evidence, the gap, why it matters, your question and hypothesis, a first comparison, and the result that would make you reconsider.</p></aside>

## Build a test you’ll know how to interpret

### Build the measurement system before judging the idea

Think of your pipeline as a measuring instrument. It takes examples through a split, preprocessing, training or inference, and an evaluator. Any step can move the final number. If you change the model and the preprocessing at once, you’ve made a comparison between two whole systems. You’ve learned less about which change helped.

Begin with a baseline whose behavior you can explain. A baseline is the reference your claim depends on. It might be an existing published method, a standard implementation, or a deliberately simple rule that tells you whether a more elaborate system adds value. Sometimes you need both a simple baseline to catch mistakes and a stronger one to make the comparison meaningful. If you reproduce a published result under a different setup, record the difference and report the baseline under the protocol you actually use.

<figure class="research-figure" id="fig-instrument" aria-labelledby="fig-instrument-title">
<div class="rf-title" id="fig-instrument-title"><span>Figure 3</span> Audit the measurement pipeline</div>
<div class="rf-panels"><div class="rf-panel"><div class="rf-panel-title"><b>(a)</b> Data and splits</div><div class="rf-route"><div class="rf-node rf-input"><span class="rf-symbol rf-symbol--grid" aria-hidden="true" data-symbol="Data"></span><strong>Dataset</strong><small>Check labels and groups</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-method"><strong>Split and transform</strong><small>Fit transforms on training data</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><strong>Versioned inputs</strong><small>Save split and preprocessing</small></div></div>
</div>
<div class="rf-panel"><div class="rf-panel-title"><b>(b)</b> Train and evaluate</div><div class="rf-route"><div class="rf-node rf-input"><strong>Versioned inputs</strong><small>Use the same split</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-method"><strong>Baseline and variant</strong><small>Audit training and tuning conditions</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--chart" aria-hidden="true" data-symbol="Evaluation"></span><strong>Predictions and metric</strong><small>Check the evaluator by hand</small></div></div>
</div>
</div>
<div class="rf-feedback"><strong>Trace an unexpected score backward</strong> Check the metric, predictions, run configuration, and data in that order.</div>
<div class="rf-legend" aria-label="Diagram legend"><span class="rf-input">Input</span><span class="rf-method">Transformation</span><span class="rf-output">Audit artifact</span><span class="rf-review">Diagnostic path</span></div>
<figcaption>Before explaining an unexpected number, trace it backward through this pipeline. A difference at any upstream stage can change what the comparison means.</figcaption>
</figure>

Run a few cheap checks first. Inspect samples after preprocessing. Look for near-duplicates or shared groups across the split when those could inflate performance. Compute the metric by hand on a few predictions. For a trainable model, fitting a tiny subset can be a useful wiring check when the setup should allow it. Use the check to locate a failure, then verify the fix before restarting the full run.

Keep the artifact that lets you revisit a result. Start with the configuration, the version of the data and code, the output or checkpoint, and the command that produced it. Keep model predictions if you’ll need to locate failures later. A spreadsheet of scores can tell you that two runs differ. The rest of the record is what lets you find out why.

### Decide what the experiment should distinguish

Before you launch, write the decision the result will inform. Suppose you suspect a gain comes from a new component. Extra parameters, a bigger tuning budget, or a change to the data could explain the same gain. Decide which alternative is most credible and what comparison would make it less plausible. The budget you spend on that comparison usually buys more understanding than running a wider sweep of loosely related settings.

Choose a measurement that matches the question. An overall average can miss a change concentrated in a subgroup. A per-example diagnostic can show where an effect occurs, while repetitions can show how stable it is. Also write down what size of change would matter for the claim. A difference can be consistently measurable and still be too small to justify the added cost.

<figure class="research-figure" id="fig-matched" aria-labelledby="fig-matched-title">
<div class="rf-title" id="fig-matched-title"><span>Figure 4</span> A matched baseline–variant comparison</div>
<div class="rf-branch"><div class="rf-node rf-input"><span class="rf-symbol rf-symbol--grid" aria-hidden="true" data-symbol="Data"></span><strong>Shared inputs and protocol</strong><small>Same split, preprocessing, primary metric, and comparable tuning budget</small></div><span class="rf-fork" aria-hidden="true"></span><div class="rf-tracks"><div class="rf-node rf-input"><strong>Reference path</strong><small>Run the baseline under the shared protocol</small></div><div class="rf-node rf-method"><strong>Intervention path</strong><small>Apply the intended change under the shared protocol</small></div></div><span class="rf-fork rf-join" aria-hidden="true"></span><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--chart" aria-hidden="true" data-symbol="Evaluation"></span><strong>Shared evaluation</strong><small>Compare both sets of predictions on common cases</small></div></div>
<div class="rf-legend" aria-label="Diagram legend"><span class="rf-input">Held fixed</span><span class="rf-method">Varied factor</span><span class="rf-output">Comparison</span></div>
<figcaption>Read the two runs as parallel paths. If several things differ between the paths, the comparison can support a system-level result. To attribute an effect to one component, add the control that separates it from the other changes.</figcaption>
</figure>

<figure class="research-figure" id="fig-protocol" aria-labelledby="protocol-title">
  <p class="rf-title" id="protocol-title"><span>Figure 5</span> The experiment record, before and after the run</p>
  <div class="rf-table-frame" tabindex="0" role="region" aria-label="Two-part experiment record">
  <table class="ledger">
    <thead><tr><th scope="col">When</th><th scope="col">What to write down</th></tr></thead>
    <tbody>
      <tr><th scope="row">Before</th><td>Question and decision. Baseline, intended change, and what stays fixed. Primary metric, predicted pattern, and strongest alternative explanation.</td></tr>
      <tr><th scope="row">After</th><td>Run IDs, measured effect and variation, failure cases, anomalies, remaining explanations, and your next action.</td></tr>
    </tbody>
  </table>
  </div>
  <figcaption>Read the two rows together. Recording a prediction before seeing the score makes it easier to tell whether you confirmed an expectation or discovered a new question.</figcaption>
</figure>

### Follow the result into the next decision

When the run finishes, first ask whether the comparison was valid. An error in the evaluator or a mislabeled split is grounds to repair the instrument. A valid study that fails to show the expected improvement is different. It can rule out a proposed answer in the setting you tested, or reveal that the experiment lacked the precision to detect the effect you cared about.

Then look for structure in the result. Inspect representative cases, including ones that got worse. Plot behavior by a variable relevant to your question, such as difficulty, input length, or a stress condition you care about. Compare paired examples where possible. Ask whether the observed pattern matches the one you predicted. An average gain with the wrong diagnostic pattern can still be a useful result. It should make you rethink your explanation.

<figure class="research-figure" id="fig-loop" aria-labelledby="fig-loop-title">
<div class="rf-title" id="fig-loop-title"><span>Figure 6</span> How one result determines the next experiment</div>
<div class="rf-loop-start"><div class="rf-node rf-input"><strong>Predict</strong><small>Expected pattern and strongest rival explanation</small></div><div class="rf-node rf-method"><strong>Run a matched test</strong><small>Save the configuration, predictions, and score</small></div><div class="rf-node rf-output"><strong>Observe</strong><small>Estimate the effect and inspect representative cases</small></div></div>
<div class="rf-loop-question"><strong>Is the setup valid, and does the result match the prediction?</strong><span class="rf-branch-arrow" aria-hidden="true"></span></div>
<div class="rf-loop-branches">
<section class="rf-loop-branch" aria-label="Setup failed"><div class="rf-panel-title">Setup failed</div><div class="rf-node rf-review"><strong>Repair the measurement</strong><small>Find the fault in the data, baseline, or evaluator</small></div><span class="rf-branch-arrow" aria-hidden="true"></span><div class="rf-node rf-output"><strong>Repeat the original comparison</strong><small>Keep the research question fixed</small></div><div class="rf-feedback"><strong>Return to the matched test</strong> Use the corrected setup.</div></section>
<section class="rf-loop-branch" aria-label="Valid but surprising"><div class="rf-panel-title">Valid but surprising</div><div class="rf-node rf-method"><strong>Read for the anomaly</strong><small>Look for a mechanism or evaluation condition that could explain the pattern</small></div><span class="rf-branch-arrow" aria-hidden="true"></span><div class="rf-node rf-output"><strong>Design a new test</strong><small>Choose a comparison that separates the explanations</small></div><div class="rf-feedback"><strong>Return to prediction</strong> Record the new expected pattern.</div></section>
<section class="rf-loop-branch" aria-label="Matches prediction"><div class="rf-panel-title">Matches prediction</div><div class="rf-node rf-method"><strong>Challenge the explanation</strong><small>Use a targeted control to test the strongest remaining alternative</small></div><span class="rf-branch-arrow" aria-hidden="true"></span><div class="rf-node rf-output"><strong>Validate or narrow the claim</strong><small>Fix the protocol for validation or state the supported scope</small></div><div class="rf-feedback"><strong>Advance to validation</strong> Confirm the finding with held-out evidence.</div></section>
</div>
<figcaption>Start at the observed result and follow the branch that matches your evidence. The dashed annotations name where the project goes next. Fixing a broken setup sends you back to the same test, while a valid surprise can change the prediction itself.</figcaption>
</figure>

### Read again when the result gives you a better question

Early reading helps you understand a field. Reading mid-experiment helps you explain an observation. If a gain vanishes when you change the split, look for papers that use a different splitting rule or document leakage in similar data. If it survives the split but disappears after matching tuning budgets, read how the closest papers allocate their budgets. Bring back a check, an implementation detail, or a competing explanation you can test.

If you’re stuck, write the unanswered question at the top of your notes before looking for more papers. “Read more about evaluation” could take a week. “Can the metric favor one system when the class mix changes?” gives you something to search for and may suggest a check you can run on scores you already have. When you talk to a mentor, bring the question, the decisive plot or table, your current interpretation, and the alternative you want help evaluating.

### Move from exploration to validation

Exploration often changes the method, the metric, or even the question. Preserve those changes in the record. When you have a finding you intend to defend, write down which claims you’ll test and settle the evaluation protocol. Use development data for iterative choices. Keep the final test data out of those choices. If you’ve already repeatedly looked at the intended test results to pick a variant, treat that evidence as exploratory and find an appropriate fresh evaluation for confirmation where possible.

<figure class="research-figure" id="fig-validation" aria-labelledby="fig-validation-title">
<div class="rf-title" id="fig-validation-title"><span>Figure 7</span> Separate exploration from validation</div>
<div class="rf-panels"><div class="rf-panel"><div class="rf-panel-title"><b>(a)</b> Exploration</div><div class="rf-route"><div class="rf-node rf-input"><span class="rf-symbol rf-symbol--grid" aria-hidden="true" data-symbol="Data"></span><strong>Development data</strong><small>Inspect failures and promising cases</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-method"><strong>Revise and iterate</strong><small>Change the method as you learn</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><strong>Candidate finding</strong><small>State what may be true</small></div></div>
</div>
<div class="rf-panel"><div class="rf-panel-title"><b>(b)</b> Validation</div><div class="rf-route"><div class="rf-node rf-input"><span class="rf-symbol rf-symbol--note" aria-hidden="true" data-symbol="Record"></span><strong>Fixed protocol</strong><small>Claims, baselines, metrics, conditions</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-method"><strong>Held-out checks</strong><small>Challenge the chosen finding</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--chart" aria-hidden="true" data-symbol="Evaluation"></span><strong>Effect and boundaries</strong><small>Report variation and failure cases</small></div></div>
</div>
</div>
<div class="rf-feedback"><strong>Freeze the comparison between panels</strong> Evidence used to select the method has already shaped the study.</div>
<figcaption>A result used to choose a method has already influenced the study. Confirm the chosen claim with evidence that was held out from that decision when feasible.</figcaption>
</figure>

Plan repetitions around the source of variation that matters. Different training seeds help assess training variability. Evaluation across deliberately different datasets or conditions helps assess scope. One does not substitute for the other. A small evaluation may still answer a narrow question. Broaden it when the extra evidence would change the conclusion or address a credible objection.

<aside class="research-note" aria-label="Experiment deliverable"><p><strong>Leave this stage with a finding and a reliable comparison.</strong> Be able to explain what changed, what stayed fixed, which alternative explanations remain, and what evidence would close the most important gap.</p></aside>

## Turn the finding into an argument a reader can check

### Write a claim sentence before writing the introduction

Imagine a reader asks what they now know because your paper exists. “We introduce a module” tells them what you built. They still need to know which uncertainty the module helped resolve, in what setting, and how you established that. A contribution can be a useful method, a well-supported failure mode, a more revealing evaluation, or evidence that changes a common explanation.

Draft a sentence that says what you think the evidence shows. Underline each part a reader could challenge. If you wrote that a change *improves* an outcome, they may ask compared with what. If you wrote that it *explains* the improvement, they may ask which alternatives you ruled out. If you wrote that it *generalizes*, they may ask which settings are different enough to justify that word. This is a practical way to discover the next experiment while the paper is still a draft.

<figure class="research-figure" id="fig-evidence" aria-labelledby="evidence-title">
  <p class="rf-title" id="evidence-title"><span>Figure 8</span> Match each claim to the evidence it needs</p>
  <div class="rf-evidence-controls" hidden>
<label for="evidence-claim"><strong>Which claim are you trying to support?</strong></label>
<select id="evidence-claim"><option value="">Compare all claims</option><option value="performance">It improves performance</option><option value="mechanism">A component explains the gain</option><option value="transfer">It transfers to another setting</option></select>
<p class="rf-evidence-insight" aria-live="polite"></p>
</div>
<div class="rf-table-frame" role="region" aria-label="Claim-to-evidence matrix" tabindex="0">
  <table class="wide">
    <thead><tr><th scope="col">Intended claim</th><th scope="col">Evidence to collect</th><th scope="col">What the evidence still won’t tell you</th></tr></thead>
    <tbody>
      <tr data-claim="performance"><th scope="row">Improves performance</th><td>A matched baseline, an effect estimate, appropriate repetitions or uncertainty, and meaningful trade-offs.</td><td>Why the effect occurs, or whether it carries across other conditions.</td></tr>
      <tr data-claim="mechanism"><th scope="row">A component explains the gain</th><td>A targeted removal or replacement, plus a diagnostic that distinguishes your explanation from another plausible one.</td><td>Removing a component can change capacity or training dynamics as well as the mechanism you intended to test.</td></tr>
      <tr data-claim="transfer"><th scope="row">Transfers to another setting</th><td>Comparisons across settings that vary in a way your claim makes relevant, with results reported separately.</td><td>What would happen in conditions that your evaluation never exercised.</td></tr>
      <tr><th scope="row">Works at lower cost</th><td>Measurements of runtime, memory, data, or compute under a comparable operating point.</td><td>Whether the same trade-off holds on other hardware, at other scales, or under different service requirements.</td></tr>
      <tr><th scope="row">Fails under a particular condition</th><td>A controlled contrast between ordinary and stressed settings, plus a transparent rule for choosing examples.</td><td>Whether the failure is unique to this method or caused by the evaluation setup.</td></tr>
    </tbody>
  </table>
  </div>
  <figcaption>Start in the left column with the actual sentences you plan to write. If you can only fill the middle column for a narrower statement, revise the claim or add the comparison it needs.</figcaption>
</figure>

### Know when another ablation is worth running

An ablation removes or changes a part of a system to learn what role it plays. Run one when a result could change a specific claim. If removing a component also changes parameter count, training time, or the amount of data seen, a performance drop leaves several explanations open. A replacement that preserves the relevant budget, or a diagnostic with a different prediction under each explanation, may be more informative.

Give each new run a reason tied to the paper. A reviewer might reasonably ask whether your baseline had access to the same data. That calls for a matched comparison. If the paper promises robustness, a realistic stress test can establish a boundary. If a proposed run merely adds another data point to an already well-supported narrow claim, it can wait. When you can’t afford a comparison that a broad claim requires, put the limit in the sentence you publish.

### Build the central figure and result table early

Start with the result you’d show if you had only a minute to explain the work. Sketch a table or plot and draft its caption. Name the comparison, the metric, and which condition each row or panel represents. Note the meaning of error bars if you use them. A caption that only says “performance comparison” often hides an unresolved question about what the reader is supposed to infer.

Draft Results around that figure. Explain what you measured, what happened, and where the outcome is uncertain. In Method, describe the implementation and protocol needed to interpret and reproduce the comparison. Write Related Work around the studies that define your question or challenge its novelty. Now return to the Introduction and Abstract. It’s easier to state the real motivation and contribution when you can see the evidence they lead to.

<figure class="research-figure" id="fig-paper" aria-labelledby="fig-paper-title">
<div class="rf-title" id="fig-paper-title"><span>Figure 9</span> Keep the research question visible across sections</div>
<div class="rf-panels"><div class="rf-panel"><div class="rf-panel-title"><b>(a)</b> Frame the question</div><div class="rf-route"><div class="rf-node rf-input"><strong>Motivation</strong><small>Why would an answer matter?</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--target" aria-hidden="true" data-symbol="Question"></span><strong>Research question</strong><small>What does the paper set out to answer?</small></div></div>
</div>
<div class="rf-panel"><div class="rf-panel-title"><b>(b)</b> Present the test</div><div class="rf-route"><div class="rf-node rf-method"><strong>Method</strong><small>Which protocol can answer it?</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--chart" aria-hidden="true" data-symbol="Evaluation"></span><strong>Results</strong><small>What happened under that protocol?</small></div></div>
</div>
<div class="rf-panel"><div class="rf-panel-title"><b>(c)</b> State the answer</div><div class="rf-route"><div class="rf-node rf-output"><span class="rf-symbol rf-symbol--note" aria-hidden="true" data-symbol="Record"></span><strong>Contribution</strong><small>Which claim survives the evidence?</small></div><span class="rf-edge" aria-hidden="true"></span><div class="rf-node rf-review"><strong>Boundary</strong><small>Where does the conclusion stop?</small></div></div>
</div>
</div>
<div class="rf-feedback"><strong>Check the abstract against the results</strong> Raise the same question in the introduction and follow it through the decisive figure and final claim.</div>
<figcaption>This is the order of the reader’s argument. You can draft in a different order. Starting with Results often reveals an evidence gap sooner.</figcaption>
</figure>

### Review the argument before sending the paper

Ask someone to read only the abstract, the main figure, and its caption. Ask them what they think the paper claims, and what comparison supports it. If their answer differs from yours, find out which word or figure led them elsewhere. Then ask whether they could reconstruct the main result from your protocol, configurations, and run records. They should be able to tell which choices were made during exploration and which were settled before final evaluation.

Keep negative results that matter to the argument and report important limitations plainly. Give collaborators enough information to inspect the work, and respect data permissions and privacy when deciding what to share. When you shorten the paper, preserve the details readers need to judge whether the comparison was fair. Extra plots can go in an appendix. The evidence that carries the claim belongs beside the claim whenever possible.

<aside class="research-note" aria-label="Writing deliverable"><p><strong>Leave this stage with a paper a reader can interrogate.</strong> They can locate the research question, identify the comparison behind each central claim, and tell which findings apply to their own setting.</p></aside>

## Write a project brief you can test this week

<div><button class="blog-copy-brief" type="button" hidden>Copy project brief</button><span class="blog-copy-feedback" role="status"></span></div>

Open a blank page. You should be able to fill these in before you start a long training run. It’s fine if some answers are provisional. Write down which one you need to resolve first.

<div class="blog-worksheet" markdown="1">

1. **Problem and stakes.** What happens in the setting you care about, and what decision would a better answer change?
2. **Closest evidence.** Which papers establish what we know? Where do their assumptions or tests leave you uncertain?
3. **Question and prediction.** Write one question. State the pattern you expect and an outcome that would change your mind.
4. **First fair test.** Name the baseline, what changes, what stays fixed, the split, and the primary measure. Decide what setup check to run first.
5. **After the run.** Record the result and the strongest remaining explanation. Choose a concrete next step and say why.
6. **Paper figure.** Sketch the comparison you would put in the paper if the hypothesis survives. Mark the evidence you still need.
</div>

The best first milestone may be a trustworthy baseline, a ruled-out explanation, or a better question. If you can explain what changed in your understanding and what you’ll do because of it, you have a result you can build on.
