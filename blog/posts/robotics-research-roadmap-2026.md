---
title: "Robotics and Embodied AI Research Roadmap"
date: "2026-12-03"
category: "Robotics & VLA"
summary: "A 12-month path for ML and computer vision researchers moving into robotics: kinematics, control, manipulation, robot learning, VLA models, and a first research project."
deck: "Six stages. Each has one idea to understand, one thing to build, and a few chapters to read."
seoDescription: "A 12-month robotics research roadmap for ML and computer vision researchers. Learn kinematics, control, manipulation, robot learning, and VLA models."
tags: ["Robotics", "Embodied AI", "VLA", "Control", "Robot Learning"]
readTime: "15 min read"
format: "html"
seoTitle: "Robotics Research Roadmap 2026: From Kinematics to Embodied AI"
image: "blog/images/robotics-research-roadmap-2026.jpg"
updated: "2026-12-05"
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

<p>Suppose you fine-tune a vision-language-action model to pick up a mug. In simulation it works most of the time. Then you move the camera 10 cm to the left, and it misses almost every grasp.</p>

<p>What went wrong? Too little data? A coordinate frame bug? The action representation? Without some robotics background, you can't even tell which question to ask.</p>

<p>If you come from ML or computer vision, you already have half of what modern robotics needs: deep learning, 3D vision, transformers, and the habit of running careful ablations. The missing half is physical. And most of it comes down to one difference.</p>

<figure id="fig-loop">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 228" role="img" aria-label="Open-loop vision prediction versus closed-loop robot control">
      <rect class="n-pn" x="12" y="12" width="340" height="204" rx="4"/>
      <text class="fl-b" x="182" y="36" text-anchor="middle">(a) Vision benchmark</text>
      <rect class="n-wh" x="32" y="70" width="80" height="70" rx="3"/>
      <rect class="n-gr" x="58" y="92" width="24" height="30" rx="3"/>
      <path d="M82,99 H89 V115 H82" fill="none" stroke="#6FA36A" stroke-width="1.8"/>
      <line class="edge" x1="112" y1="105" x2="140" y2="105" marker-end="url(#arr)"/>
      <rect class="n-bl" x="140" y="86" width="100" height="38" rx="4"/>
      <text class="fl" x="190" y="110" text-anchor="middle">Classifier</text>
      <line class="edge" x1="240" y1="105" x2="268" y2="105" marker-end="url(#arr)"/>
      <rect class="n-gr" x="268" y="86" width="68" height="38" rx="4"/>
      <text class="fl" x="302" y="110" text-anchor="middle">"mug"</text>
      <text class="fs" x="182" y="190" text-anchor="middle">One prediction, then done</text>

      <rect class="n-pn" x="368" y="12" width="340" height="204" rx="4"/>
      <text class="fl-b" x="538" y="36" text-anchor="middle">(b) Robot</text>
      <rect class="n-bl" x="392" y="60" width="104" height="32" rx="4"/>
      <text class="fl" x="444" y="81" text-anchor="middle">Camera</text>
      <rect class="n-hi" x="580" y="60" width="104" height="32" rx="4"/>
      <text class="fl" x="632" y="81" text-anchor="middle">Policy <tspan class="fm">π</tspan></text>
      <rect class="n-wh" x="580" y="150" width="104" height="32" rx="4"/>
      <text class="fl" x="632" y="171" text-anchor="middle">Arm moves</text>
      <rect class="n-wh" x="392" y="150" width="104" height="32" rx="4"/>
      <text class="fl" x="444" y="171" text-anchor="middle">Scene changes</text>
      <line class="edge" x1="496" y1="76" x2="580" y2="76" marker-end="url(#arr)"/>
      <line class="edge" x1="632" y1="92" x2="632" y2="150" marker-end="url(#arr)"/>
      <line class="edge" x1="580" y1="166" x2="496" y2="166" marker-end="url(#arr)"/>
      <line class="edge" x1="444" y1="150" x2="444" y2="92" marker-end="url(#arr)"/>
      <text class="fs" x="538" y="125" text-anchor="middle" fill="#B04A45">errors compound</text>
      <text class="fs" x="538" y="206" text-anchor="middle">Each action changes the next input</text>
    </svg>
  </div>
  <figcaption><b>Figure 1. Robots act inside a loop.</b> A wrong label is just one wrong answer. A wrong action moves the arm somewhere new, and the next decision starts from there. Geometry, dynamics, and contact all live inside this loop.</figcaption>
</figure>

<p>This roadmap is a 9–12 month path through that physical half, at 10–15 hours a week. It is built for people who already know ML and want to do Embodied AI research, not become mechanical engineers.</p>

<section id="route">
<h2 data-toc="route">The route</h2>

<p>Six stages, about two months each. The first three cover classical robotics. The next two cover robot learning and VLA models. The last turns everything into a research project.</p>

<figure class="wide" id="fig-route">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 940 180" role="img" aria-label="Six-stage route from ML background to robotics research">
      <line stroke="#222222" stroke-width="2" x1="40" y1="70" x2="880" y2="70"/>
      <circle cx="40" cy="70" r="7" fill="#FFFFFF" stroke="#777777" stroke-width="1.5"/>
      <text class="fs" x="40" y="44" text-anchor="middle">start</text>
      <text class="fl-b" x="40" y="104" text-anchor="middle">ML / CV</text>

      <a class="fig-link" href="#stage-1">
        <circle class="n-bl" cx="130" cy="70" r="11"/>
        <text class="fs" x="130" y="44" text-anchor="middle">Months 1–2</text>
        <text class="fl-b" x="130" y="104" text-anchor="middle">1. Kinematics</text>
        <text class="fs" x="130" y="124" text-anchor="middle">IK solver</text>
      </a>
      <a class="fig-link" href="#stage-2">
        <circle class="n-bl" cx="280" cy="70" r="11"/>
        <text class="fs" x="280" y="44" text-anchor="middle">Months 3–4</text>
        <text class="fl-b" x="280" y="104" text-anchor="middle">2. Control</text>
        <text class="fs" x="280" y="124" text-anchor="middle">Cart-pole balance</text>
      </a>
      <a class="fig-link" href="#stage-3">
        <circle class="n-bl" cx="430" cy="70" r="11"/>
        <text class="fs" x="430" y="44" text-anchor="middle">Months 5–6</text>
        <text class="fl-b" x="430" y="104" text-anchor="middle">3. Manipulation</text>
        <text class="fs" x="430" y="124" text-anchor="middle">Pick and place</text>
      </a>
      <a class="fig-link" href="#stage-4">
        <circle class="n-hi" cx="580" cy="70" r="11"/>
        <text class="fs" x="580" y="44" text-anchor="middle">Months 7–8</text>
        <text class="fl-b" x="580" y="104" text-anchor="middle">4. Robot learning</text>
        <text class="fs" x="580" y="124" text-anchor="middle">Two-policy study</text>
      </a>
      <a class="fig-link" href="#stage-5">
        <circle class="n-hi" cx="730" cy="70" r="11"/>
        <text class="fs" x="730" y="44" text-anchor="middle">Months 9–10</text>
        <text class="fl-b" x="730" y="104" text-anchor="middle">5. VLA models</text>
        <text class="fs" x="730" y="124" text-anchor="middle">Fine-tune + eval</text>
      </a>
      <a class="fig-link" href="#stage-6">
        <circle class="n-gr" cx="880" cy="70" r="11"/>
        <text class="fs" x="880" y="44" text-anchor="middle">Months 11–12</text>
        <text class="fl-b" x="880" y="104" text-anchor="middle">6. Research</text>
        <text class="fs" x="880" y="124" text-anchor="middle">First paper</text>
      </a>

      <line class="edge-bl" x1="118" y1="152" x2="442" y2="152"/>
      <text class="fs" x="280" y="170" text-anchor="middle" fill="#5B7FB0">Classical robotics</text>
      <line class="edge-hi" x1="568" y1="152" x2="742" y2="152"/>
      <text class="fs" x="655" y="170" text-anchor="middle" fill="#C46A00">Learning</text>
      <line class="edge-gr" x1="850" y1="152" x2="910" y2="152"/>
      <text class="fs" x="880" y="170" text-anchor="middle" fill="#3B6E36">Research</text>
    </svg>
  </div>
  <figcaption><b>Figure 2. Six stops, each with something you build.</b> Every stage ends with a working simulation, not just notes. Click a stop to jump to it.</figcaption>
</figure>

<p>A typical week has four parts: about 6 hours on a textbook and its math, 3 hours implementing it in simulation, 1 hour explaining it to someone (or writing slides as if you had to), and 2 hours reading recent papers that use it.</p>

<p>Move on when you can do three things without notes: explain the idea, derive the key equation, and point to where it lives in your code. Teaching is the fastest way to find out you can't.</p>

<p>Read the core books in order, one per stage. Keep the <i>Springer Handbook of Robotics</i> <a href="#ref-7">[7]</a> for looking things up; reading it front to back is a common way to lose three months.</p>

<p>Every stage below has the same layout: why it matters, the one idea to understand, and a card with what to read, build, and check.</p>
</section>

<section id="stage-1">
<h2 data-toc="stage-1">Stage 1: Frames and kinematics</h2>
<ol class="stage-bar" aria-label="Roadmap progress">
  <li class="current"><a href="#stage-1">Kinematics</a></li>
  <li><a href="#stage-2">Control</a></li>
  <li><a href="#stage-3">Manipulation</a></li>
  <li><a href="#stage-4">Learning</a></li>
  <li><a href="#stage-5">VLA</a></li>
  <li><a href="#stage-6">Research</a></li>
</ol>

<p>Back to the camera that moved 10 cm. The camera sees the mug in camera coordinates. The robot needs it in base coordinates. The link between them is a chain of transforms, and if one of them is stale, every grasp lands in the wrong place.</p>

<p>Every pose in robotics is a rotation plus a translation, packed into a $4 \times 4$ matrix $T \in SE(3)$. Transforms chain by multiplication, and the inner frames cancel:</p>

$$T_{so} = T_{sc}\, T_{co}$$

<p>Read it as: base-to-object equals base-to-camera times camera-to-object. A perception model gives you $T_{co}$. Calibration gives you $T_{sc}$. Move the camera without updating $T_{sc}$ and the arm reaches for where the mug used to appear.</p>

<p>The second idea is the Jacobian. It maps joint speeds to hand speed, $\mathcal{V} = J(\theta)\,\dot{\theta}$. Each column says how the hand moves when one joint turns. When two columns line up, the arm loses a direction it can move in. That is a singularity, and inverse kinematics that divides by $J$ blows up there.</p>

<figure class="wide" id="fig-kinematics">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 900 248" role="img" aria-label="Frame chain from camera to object and Jacobian singularity of a two-link arm">
      <rect class="n-pn" x="12" y="12" width="424" height="224" rx="4"/>
      <text class="fl-b" x="26" y="34">(a) Chaining frames</text>
      <line stroke="#777777" stroke-width="1.6" x1="36" y1="198" x2="412" y2="198"/>
      <rect class="n-bl" x="64" y="180" width="44" height="18" rx="2"/>
      <line stroke="#222222" stroke-width="4" stroke-linecap="round" x1="86" y1="180" x2="128" y2="112"/>
      <line stroke="#222222" stroke-width="3.5" stroke-linecap="round" x1="128" y1="112" x2="210" y2="128"/>
      <circle cx="86" cy="180" r="4.5" fill="#FCE5C9" stroke="#C46A00" stroke-width="1.4"/>
      <circle cx="128" cy="112" r="4" fill="#FFFFFF" stroke="#222222" stroke-width="1.3"/>
      <path d="M210,128 L224,121 M210,128 L224,135" stroke="#C46A00" stroke-width="2.2" stroke-linecap="round"/>
      <text class="fl-b" x="20" y="170">base {s}</text>
      <polygon class="n-bl" points="282,48 314,48 306,66 290,66"/>
      <line class="edge-dash" x1="292" y1="66" x2="254" y2="188"/>
      <line class="edge-dash" x1="304" y1="66" x2="366" y2="188"/>
      <text class="fl-b" x="322" y="60">camera {c}</text>
      <rect class="n-gr" x="302" y="166" width="26" height="32" rx="3"/>
      <path d="M328,173 H335 V190 H328" fill="none" stroke="#6FA36A" stroke-width="1.8"/>
      <text class="fl-b" x="342" y="186">mug {o}</text>
      <path class="edge-bl" d="M96,172 Q178,74 282,58" marker-end="url(#arr-bl)"/>
      <text class="fs" x="158" y="86" fill="#5B7FB0"><tspan class="fm">T</tspan><tspan font-size="9" dy="2">sc</tspan></text>
      <path class="edge-gr" d="M302,68 Q320,116 315,162" marker-end="url(#arr-gr)"/>
      <text class="fs" x="324" y="122" fill="#3B6E36"><tspan class="fm">T</tspan><tspan font-size="9" dy="2">co</tspan></text>
      <path class="edge-hi" d="M110,188 Q206,218 298,188" marker-end="url(#arr-hi)"/>
      <text class="fs" x="204" y="222" text-anchor="middle" fill="#C46A00"><tspan class="fm">T</tspan><tspan font-size="9" dy="2">so</tspan><tspan dy="-2"> = </tspan><tspan class="fm">T</tspan><tspan font-size="9" dy="2">sc</tspan><tspan dy="-2"> </tspan><tspan class="fm">T</tspan><tspan font-size="9" dy="2">co</tspan></text>

      <rect class="n-pn" x="456" y="12" width="432" height="224" rx="4"/>
      <text class="fl-b" x="470" y="34">(b) Losing a direction</text>
      <rect class="n-wh" x="470" y="48" width="194" height="174" rx="4"/>
      <text class="fs" x="567" y="66" text-anchor="middle">Bent elbow</text>
      <ellipse cx="592" cy="118" rx="34" ry="19" transform="rotate(-22 592 118)" fill="#E2EEE1" stroke="#6FA36A" stroke-width="1.3"/>
      <line stroke="#222222" stroke-width="3.2" stroke-linecap="round" x1="510" y1="180" x2="556" y2="146"/>
      <line stroke="#222222" stroke-width="3.2" stroke-linecap="round" x1="556" y1="146" x2="592" y2="118"/>
      <circle cx="510" cy="180" r="4" fill="#C9DAF0" stroke="#5B7FB0"/>
      <circle cx="556" cy="146" r="3.5" fill="#FFFFFF" stroke="#222222"/>
      <circle cx="592" cy="118" r="3.5" fill="#C46A00"/>
      <line class="edge-gr" x1="592" y1="118" x2="566" y2="94" marker-end="url(#arr-gr)"/>
      <line class="edge-bl" x1="592" y1="118" x2="622" y2="104" marker-end="url(#arr-bl)"/>
      <text class="fs" x="554" y="92" fill="#3B6E36"><tspan class="fm">J</tspan><tspan font-size="9" dy="2">1</tspan></text>
      <text class="fs" x="626" y="104" fill="#5B7FB0"><tspan class="fm">J</tspan><tspan font-size="9" dy="2">2</tspan></text>
      <rect class="n-gr" x="504" y="192" width="126" height="22" rx="3"/>
      <text class="fs" x="567" y="207" text-anchor="middle">moves in 2D</text>

      <rect class="n-wh" x="680" y="48" width="194" height="174" rx="4"/>
      <text class="fs" x="777" y="66" text-anchor="middle">Straight arm</text>
      <line stroke="#222222" stroke-width="3.2" stroke-linecap="round" x1="704" y1="176" x2="748" y2="150"/>
      <line stroke="#222222" stroke-width="3.2" stroke-linecap="round" x1="748" y1="150" x2="792" y2="124"/>
      <circle cx="704" cy="176" r="4" fill="#C9DAF0" stroke="#5B7FB0"/>
      <circle cx="748" cy="150" r="3.5" fill="#FFFFFF" stroke="#222222"/>
      <circle cx="792" cy="124" r="3.5" fill="#B04A45"/>
      <line class="edge-bl" x1="792" y1="124" x2="774" y2="94" marker-end="url(#arr-bl)"/>
      <text class="fs" x="768" y="92" text-anchor="end" fill="#5B7FB0"><tspan class="fm">J</tspan><tspan font-size="9" dy="2">1</tspan><tspan dy="-2"> ∥ </tspan><tspan class="fm">J</tspan><tspan font-size="9" dy="2">2</tspan></text>
      <line class="edge-rd" x1="792" y1="124" x2="824" y2="105" marker-end="url(#arr-rd)"/>
      <text class="fs" x="814" y="132" fill="#B04A45">blocked</text>
      <rect class="n-rd" x="714" y="192" width="126" height="22" rx="3"/>
      <text class="fs" x="777" y="207" text-anchor="middle">moves in 1D only</text>
    </svg>
  </div>
  <figcaption><b>Figure 3. Two ideas that explain many robot bugs.</b> (a) The camera-to-mug pose only becomes a target after you multiply by the base-to-camera calibration. (b) With the elbow bent, joints push the hand in two different directions (green ellipse). Fully stretched, both push the same way, and the hand cannot move outward at all.</figcaption>
</figure>

<dl class="stage-card">
  <dt>Read</dt><dd>Lynch &amp; Park, <i>Modern Robotics</i> <a href="#ref-1">[1]</a>, Ch. 2–6. Read this book first, in order.</dd>
  <dt>Build</dt><dd>Forward kinematics, the Jacobian, and damped least-squares IK for a 6-DOF arm, in NumPy, without a robotics library.</dd>
  <dt>Tools</dt><dd>Python, NumPy. Drake or MuJoCo just for visualization.</dd>
  <dt>Done when</dt><dd>You can explain why your IK blows up when the arm is straight, and how damping fixes it.</dd>
</dl>
</section>

<section id="stage-2">
<h2 data-toc="stage-2">Stage 2: Dynamics and control</h2>
<ol class="stage-bar" aria-label="Roadmap progress">
  <li class="done"><a href="#stage-1">Kinematics</a></li>
  <li class="current"><a href="#stage-2">Control</a></li>
  <li><a href="#stage-3">Manipulation</a></li>
  <li><a href="#stage-4">Learning</a></li>
  <li><a href="#stage-5">VLA</a></li>
  <li><a href="#stage-6">Research</a></li>
</ol>

<p>Kinematics says where the arm can be. Dynamics says what it takes to get there. Every rigid robot follows the same equation <a href="#ref-2">[2]</a>:</p>

$$M(q)\,\ddot{q} + C(q,\dot{q})\,\dot{q} + \tau_g(q) = B(q)\,u$$

<p>Mass times acceleration, plus coupling and gravity, equals what your motors push. When there are fewer motors than joints, the robot is <b>underactuated</b>: it can't move every joint the way it wants at every instant. Walking robots, drones, and a pole balanced on a cart are all like this.</p>

<p>The classic lesson comes from the simplest case. A pendulum with a weak motor can't lift itself straight up. Instead, a controller pumps energy in, swinging higher each time, and switches to a linear controller (LQR) once the pendulum is close enough to upright. Tedrake's course <a href="#ref-2">[2]</a> teaches this on four toy systems: pendulum, cart-pole, acrobot, and planar quadrotor.</p>

<figure id="fig-control">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 250" role="img" aria-label="Pendulum phase portrait: energy swing-up into the LQR region">
      <rect class="n-wh" x="12" y="12" width="696" height="226" rx="4"/>
      <line stroke="#9A9A9A" stroke-width="1.1" x1="50" y1="135" x2="680" y2="135" marker-end="url(#arr-g)"/>
      <line stroke="#9A9A9A" stroke-width="1.1" x1="200" y1="226" x2="200" y2="30" marker-end="url(#arr-g)"/>
      <text class="fs" x="688" y="140"><tspan class="fm">θ</tspan></text>
      <text class="fs" x="210" y="38">speed <tspan class="fm">θ̇</tspan></text>

      <ellipse cx="560" cy="135" rx="62" ry="38" transform="rotate(-24 560 135)" fill="#E2EEE1" stroke="#6FA36A" stroke-width="1.4"/>
      <circle cx="560" cy="135" r="4.5" fill="#3B6E36"/>
      <text class="fs" x="560" y="200" text-anchor="middle" fill="#3B6E36">upright <tspan class="fm">(π, 0)</tspan></text>
      <text class="fl-b" x="628" y="78" fill="#3B6E36">LQR region</text>

      <circle cx="200" cy="135" r="4.5" fill="#5B7FB0"/>
      <text class="fs" x="200" y="200" text-anchor="middle" fill="#5B7FB0">hanging <tspan class="fm">(0, 0)</tspan></text>
      <path class="edge-hi" d="M200,135 C222,108 240,166 194,176 C134,188 136,64 252,58 C340,52 440,72 516,118" marker-end="url(#arr-hi)"/>
      <path class="edge-gr" d="M518,120 Q540,130 552,133" marker-end="url(#arr-gr)"/>
      <text class="fl-b" x="340" y="46" text-anchor="middle" fill="#C46A00">pump energy</text>
    </svg>
  </div>
  <figcaption><b>Figure 4. Swing up, then catch.</b> Each loop of the orange curve adds energy. Once the state enters the green region near upright, a simple linear controller holds it there.</figcaption>
</figure>

<p>The same pattern shows up all over robotics: a rough global strategy gets you close, and a precise local controller finishes the job. Model predictive control (MPC) goes one step further and re-plans a short trajectory at every timestep.</p>

<dl class="stage-card">
  <dt>Read</dt><dd>Tedrake, <i>Underactuated Robotics</i> <a href="#ref-2">[2]</a>: pendulum, cart-pole and acrobot, LQR, and MPC chapters.</dd>
  <dt>Build</dt><dd>Cart-pole swing-up plus LQR, and an MPC version. Push the pole mid-run and compare how each recovers.</dd>
  <dt>Tools</dt><dd>Drake (the course notebooks use it), MuJoCo.</dd>
  <dt>Done when</dt><dd>You can sketch a pendulum's phase portrait by hand and mark where LQR works.</dd>
</dl>
</section>

<section id="stage-3">
<h2 data-toc="stage-3">Stage 3: Perception to manipulation</h2>
<ol class="stage-bar" aria-label="Roadmap progress">
  <li class="done"><a href="#stage-1">Kinematics</a></li>
  <li class="done"><a href="#stage-2">Control</a></li>
  <li class="current"><a href="#stage-3">Manipulation</a></li>
  <li><a href="#stage-4">Learning</a></li>
  <li><a href="#stage-5">VLA</a></li>
  <li><a href="#stage-6">Research</a></li>
</ol>

<p>For a vision researcher, detecting the mug feels like the hard part. In manipulation it is the first of six steps: RGB-D image, object pose, frame transform, grasp choice, motion plan, and control. Each step can fail on its own, and a good debugging habit is to ask which one did.</p>

<p>Motion planning has one idea worth seeing. Checking whether an arm hits a box is messy in 3D, because every link has a shape. So planners switch to <b>joint space</b>: one axis per joint. In joint space the whole arm is a single point, and the box becomes a forbidden region. Planning is now finding a path for a point.</p>

<figure id="fig-cspace">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 232" role="img" aria-label="A workspace obstacle mapped to a forbidden region in joint space with an RRT path">
      <rect class="n-pn" x="12" y="12" width="340" height="208" rx="4"/>
      <text class="fl-b" x="26" y="34">(a) Workspace</text>
      <line stroke="#777777" stroke-width="1.5" x1="30" y1="200" x2="334" y2="200"/>
      <line stroke="#8BA8CC" stroke-width="3" stroke-dasharray="4 3" x1="90" y1="200" x2="122" y2="140"/>
      <line stroke="#8BA8CC" stroke-width="3" stroke-dasharray="4 3" x1="122" y1="140" x2="176" y2="124"/>
      <text class="fs" x="182" y="128" fill="#5B7FB0">start</text>
      <line stroke="#222222" stroke-width="3.2" stroke-linecap="round" x1="90" y1="200" x2="150" y2="160"/>
      <line stroke="#222222" stroke-width="3.2" stroke-linecap="round" x1="150" y1="160" x2="258" y2="178"/>
      <circle cx="90" cy="200" r="4.5" fill="#C9DAF0" stroke="#5B7FB0"/>
      <rect class="n-rd" x="214" y="74" width="40" height="40" rx="3"/>
      <text class="fs" x="234" y="98" text-anchor="middle">box</text>
      <rect class="n-gr" x="266" y="170" width="22" height="30" rx="3"/>
      <text class="fs" x="294" y="190">goal</text>

      <rect class="n-pn" x="368" y="12" width="340" height="208" rx="4"/>
      <text class="fl-b" x="382" y="34">(b) Joint space: the arm is a point</text>
      <rect class="n-wh" x="400" y="46" width="290" height="150" rx="3"/>
      <text class="fs" x="545" y="212" text-anchor="middle"><tspan class="fm">θ</tspan><tspan font-size="9" dy="2">1</tspan></text>
      <g transform="translate(388,124) rotate(-90)"><text class="fs" x="0" y="0" text-anchor="middle"><tspan class="fm">θ</tspan><tspan font-size="9" dy="2">2</tspan></text></g>
      <path d="M520,82 C560,72 600,96 594,130 C588,164 544,170 522,150 C504,132 496,90 520,82 Z" fill="#F6D3D1" stroke="#B04A45" stroke-width="1.3"/>
      <text class="fs" x="548" y="126" text-anchor="middle" fill="#B04A45">hits box</text>
      <line stroke="#9A9A9A" stroke-width="1.1" x1="452" y1="140" x2="490" y2="152"/>
      <circle cx="490" cy="152" r="2.5" fill="#B04A45"/>
      <line stroke="#9A9A9A" stroke-width="1.1" x1="452" y1="140" x2="428" y2="112"/>
      <line stroke="#9A9A9A" stroke-width="1.1" x1="620" y1="90" x2="660" y2="72"/>
      <polyline fill="none" stroke="#C46A00" stroke-width="2.2" points="424,180 452,140 490,70 560,60 620,90 664,170"/>
      <circle cx="424" cy="180" r="4.5" fill="#C9DAF0" stroke="#5B7FB0" stroke-width="1.4"/>
      <text class="fs" x="440" y="186" fill="#5B7FB0">start</text>
      <circle cx="664" cy="170" r="4.5" fill="#E2EEE1" stroke="#6FA36A" stroke-width="1.4"/>
      <text class="fs" x="656" y="188" text-anchor="end" fill="#3B6E36">goal</text>
    </svg>
  </div>
  <figcaption><b>Figure 5. A hard 3D problem becomes a 2D path problem.</b> (a) A two-joint arm and a box. (b) Every arm pose is one point (θ₁, θ₂). Poses that hit the box form the red region. A sampling planner (RRT) grows branches from start and keeps the ones that stay out of red.</figcaption>
</figure>

<p>The other piece is uncertainty. Depth is noisy, and objects get bumped. A Bayes filter keeps a running belief about where things are: predict from the last action, then correct with the new measurement. Kalman filters and particle filters are two ways to do it.</p>

<dl class="stage-card">
  <dt>Read</dt><dd>Tedrake, <i>Robotic Manipulation</i> <a href="#ref-3">[3]</a>: perception, grasping, and planning chapters. Thrun et al. <a href="#ref-4">[4]</a>, Ch. 2–4. LaValle <a href="#ref-5">[5]</a>, Ch. 4–5.</dd>
  <dt>Build</dt><dd>Vision-based pick-and-place in simulation, all six steps, with no learned policy.</dd>
  <dt>Tools</dt><dd>Drake, ManiSkill.</dd>
  <dt>Done when</dt><dd>For each failed grasp, you can say which of the six steps caused it.</dd>
</dl>
</section>

<section id="stage-4">
<h2 data-toc="stage-4">Stage 4: Robot learning</h2>
<ol class="stage-bar" aria-label="Roadmap progress">
  <li class="done"><a href="#stage-1">Kinematics</a></li>
  <li class="done"><a href="#stage-2">Control</a></li>
  <li class="done"><a href="#stage-3">Manipulation</a></li>
  <li class="current"><a href="#stage-4">Learning</a></li>
  <li><a href="#stage-5">VLA</a></li>
  <li><a href="#stage-6">Research</a></li>
</ol>

<p>After Stage 3 you know where hand-built pipelines break: cloth, clutter, unknown friction, objects you have no model of. Robot learning replaces some of those steps with a learned policy $\pi_\theta(a_t \mid o_t)$. There are two main ways to train it.</p>

<figure id="fig-il-rl">
  <div class="table-wrap">
    <table class="cvpr-table compact">
      <thead><tr><th></th><th>Imitation learning</th><th>Reinforcement learning</th></tr></thead>
      <tbody>
        <tr><td class="row-key">Learns from</td><td>Human demonstrations</td><td>Trial and error with a reward</td></tr>
        <tr><td class="row-key">Good at</td><td>Tabletop tasks from a few hundred demos</td><td>Finding behaviors humans can't demo (agile locomotion)</td></tr>
        <tr><td class="row-key">Weak at</td><td>Recovering from states no demo visited</td><td>Reward design, real-world sample cost</td></tr>
        <tr><td class="row-key">Examples</td><td>BC, DAgger, Diffusion Policy, ACT</td><td>SAC, PPO, sim-to-real</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 1. Two ways to train a policy.</b> Most current manipulation work starts with imitation and adds RL or corrections later.</figcaption>
</figure>

<p>Imitation looks like supervised learning, but two problems make it different. Both are easier to see than to describe.</p>

<figure class="wide" id="fig-learning">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 900 242" role="img" aria-label="Covariate shift in behavior cloning and mode averaging versus diffusion policy">
      <rect class="n-pn" x="12" y="12" width="424" height="218" rx="4"/>
      <text class="fl-b" x="26" y="34">(a) Drifting off the demos</text>
      <path d="M40,174 Q210,152 394,168" fill="none" stroke="#E2EEE1" stroke-width="34" stroke-linecap="round"/>
      <path d="M40,174 Q210,152 394,168" fill="none" stroke="#6FA36A" stroke-width="1.8"/>
      <text class="fs" x="342" y="204" text-anchor="middle" fill="#3B6E36">where demos go</text>
      <path class="edge-rd" stroke-dasharray="5 3" d="M46,172 Q156,154 226,118 T378,58" marker-end="url(#arr-rd)"/>
      <text class="fs" x="308" y="56" fill="#B04A45">small errors add up</text>
      <line class="edge-bl" x1="214" y1="124" x2="226" y2="154" marker-end="url(#arr-bl)"/>
      <line class="edge-bl" x1="286" y1="90" x2="296" y2="152" marker-end="url(#arr-bl)"/>
      <text class="fs" x="136" y="108" fill="#5B7FB0">corrections (DAgger)</text>

      <rect class="n-pn" x="456" y="12" width="432" height="218" rx="4"/>
      <text class="fl-b" x="470" y="34">(b) Averaging two good answers</text>
      <rect class="n-bl" x="484" y="114" width="32" height="24" rx="3"/>
      <text class="fs" x="500" y="154" text-anchor="middle">start</text>
      <circle cx="672" cy="126" r="30" fill="#F6D3D1" stroke="#B04A45" stroke-width="1.4"/>
      <text class="fs" x="672" y="130" text-anchor="middle" fill="#B04A45">obstacle</text>
      <circle cx="838" cy="126" r="14" fill="#E2EEE1" stroke="#6FA36A" stroke-width="1.5"/>
      <text class="fs" x="838" y="156" text-anchor="middle">goal</text>
      <path class="edge-gr" d="M516,122 C590,52 746,52 824,118" marker-end="url(#arr-gr)"/>
      <text class="fs" x="672" y="60" text-anchor="middle" fill="#3B6E36">demo A: go left</text>
      <path class="edge-gr" d="M516,130 C590,200 746,200 824,134" marker-end="url(#arr-gr)"/>
      <text class="fs" x="672" y="206" text-anchor="middle" fill="#3B6E36">demo B: go right</text>
      <line class="edge-rd" stroke-dasharray="5 3" x1="516" y1="126" x2="638" y2="126" marker-end="url(#arr-rd)"/>
      <text class="fs" x="578" y="118" text-anchor="middle" fill="#B04A45">MSE average</text>
    </svg>
  </div>
  <figcaption><b>Figure 6. Why plain behavior cloning fails.</b> (a) Each step is a little off, so the robot reaches states no demo covered and errors grow. (b) Half the demos go left, half go right. A model trained with MSE predicts the average, which goes straight into the obstacle. Diffusion Policy <a href="#ref-10">[10]</a> and ACT learn the full distribution and pick one side.</figcaption>
</figure>

<p>Problem (b) is why so many recent policies are generative models. They also predict a short chunk of future actions instead of one, written $a_{t:t+H}$, which makes motion smoother and reduces drift.</p>

<dl class="stage-card">
  <dt>Read</dt><dd>Sutton &amp; Barto <a href="#ref-6">[6]</a>, Ch. 1–6 and 13. Berkeley CS 285 lectures on imitation, policy gradients, actor-critic, and offline RL.</dd>
  <dt>Build</dt><dd>Train two policy types (say, Diffusion Policy and an MLP behavior cloner) on one manipulation task. Use 3 seeds. Report success rate, data efficiency, and failure types.</dd>
  <dt>Tools</dt><dd>ManiSkill or MuJoCo. Isaac Lab when you need large-scale RL.</dd>
  <dt>Done when</dt><dd>You can show Figure 6(b) happening in your own results.</dd>
</dl>
</section>

<section id="stage-5">
<h2 data-toc="stage-5">Stage 5: Vision-language-action models</h2>
<ol class="stage-bar" aria-label="Roadmap progress">
  <li class="done"><a href="#stage-1">Kinematics</a></li>
  <li class="done"><a href="#stage-2">Control</a></li>
  <li class="done"><a href="#stage-3">Manipulation</a></li>
  <li class="done"><a href="#stage-4">Learning</a></li>
  <li class="current"><a href="#stage-5">VLA</a></li>
  <li><a href="#stage-6">Research</a></li>
</ol>

<p>A VLA model takes a vision-language model pretrained on internet data and teaches it to output robot actions. The VLM brings common sense ("the mug is the thing with a handle"). Robot data teaches it how to move.</p>

<p>The interesting design question is the output. A VLM produces discrete tokens. A robot needs smooth continuous commands, often many times per second. Current models answer this in three ways.</p>

<figure class="wide" id="fig-vla">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 920 250" role="img" aria-label="VLA backbone with three action head designs, and a world model rollout">
      <rect class="n-pn" x="12" y="12" width="584" height="226" rx="4"/>
      <text class="fl-b" x="26" y="34">(a) One backbone, three ways to output actions</text>
      <rect class="n-bl" x="26" y="64" width="108" height="42" rx="4"/>
      <text class="fl-b" x="80" y="83" text-anchor="middle">Camera</text>
      <text class="fs" x="80" y="99" text-anchor="middle">+ joint state</text>
      <rect class="n-gr" x="26" y="136" width="108" height="42" rx="4"/>
      <text class="fl-b" x="80" y="155" text-anchor="middle">Instruction</text>
      <text class="fs" x="80" y="171" text-anchor="middle">"pick up the mug"</text>
      <line class="edge" x1="134" y1="85" x2="160" y2="108" marker-end="url(#arr)"/>
      <line class="edge" x1="134" y1="157" x2="160" y2="134" marker-end="url(#arr)"/>
      <rect class="n-bl" x="160" y="84" width="118" height="74" rx="4"/>
      <text class="fl-b" x="219" y="116" text-anchor="middle">VLM</text>
      <text class="fs" x="219" y="135" text-anchor="middle">pretrained</text>
      <path class="edge" d="M278,121 H302 V68 H322" marker-end="url(#arr)"/>
      <line class="edge" x1="278" y1="121" x2="322" y2="121" marker-end="url(#arr)"/>
      <path class="edge" d="M302,121 V174 H322" marker-end="url(#arr)"/>
      <rect class="n-hi" x="322" y="48" width="154" height="40" rx="4"/>
      <text class="fl-b" x="399" y="66" text-anchor="middle">Action tokens</text>
      <text class="fs" x="399" y="82" text-anchor="middle">RT-2, OpenVLA</text>
      <rect class="n-hi" x="322" y="101" width="154" height="40" rx="4"/>
      <text class="fl-b" x="399" y="119" text-anchor="middle">Diffusion head</text>
      <text class="fs" x="399" y="135" text-anchor="middle">Octo</text>
      <rect class="n-hi" x="322" y="154" width="154" height="40" rx="4"/>
      <text class="fl-b" x="399" y="172" text-anchor="middle">Flow matching</text>
      <text class="fs" x="399" y="188" text-anchor="middle"><tspan class="fm">π</tspan><tspan font-size="9" dy="2">0</tspan></text>
      <path class="edge" d="M476,68 H496 V121 H512" marker-end="url(#arr)"/>
      <line class="edge" x1="476" y1="121" x2="512" y2="121" marker-end="url(#arr)"/>
      <path class="edge" d="M476,174 H496 V121"/>
      <rect class="n-wh" x="512" y="92" width="70" height="58" rx="4"/>
      <text class="fl-b" x="547" y="117" text-anchor="middle">Arm</text>
      <text class="fs" x="547" y="135" text-anchor="middle">+ gripper</text>

      <rect class="n-pn" x="612" y="12" width="296" height="226" rx="4"/>
      <text class="fl-b" x="626" y="34">(b) World model: imagine first</text>
      <rect class="n-bl" x="628" y="82" width="76" height="48" rx="4"/>
      <text class="fl" x="666" y="103" text-anchor="middle">now</text>
      <text class="fs" x="666" y="120" text-anchor="middle"><tspan class="fm">o</tspan><tspan font-size="9" dy="2">t</tspan><tspan dy="-2">, </tspan><tspan class="fm">a</tspan><tspan font-size="9" dy="2">t</tspan></text>
      <line class="edge" x1="704" y1="106" x2="726" y2="106" marker-end="url(#arr)"/>
      <rect class="n-hi" x="726" y="82" width="90" height="48" rx="4"/>
      <text class="fl-b" x="771" y="111" text-anchor="middle">Predict</text>
      <line class="edge" x1="816" y1="106" x2="836" y2="106" marker-end="url(#arr)"/>
      <rect class="n-gr" x="836" y="82" width="58" height="48" rx="4"/>
      <text class="fl" x="865" y="103" text-anchor="middle">next</text>
      <text class="fs" x="865" y="120" text-anchor="middle"><tspan class="fm">ô</tspan><tspan font-size="9" dy="2">t+1</tspan></text>
      <path class="edge-hi" d="M865,130 V176 H666 V130" marker-end="url(#arr-hi)"/>
      <text class="fs" x="766" y="196" text-anchor="middle" fill="#C46A00">try actions in imagination</text>
    </svg>
  </div>
  <figcaption><b>Figure 7. The main design choice is the action output.</b> (a) Discrete tokens reuse the language model directly but quantize motion. Diffusion and flow-matching heads output smooth continuous action chunks. (b) A world model predicts what happens next, so a robot can test actions before trying them.</figcaption>
</figure>

<p>Six papers trace how the field got here. Read them in order:</p>

<figure class="wide" id="fig-spine">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead><tr><th>Paper</th><th>What changed</th><th>Action output</th></tr></thead>
      <tbody>
        <tr><td class="row-key">RT-1 (2022) <a href="#ref-8">[8]</a></td><td>A transformer trained on ~130k real robot episodes</td><td>Discrete bins</td></tr>
        <tr><td class="row-key">RT-2 (2023) <a href="#ref-9">[9]</a></td><td>Fine-tuned a large web VLM (up to 55B) on robot data</td><td>Actions as text tokens</td></tr>
        <tr><td class="row-key cell-hi">Diffusion Policy (2023) <a href="#ref-10">[10]</a></td><td>Handled multimodal demos (Figure 6b)</td><td class="cell-hi">Denoised action chunks</td></tr>
        <tr><td class="row-key">Octo (2024) <a href="#ref-11">[11]</a></td><td>Open generalist policy on Open X-Embodiment, easy to fine-tune</td><td>Diffusion head</td></tr>
        <tr><td class="row-key">OpenVLA (2024) <a href="#ref-12">[12]</a></td><td>Open 7B VLA (Llama 2 + DINOv2 + SigLIP), 970k episodes</td><td>Discrete tokens</td></tr>
        <tr><td class="row-key cell-hi">π₀ (2024) <a href="#ref-13">[13]</a></td><td>VLM plus a separate action expert, dexterous tasks</td><td class="cell-hi">Flow-matched chunks</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 2. A reading list in six steps.</b> The arc: take web-scale pretraining from RT-2 and OpenVLA, and combine it with the continuous action heads from Diffusion Policy, Octo, and π₀.</figcaption>
</figure>

<p>For each paper, answer the same questions: What problem? What backbone? What robot data? What action output? What loss? How was it evaluated? Where does it fail? The last one is where research ideas come from.</p>

<dl class="stage-card">
  <dt>Read</dt><dd>The six papers in Table 2, in order.</dd>
  <dt>Build</dt><dd>Fine-tune OpenVLA or Octo on a LIBERO <a href="#ref-14">[14]</a> task suite. Evaluate on held-out objects and scenes, and on SimplerEnv <a href="#ref-15">[15]</a>.</dd>
  <dt>Tools</dt><dd>LIBERO, SimplerEnv, one GPU with enough memory for LoRA fine-tuning.</dd>
  <dt>Done when</dt><dd>You can predict which action output will struggle on a fast, precise task, and explain why.</dd>
</dl>
</section>

<section id="stage-6">
<h2 data-toc="stage-6">Stage 6: Your first research project</h2>
<ol class="stage-bar" aria-label="Roadmap progress">
  <li class="done"><a href="#stage-1">Kinematics</a></li>
  <li class="done"><a href="#stage-2">Control</a></li>
  <li class="done"><a href="#stage-3">Manipulation</a></li>
  <li class="done"><a href="#stage-4">Learning</a></li>
  <li class="done"><a href="#stage-5">VLA</a></li>
  <li class="current"><a href="#stage-6">Research</a></li>
</ol>

<p>By now you can read both halves of a robotics paper: the network and the physics. That is the real goal of the roadmap. Research ideas in Embodied AI usually come from the place where those two halves don't fit together.</p>

<p>Don't try to pretrain a foundation model. Pick a direction where one GPU and a simulator are enough:</p>

<figure class="wide" id="fig-tracks">
  <div class="table-wrap">
    <table class="cvpr-table">
      <thead><tr><th>Direction</th><th>Open problem</th><th>A first study</th></tr></thead>
      <tbody>
        <tr><td class="row-key cell-hi">VLA and manipulation</td><td>Policies break when the camera or scene changes</td><td>Add explicit 3D or frame information to OpenVLA or Octo; test on camera shifts</td></tr>
        <tr><td class="row-key">World models</td><td>Predictions drift and invent contacts over long rollouts</td><td>Use a world model to filter out bad action chunks before execution</td></tr>
        <tr><td class="row-key cell-gr">Learning and control</td><td>Learned policies ignore force and safety limits</td><td>Learn a residual policy on top of an impedance or MPC controller</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 3. Three directions that fit academic compute.</b> Each pairs a learned model with something from Stages 1–3: geometry, contact, or feedback control.</figcaption>
</figure>

<p>Whatever you pick, evaluation is where robotics papers are most often weak. A single success rate hides almost everything you need to know.</p>

<figure id="fig-eval">
  <div class="fig-canvas">
    <svg class="cvpr-fig min-w" viewBox="0 0 720 240" role="img" aria-label="A single success rate versus the same policy broken down by test condition">
      <rect class="n-pn" x="12" y="12" width="240" height="218" rx="4"/>
      <text class="fl-b" x="132" y="34" text-anchor="middle">(a) One number</text>
      <line class="edge" x1="60" y1="200" x2="220" y2="200"/>
      <rect class="n-bl" x="110" y="99" width="50" height="101"/>
      <text class="fl-b" x="135" y="92" text-anchor="middle">72%</text>
      <text class="fs" x="135" y="218" text-anchor="middle">success</text>

      <rect class="n-pn" x="268" y="12" width="440" height="218" rx="4"/>
      <text class="fl-b" x="488" y="34" text-anchor="middle">(b) Same policy, broken down</text>
      <line class="edge" x1="290" y1="200" x2="690" y2="200"/>
      <line class="edge-dash" x1="290" y1="99" x2="690" y2="99"/>
      <text class="fs" x="585" y="116" text-anchor="middle">mean</text>
      <rect class="n-gr" x="310" y="71" width="50" height="129"/>
      <text class="fs" x="335" y="64" text-anchor="middle">92%</text>
      <rect class="n-bl" x="410" y="96" width="50" height="104"/>
      <text class="fs" x="435" y="89" text-anchor="middle">74%</text>
      <rect class="n-rd" x="510" y="133" width="50" height="67"/>
      <text class="fl-b" x="535" y="126" text-anchor="middle" fill="#B04A45">48%</text>
      <rect class="n-bl" x="610" y="96" width="50" height="104"/>
      <text class="fs" x="635" y="89" text-anchor="middle">74%</text>
      <text class="fs" x="335" y="218" text-anchor="middle">train scenes</text>
      <text class="fs" x="435" y="218" text-anchor="middle">new objects</text>
      <text class="fs" x="535" y="218" text-anchor="middle">new camera</text>
      <text class="fs" x="635" y="218" text-anchor="middle">distractors</text>
    </svg>
  </div>
  <figcaption><b>Figure 8. The average hides the failure (illustrative).</b> The same 72% policy works in training scenes and fails half the time when the camera moves. Report each condition, with spread over seeds, and count failure types (missed grasp, collision, timeout).</figcaption>
</figure>

<p>For the research process itself, from finding a gap to writing the paper, see the companion post, <a href="from-research-idea-to-first-ai-paper.html">How a Research Idea Becomes a Paper</a>.</p>
<p>For your next step, use the <a href="robotics-research-directions-2022-2026.html">survey of robotics conference trends</a> to compare research directions. If you want to specialize in learned dynamics or action generation, follow the <a href="robotics-and-world-action-models-reading-list.html">robotics and World-Action Models reading list</a>.</p>
</section>

<section id="ready">
<h2 data-toc="ready">What "ready" looks like</h2>

<p>Finishing this roadmap doesn't mean finishing seven textbooks. It means you can do four things:</p>

<div class="callout callout--check">
  <ul>
    <li>Read a VLA paper and follow both the model and the control loop.</li>
    <li>Build a manipulation task in simulation and debug it when it fails.</li>
    <li>Run multi-seed comparisons that hold up across test conditions.</li>
    <li>Point to a physical failure that current models don't handle, and explain why.</li>
  </ul>
</div>

<p>To start this week: read <i>Modern Robotics</i> Ch. 2–3, implement rotation matrices and transforms for a planar arm, and write a one-page explanation of $T_{so} = T_{sc} T_{co}$ as if for a friend. Then use this log at the start of every two-week block:</p>

<pre class="worksheet" id="roadmap-brief-template">STAGE / WEEKS     e.g. Stage 1, weeks 1–2: frames and rotations
READ              exact chapters
DERIVE            one equation to derive from memory
BUILD             a runnable script and a test that checks it
BREAK IT          an edge case to try (e.g. a straight arm)
TEACH             a one-page explanation or three slides
CONNECT           a recent paper that uses this idea</pre>
<button type="button" class="copy-btn-clean" data-copy="roadmap-brief-template" hidden>Copy log</button>
<span class="copy-status" role="status"></span>

<details class="worked">
  <summary>Example: a Stage 1 block that pays off in Stage 5</summary>
  <div class="worked-body">
    <p><b>Derive:</b> why applying a small motion on the left ($\Delta T \cdot T$, base frame) and on the right ($T \cdot \Delta T$, gripper frame) moves the hand differently once the gripper is rotated.<br>
    <b>Build:</b> a MuJoCo script that applies both and shows the difference.<br>
    <b>Connect:</b> robot datasets record end-effector deltas in different frames. Mixing them when fine-tuning a VLA quietly corrupts the action labels.</p>
  </div>
</details>
</section>

<section id="references">
<h2 data-toc="references">References</h2>
<ol class="refs-list">
  <li id="ref-1">K. M. Lynch and F. C. Park. <i>Modern Robotics: Mechanics, Planning, and Control</i>. Cambridge University Press, 2017.</li>
  <li id="ref-2">R. Tedrake. <i>Underactuated Robotics</i>. MIT course notes.</li>
  <li id="ref-3">R. Tedrake. <i>Robotic Manipulation: Perception, Planning, and Control</i>. MIT course notes.</li>
  <li id="ref-4">S. Thrun, W. Burgard, and D. Fox. <i>Probabilistic Robotics</i>. MIT Press, 2005.</li>
  <li id="ref-5">S. M. LaValle. <i>Planning Algorithms</i>. Cambridge University Press, 2006.</li>
  <li id="ref-6">R. S. Sutton and A. G. Barto. <i>Reinforcement Learning: An Introduction</i>, 2nd ed. MIT Press, 2018. With S. Levine, UC Berkeley CS 285.</li>
  <li id="ref-7">B. Siciliano and O. Khatib (Eds.). <i>Springer Handbook of Robotics</i>, 2nd ed. Springer, 2016. Use as a lookup, not a textbook.</li>
  <li id="ref-8">A. Brohan et al. “RT-1: Robotics Transformer for Real-World Control at Scale.” <i>RSS</i>, 2023.</li>
  <li id="ref-9">A. Brohan et al. “RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control.” <i>CoRL</i>, 2023.</li>
  <li id="ref-10">C. Chi et al. “Diffusion Policy: Visuomotor Policy Learning via Action Diffusion.” <i>RSS</i>, 2023.</li>
  <li id="ref-11">Octo Model Team. “Octo: An Open-Source Generalist Robot Policy.” <i>RSS</i>, 2024.</li>
  <li id="ref-12">M. J. Kim et al. “OpenVLA: An Open-Source Vision-Language-Action Model.” <i>CoRL</i>, 2024.</li>
  <li id="ref-13">K. Black et al. “π₀: A Vision-Language-Action Flow Model for General Robot Control.” Physical Intelligence, 2024.</li>
  <li id="ref-14">B. Liu et al. “LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning.” <i>NeurIPS Datasets and Benchmarks</i>, 2023.</li>
  <li id="ref-15">X. Li et al. “Evaluating Real-World Robot Manipulation Policies in Simulation.” <i>CoRL</i>, 2024.</li>
</ol>
</section>
</div>
