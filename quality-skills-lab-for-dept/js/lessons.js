/*
 * Lesson content for Quality Skills Lab.
 *
 * Each lesson has:
 *   id, module, title, minutes, body (HTML string), exercises (array)
 *
 * Exercise types (graded in js/grading.js):
 *   choice  - pick one option.          options[{text, why}], answer: index
 *   multi   - pick all that apply.      options[{text, correct, why}]
 *   sort    - put each item in a group. categories[], items[{text, cat, why}]
 *   order   - arrange in sequence.      items[{text, why}] listed in the CORRECT order
 *   numeric - type a number.            answer, tolerance, unit, why
 *
 * Written as a plain script (not an ES module) so index.html works when opened
 * straight from disk, and so Node can load it for the tests.
 */
var LESSONS = [
  /* ───────────────────────── Module 1: Root Cause Analysis ───────────────────────── */
  {
    id: "rca-problem",
    module: "Root Cause Analysis",
    title: "Describe the problem before you solve it",
    minutes: 10,
    body: `
<p>Most failed investigations go wrong in the first five minutes, because the team starts with a vague problem.
If the problem is fuzzy, every cause looks plausible, so people argue opinions instead of facts.</p>

<h3>What a good problem statement has</h3>
<ul>
  <li><strong>Specific:</strong> which product, which line, which defect.</li>
  <li><strong>Measurable:</strong> how many, what rate, since when.</li>
  <li><strong>Factual:</strong> only things you have observed or measured.</li>
  <li><strong>No cause, no blame, no solution.</strong> Those come later, and putting them in early locks you into a guess.</li>
</ul>

<h3>5W2H: the checklist behind it</h3>
<p><em>What</em> is wrong, <em>Where</em> was it seen, <em>When</em> did it start, <em>Who</em> found it (not who to blame),
<em>Why</em> it matters, <em>How</em> was it detected, <em>How many</em> are affected.</p>

<div class="example">
  <p><span class="tag bad">Weak</span> "Operators are careless with the housings."</p>
  <p><span class="tag good">Strong</span> "Since 3 Nov, 42 of 1,200 (3.5%) A-200 housings from Line 2 were rejected at final inspection for scratches over 0.5 mm on the front face. Line 1, same part, is at 0.2%."</p>
</div>

<h3>IS / IS NOT</h3>
<p>For each 5W2H question, also write where the problem <em>could</em> appear but <em>doesn't</em>.
Line 2 has it, Line 1 doesn't. Front face, not back. <strong>Why this works:</strong> the real cause must explain that difference,
so every IS / IS NOT pair crosses causes off your list for free.</p>
`,
    exercises: [
      {
        id: "rca-problem-1",
        type: "choice",
        prompt: "Which is the best problem statement?",
        options: [
          { text: "The paint line has quality problems again.", why: "Too vague: no product, no amount, no date. You can't tell when it's fixed." },
          { text: "The second-shift painter isn't following the work instruction, which is causing bubbles.", why: "It assumes a cause and blames a person before any investigation has happened." },
          { text: "Since 14 Oct, 310 of 5,000 (6.2%) blue door panels from Paint Booth B show bubbles over 1 mm at final inspection; Booth A is at 0.4%.", why: "Correct. Specific, measurable and factual, and it includes an IS / IS NOT comparison (Booth B vs. Booth A)." },
          { text: "We need to replace the spray guns in Booth B.", why: "That's a solution, not a problem. Jumping to it skips the investigation." }
        ],
        answer: 2
      },
      {
        id: "rca-problem-2",
        type: "sort",
        prompt: "You're drafting the problem statement for the scratched housings. Sort each note: keep it, or remove it?",
        categories: ["Fact: keep", "Assumption or blame: remove"],
        items: [
          { text: "42 housings rejected since 3 Nov", cat: 0, why: "Measured count with a date, which is exactly what a problem statement needs." },
          { text: "The new operator is probably rushing", cat: 1, why: "\"Probably\" signals a guess, and it blames a person. Test it later as a possible cause." },
          { text: "Scratches are on the front face only", cat: 0, why: "Observed fact, and a useful IS / IS NOT clue (front, not back)." },
          { text: "Supplier packaging must be bad", cat: 1, why: "An untested assumption about cause." },
          { text: "Line 1 runs the same part at a 0.2% reject rate", cat: 0, why: "A factual comparison that narrows the search to what's different about Line 2." },
          { text: "This always happens near the holidays", cat: 1, why: "An unsupported generalization. Without data it's just a feeling." },
          { text: "Parts are fine before deburring and scratched after it", cat: 0, why: "Observed fact that points to where in the process the defect is created." }
        ]
      }
    ]
  },
  {
    id: "rca-5whys",
    module: "Root Cause Analysis",
    title: "5 Whys: follow the chain to a fixable cause",
    minutes: 10,
    body: `
<p>Ask "Why?" about the problem, then ask "Why?" about the answer, and keep going.
Each answer must be something you could <strong>check</strong>, not a guess.</p>

<h3>When to stop</h3>
<p>Stop when you reach a cause that (1) is within your control and (2) would prevent the problem coming back if you removed it.
That's usually a <strong>process or system</strong> cause: a missing check, an unclear standard, a design gap.
"Five" is a rule of thumb, not a rule. Sometimes it's three whys, sometimes seven.</p>

<h3>Common mistakes</h3>
<ul>
  <li><strong>Stopping at "human error".</strong> People make mistakes in every process. The useful question is why the process <em>let</em> the mistake through.</li>
  <li><strong>Jumping steps.</strong> Each answer must lead directly to the next. If you can't explain the link, you skipped one.</li>
  <li><strong>Forcing one chain.</strong> Real problems often branch. Follow each branch separately.</li>
</ul>

<p><strong>Why it works:</strong> the first answer is usually a symptom. Fixing symptoms means the problem returns.
Each extra "why" moves you from <em>what happened</em> toward <em>what allowed it to happen</em>, which is the thing you can change permanently.</p>
`,
    exercises: [
      {
        id: "rca-5whys-1",
        type: "order",
        prompt: "Problem: 30 parts reached the customer without labels. Put the 5 Whys chain in order, starting from the problem.",
        items: [
          { text: "30 parts shipped to the customer without labels.", why: "The problem statement always starts the chain." },
          { text: "The label printer ran out of labels mid-batch, and parts kept moving.", why: "Why 1: the direct, observable cause." },
          { text: "The line doesn't stop when the printer reports a fault.", why: "Why 2: why running out of labels led to unlabeled parts." },
          { text: "The printer's fault signal isn't connected to the conveyor interlock.", why: "Why 3: the technical reason the line kept going." },
          { text: "Interlocks weren't in the requirements when the printer was installed.", why: "Why 4: how the gap got there." },
          { text: "The equipment install checklist has no step for fault interlocks.", why: "Why 5: a system cause. Fix the checklist and every future install is protected, not just this printer." }
        ]
      },
      {
        id: "rca-5whys-2",
        type: "choice",
        prompt: "Another team stops their chain at \"The operator didn't notice the printer was empty.\" Why is that a weak place to stop?",
        options: [
          { text: "It's human error. You can't reliably fix attention, so ask why the process depended on someone noticing.", why: "Correct. Retraining or \"be more careful\" fades. A system fix, like an interlock, works every time." },
          { text: "It's only the third why, and you must always reach five.", why: "Five is a guideline. Where you stop depends on reaching a fixable system cause, not on a count." },
          { text: "They should have stopped earlier, at \"the printer ran out\".", why: "That's even closer to the symptom. Refilling the printer doesn't stop it happening again." },
          { text: "It's a fine place to stop. Retrain the operator and close it.", why: "This is the classic trap. The next operator will hit the same gap." }
        ],
        answer: 0
      }
    ]
  },
  {
    id: "rca-fishbone",
    module: "Root Cause Analysis",
    title: "Fishbone diagrams: look wide before you dig deep",
    minutes: 10,
    body: `
<p>A <strong>fishbone</strong> (also called an <strong>Ishikawa</strong> or cause-and-effect diagram) puts the problem at the "head"
and lists possible causes along "bones" grouped into categories. The classic manufacturing set is the <strong>6Ms</strong>:</p>
<table class="ref">
  <tr><th>Category</th><th>Ask about</th></tr>
  <tr><td>People (Man)</td><td>Training, skill, fatigue, staffing</td></tr>
  <tr><td>Machine</td><td>Equipment condition, settings, maintenance</td></tr>
  <tr><td>Method</td><td>Work instructions, sequence, procedures</td></tr>
  <tr><td>Material</td><td>Raw materials, components, supplier lots</td></tr>
  <tr><td>Measurement</td><td>Gauges, calibration, inspection criteria</td></tr>
  <tr><td>Environment (Mother Nature)</td><td>Temperature, humidity, dust, lighting</td></tr>
</table>

<p><strong>Why use it:</strong> teams tend to fixate on the first cause someone mentions.
Going category by category forces the group to look broadly first, so the real cause is less likely to be missed.</p>

<h3>What a fishbone is not</h3>
<p>Everything on a fishbone is a <em>possible</em> cause. It's a brainstorm, not a verdict.
The normal workflow: fishbone to list candidates, pick the most likely few, use 5 Whys to dig into each, then <strong>verify with data</strong> (next lesson).</p>
`,
    exercises: [
      {
        id: "rca-fishbone-1",
        type: "sort",
        prompt: "Problem: bubbles in painted door panels. Put each possible cause on the right bone.",
        categories: ["People", "Machine", "Method", "Material", "Measurement", "Environment"],
        items: [
          { text: "Spray gun nozzle is partly clogged", cat: 1, why: "Equipment condition, so it's Machine." },
          { text: "Booth humidity goes above 70% on rainy days", cat: 5, why: "Surrounding conditions, so it's Environment." },
          { text: "New paint supplier's batch has higher viscosity", cat: 3, why: "An input to the process, so it's Material." },
          { text: "Second-shift painter wasn't trained on the new panel", cat: 0, why: "Skill and training, so it's People." },
          { text: "Work instruction doesn't specify the drying (flash-off) time", cat: 2, why: "How the job is defined, so it's Method." },
          { text: "Paint thickness gauge hasn't been calibrated in 14 months", cat: 4, why: "Whether you can trust your readings, so it's Measurement." },
          { text: "Compressed air has moisture in it (no air dryer fitted)", cat: 1, why: "Equipment design or condition, so it's Machine." }
        ]
      },
      {
        id: "rca-fishbone-2",
        type: "choice",
        prompt: "Your fishbone lists 23 possible causes. What should the team do next?",
        options: [
          { text: "Fix all 23, to be safe.", why: "Expensive and slow, and you'll never know which fix actually worked." },
          { text: "Vote on the most likely cause and implement a fix for it.", why: "Voting measures opinion, not evidence. A popular guess is still a guess." },
          { text: "Pick the most likely few, check each against the facts (IS / IS NOT), and test them with data.", why: "Correct. Narrow down with facts, then verify before you spend money on a fix." },
          { text: "Send the diagram to management and let them choose.", why: "Distance from the process doesn't make the choice better. Decisions should rest on data." }
        ],
        answer: 2
      }
    ]
  },
  {
    id: "rca-verify",
    module: "Root Cause Analysis",
    title: "Verify with data: Pareto and on/off testing",
    minutes: 12,
    body: `
<p>A root cause is a <strong>hypothesis</strong> until it's verified. Three ways to check:</p>

<h3>1. Pareto analysis: pick the right problem</h3>
<p>Count defects by type and sort them from biggest to smallest. Usually a few categories make up most of the total
(the "80/20 rule"). <strong>Why:</strong> it points your limited time at the problems that matter most.</p>

<table class="ref">
  <tr><th>Defect</th><th>Count</th></tr>
  <tr><td>Scratches</td><td>48</td></tr>
  <tr><td>Dents</td><td>30</td></tr>
  <tr><td>Wrong label</td><td>9</td></tr>
  <tr><td>Missing screw</td><td>7</td></tr>
  <tr><td>Cracks</td><td>4</td></tr>
  <tr><td>Other</td><td>2</td></tr>
  <tr><td><strong>Total</strong></td><td><strong>100</strong></td></tr>
</table>

<h3>2. Check against IS / IS NOT</h3>
<p>A true root cause explains <em>every</em> fact. If Booth A uses the same paint and has no bubbles,
"bad paint" can't be the whole story.</p>

<h3>3. Turn it on and off</h3>
<p>The strongest proof: remove the suspected cause and the problem disappears; put it back (only when that's safe and cheap)
and the problem returns. <strong>Why:</strong> a correlation can be coincidence, but being able to switch the problem on and off
shows cause and effect.</p>
`,
    exercises: [
      {
        id: "rca-verify-1",
        type: "numeric",
        prompt: "Using the Pareto table, what percentage of all defects do the top two categories make up?",
        answer: 78,
        tolerance: 0.5,
        unit: "%",
        why: "Scratches (48) + Dents (30) = 78 of 100 = 78%. Fixing just these two would remove most of the problem, so that's where to start."
      },
      {
        id: "rca-verify-2",
        type: "choice",
        prompt: "Booth B has bubbles; Booth A does not. Both use the same paint batch. Which hypothesis does this weaken most?",
        options: [
          { text: "The paint batch is causing the bubbles.", why: "Correct. If the paint were the cause, Booth A would have bubbles too. That's IS / IS NOT doing its job." },
          { text: "Booth B's spray gun is causing the bubbles.", why: "This fits the facts, because only Booth B has the problem and it has its own gun." },
          { text: "Booth B's air supply has moisture.", why: "This still fits, as long as Booth B has a separate air supply." },
          { text: "It doesn't weaken any of them.", why: "It does: a cause shared by both booths can't explain a problem in only one." }
        ],
        answer: 0
      },
      {
        id: "rca-verify-3",
        type: "choice",
        prompt: "The hypothesis is \"a clogged nozzle in Booth B causes the bubbles.\" Which evidence verifies it best?",
        options: [
          { text: "Everyone on the team strongly agrees.", why: "Agreement is not evidence." },
          { text: "After cleaning, bubbles drop from 6.2% to 0.5% for three days; refitting the old nozzle in a trial brings them back.", why: "Correct. That's on/off proof: remove the cause and the problem goes; restore it and the problem returns." },
          { text: "The nozzle looks dirty.", why: "Suggestive, but lots of nozzles look dirty and work fine." },
          { text: "The nozzle supplier says it's possible.", why: "Possible isn't proven. You need data from your own process." }
        ],
        answer: 1
      }
    ]
  },

  /* ───────────────────────── Module 2: CAPA ───────────────────────── */
  {
    id: "capa-types",
    module: "CAPA",
    title: "Correction vs. corrective vs. preventive action",
    minutes: 10,
    body: `
<p><strong>CAPA</strong> stands for <strong>Corrective And Preventive Action</strong>. Three terms get mixed up constantly,
and auditors notice:</p>
<table class="ref">
  <tr><th>Term</th><th>What it does</th><th>Example</th></tr>
  <tr><td><strong>Correction</strong></td><td>Fixes the bad parts or situation in front of you</td><td>Rework, scrap, sort, replace</td></tr>
  <tr><td><strong>Corrective action</strong></td><td>Removes the <em>cause</em> of a problem that <em>has happened</em>, so it doesn't happen again</td><td>Redesign the fixture that caused the scratches</td></tr>
  <tr><td><strong>Preventive action</strong></td><td>Removes the cause of a problem that <em>hasn't happened yet</em></td><td>Add a test after a risk review flags a likely failure</td></tr>
</table>

<p><strong>Why the difference matters:</strong> a correction alone means you'll be fixing the same parts next month.
Only corrective action stops the problem coming back.</p>

<h3>A note on ISO 9001</h3>
<p>ISO 9001:2015 requires corrective action (clause 10.2) but dropped the separate "preventive action" clause.
Prevention is now built into <strong>risk-based thinking</strong> (clause 6.1). Many companies, and medical device rules
(ISO 13485 and the FDA's quality system regulation), still use the full CAPA term, so you'll see it everywhere.</p>
`,
    exercises: [
      {
        id: "capa-types-1",
        type: "sort",
        prompt: "Classify each action.",
        categories: ["Correction", "Corrective action", "Preventive action"],
        items: [
          { text: "Rework the 42 scratched housings", cat: 0, why: "Fixes the parts in hand. The cause is untouched." },
          { text: "Redesign the deburr fixture after confirming it caused the scratches", cat: 1, why: "Removes the verified cause of a problem that happened." },
          { text: "Sort warehouse stock to find any more scratched parts", cat: 0, why: "Dealing with existing bad product, which is a correction (also called containment)." },
          { text: "A risk review flags that a new resin may crack in cold weather, so an incoming cold test is added before any failures", cat: 2, why: "No failure has happened. You're removing the cause of a potential one." },
          { text: "Replace the customer's scratched part", cat: 0, why: "Fixes this customer's immediate problem only." },
          { text: "After the missing-label escape, update the install checklist so every new printer gets a fault interlock", cat: 1, why: "Removes the system cause found by the investigation, so it can't recur." },
          { text: "Fit the improved fixture to Line 1 too, which uses the same design but hasn't had scratches yet", cat: 2, why: "Line 1 hasn't failed, so this prevents a potential problem there. Many companies call this a \"read-across\"." }
        ]
      }
    ]
  },
  {
    id: "capa-lifecycle",
    module: "CAPA",
    title: "The CAPA lifecycle and effectiveness checks",
    minutes: 12,
    body: `
<p>A CAPA is a tracked record that moves through set stages. Every company names them a little differently, but the flow is:</p>
<ol>
  <li><strong>Identify and log</strong> the issue (from a complaint, audit, nonconformance, or trend).</li>
  <li><strong>Evaluate the risk</strong> and decide whether it needs a full CAPA. Not every small issue does, and a risk-based decision keeps the system from drowning.</li>
  <li><strong>Contain and correct</strong> to protect the customer now.</li>
  <li><strong>Investigate the root cause</strong> using the tools from Module 1.</li>
  <li><strong>Plan actions</strong>, each with an owner and a due date.</li>
  <li><strong>Implement</strong> the actions.</li>
  <li><strong>Verify effectiveness</strong>: did the problem actually stop?</li>
  <li><strong>Close and share</strong> what was learned.</li>
</ol>

<h3>Implemented is not the same as effective</h3>
<p>"We retrained everyone" shows that you <em>did</em> something. It doesn't show the problem stopped.
An effectiveness check needs a <strong>measurable target</strong>, set <strong>before</strong> you start, over a
<strong>long enough period</strong> to be meaningful.</p>
<p><strong>Why this matters:</strong> CAPAs closed without effectiveness evidence are one of the most common audit findings,
because it's the step teams skip when they're busy.</p>
`,
    exercises: [
      {
        id: "capa-lifecycle-1",
        type: "order",
        prompt: "Put the CAPA stages in order.",
        items: [
          { text: "Identify and log the issue", why: "Nothing can be tracked until it's recorded." },
          { text: "Evaluate risk and decide if a CAPA is needed", why: "Decides how much effort the issue deserves." },
          { text: "Contain and correct", why: "Protect the customer before the slower investigation." },
          { text: "Investigate the root cause", why: "You must know the cause before choosing a fix." },
          { text: "Plan actions with owners and dates", why: "Turns the findings into accountable tasks." },
          { text: "Implement the actions", why: "Carry out the plan." },
          { text: "Verify effectiveness", why: "Confirm with data that the problem stopped." },
          { text: "Close and share lessons", why: "Only close once effectiveness is proven." }
        ]
      },
      {
        id: "capa-lifecycle-2",
        type: "choice",
        prompt: "Which is the best effectiveness criterion for the scratched-housings CAPA?",
        options: [
          { text: "All operators have completed retraining.", why: "That proves the action was implemented, not that it worked." },
          { text: "Scratch rejects on A-200 stay below 0.5% for three consecutive months, with no customer complaints for scratches.", why: "Correct. It's measurable, set in advance, covers a meaningful period, and checks the result the customer sees." },
          { text: "The team agrees the issue is resolved.", why: "An opinion, not evidence." },
          { text: "The work instruction has been updated.", why: "Again, that's implementation. The document changed, but did the defects stop?" }
        ],
        answer: 1
      }
    ]
  },

  /* ───────────────────────── Module 3: 8D ───────────────────────── */
  {
    id: "8d-overview",
    module: "8D Problem Solving",
    title: "The eight disciplines (D0 to D8)",
    minutes: 10,
    body: `
<p><strong>8D</strong> is a team-based problem-solving method that came out of Ford in the late 1980s and is now standard in
automotive and much of manufacturing. Customers often ask suppliers for an "8D report" after a complaint.</p>
<p>It packages everything from Modules 1 and 2 into one structure:</p>
<table class="ref">
  <tr><th>Step</th><th>Name</th><th>What happens</th></tr>
  <tr><td>D0</td><td>Prepare</td><td>Decide whether 8D is needed; take emergency response actions</td></tr>
  <tr><td>D1</td><td>Form the team</td><td>Cross-functional people with process knowledge, plus a leader</td></tr>
  <tr><td>D2</td><td>Describe the problem</td><td>5W2H and IS / IS NOT (Lesson 1)</td></tr>
  <tr><td>D3</td><td>Interim containment</td><td>Protect the customer while you investigate</td></tr>
  <tr><td>D4</td><td>Root cause</td><td>Find and verify the root cause <em>and</em> the escape point (Lessons 2–4)</td></tr>
  <tr><td>D5</td><td>Choose permanent corrective actions</td><td>Select fixes and prove they'll work</td></tr>
  <tr><td>D6</td><td>Implement and validate</td><td>Put the fixes in, confirm with data, remove containment</td></tr>
  <tr><td>D7</td><td>Prevent recurrence</td><td>Update systems, standards and similar products</td></tr>
  <tr><td>D8</td><td>Recognize the team</td><td>Close the 8D and thank the people who did the work</td></tr>
</table>
<p><strong>Why 8D is popular:</strong> the fixed structure stops teams skipping steps (especially containment and prevention),
and the customer gets a familiar report they can review.</p>
`,
    exercises: [
      {
        id: "8d-overview-1",
        type: "order",
        prompt: "Put these 8D activities in order, D0 first.",
        items: [
          { text: "Decide 8D is needed and take emergency actions", why: "D0: prepare." },
          { text: "Assemble a cross-functional team", why: "D1: the right people before the work starts." },
          { text: "Write the 5W2H and IS / IS NOT description", why: "D2: describe the problem." },
          { text: "Quarantine and sort suspect stock", why: "D3: interim containment protects the customer." },
          { text: "Identify and verify the root cause and escape point", why: "D4: root cause." },
          { text: "Select fixes and prove they will work", why: "D5: choose permanent corrective actions." },
          { text: "Implement the fixes and validate with production data", why: "D6: implement and validate." },
          { text: "Update the FMEA and design standards for similar parts", why: "D7: prevent recurrence across the system." },
          { text: "Close the 8D and recognize the team", why: "D8: recognition." }
        ]
      }
    ]
  },
  {
    id: "8d-containment",
    module: "8D Problem Solving",
    title: "D3 vs. D5/D6: contain first, then fix for good",
    minutes: 10,
    body: `
<p><strong>Containment (D3)</strong> protects the customer <em>now</em>, before you know the cause. It's temporary.
Think of every place a bad part could be: at the supplier, in your work-in-progress, in your warehouse, in transit,
and at the customer.</p>

<p><strong>Permanent corrective action (D5/D6)</strong> removes the root cause so you stop making bad parts.</p>

<h3>Rules of thumb</h3>
<ul>
  <li>Containment must be checked too. 100% visual inspection is rarely 100% effective, so confirm it's catching defects.</li>
  <li>Remove containment only <strong>after</strong> the permanent fix is in and data proves it works.</li>
</ul>
<p><strong>Why both are needed:</strong> containment alone costs money forever and still lets some defects through.
A permanent fix alone takes time, and meanwhile the customer keeps receiving bad parts.</p>
`,
    exercises: [
      {
        id: "8d-containment-1",
        type: "sort",
        prompt: "Is each action interim containment or a permanent corrective action?",
        categories: ["Interim containment (D3)", "Permanent corrective action (D5/D6)"],
        items: [
          { text: "100% visual inspection of housings before shipping", cat: 0, why: "Catches bad parts but doesn't stop them being made." },
          { text: "Quarantine suspect stock in the warehouse and in transit", cat: 0, why: "Stops existing bad parts reaching the customer." },
          { text: "Redesign the deburr fixture with soft nylon contact pads", cat: 1, why: "Removes the cause of the scratches." },
          { text: "Send a sorting team to the customer's site", cat: 0, why: "Protects the customer from parts already delivered." },
          { text: "Add an interlock that stops the conveyor when the printer faults", cat: 1, why: "Error-proofing that removes the cause of unlabeled parts." },
          { text: "Switch to a tougher resin grade, validated by impact testing", cat: 1, why: "A verified change that removes the cause of cracking." }
        ]
      },
      {
        id: "8d-containment-2",
        type: "choice",
        prompt: "When is it right to stop the 100% inspection?",
        options: [
          { text: "As soon as the root cause is identified.", why: "Knowing the cause isn't the same as having fixed it." },
          { text: "When the inspectors are needed elsewhere.", why: "Convenience isn't evidence. The customer would be exposed again." },
          { text: "After the permanent fix is in place and data over an agreed period shows it works (for example, the inspection finds zero defects).", why: "Correct. Containment stays until the fix is validated. Then it can safely come out." },
          { text: "Never. 100% inspection should be permanent.", why: "Permanent inspection is costly and unreliable. The goal is to stop making defects." }
        ],
        answer: 2
      }
    ]
  },
  {
    id: "8d-escape",
    module: "8D Problem Solving",
    title: "Two root causes: why it happened and why it escaped",
    minutes: 10,
    body: `
<p>In D4, 8D asks for <strong>two</strong> causes, and each needs its own fix:</p>
<ul>
  <li><strong>Occurrence root cause:</strong> why was the defect <em>made</em>?</li>
  <li><strong>Escape point:</strong> the earliest point in the process where the defect <em>should have been caught</em> but wasn't. Why did detection fail?</li>
</ul>
<p><strong>Why both:</strong> fix only the occurrence and your detection stays weak for the next problem.
Fix only detection and you keep making scrap, just catching it later.</p>

<h3>D7: prevent recurrence across the system</h3>
<p>D5/D6 fix <em>this</em> problem. D7 makes sure the <em>same kind</em> of problem can't appear elsewhere:</p>
<ul>
  <li>Update the <strong>PFMEA</strong> (process failure mode and effects analysis) and the <strong>control plan</strong>.</li>
  <li>Update design standards and checklists.</li>
  <li>Apply the fix to similar products and lines (read-across).</li>
  <li>Record lessons learned where future teams will find them.</li>
</ul>
`,
    exercises: [
      {
        id: "8d-escape-1",
        type: "sort",
        prompt: "Scratched housings again. Sort each finding.",
        categories: ["Occurrence root cause", "Escape point", "D7 systemic prevention"],
        items: [
          { text: "The deburr fixture has a sharp metal edge touching the front face", cat: 0, why: "This is what creates the scratch." },
          { text: "Final inspection lighting is too dim to see fine scratches", cat: 1, why: "Explains why the defect wasn't detected." },
          { text: "Inspection criteria don't define a scratch size limit", cat: 1, why: "Without a clear limit, inspectors can't reliably reject, so it's a detection failure." },
          { text: "Add a \"no metal contact on cosmetic surfaces\" rule to the fixture design standard", cat: 2, why: "Protects every future fixture, not just this one." },
          { text: "Add the new failure mode to the PFMEA for all cosmetic parts", cat: 2, why: "Spreads the learning to similar parts across the system." },
          { text: "Clamp pressure during deburring is set too high", cat: 0, why: "Another contributor to the scratch being made." }
        ]
      }
    ]
  },

  /* ───────────────────────── Module 4: ISO 9001 ───────────────────────── */
  {
    id: "iso-structure",
    module: "ISO 9001",
    title: "How ISO 9001 is organized",
    minutes: 12,
    body: `
<p><strong>ISO 9001</strong> is the international standard for a quality management system (QMS). Companies are certified to it by
independent certification bodies, with surveillance audits every year and full recertification every three years.
This course uses <strong>ISO 9001:2015</strong> (with its 2024 amendment about climate change). A revision is in progress,
so check which edition your clients use.</p>

<h3>The ten clauses</h3>
<p>Clauses 1–3 are introductory (scope, references, terms). The requirements are in clauses 4–10:</p>
<table class="ref">
  <tr><th>Clause</th><th>Topic</th></tr>
  <tr><td>4</td><td>Context of the organization</td></tr>
  <tr><td>5</td><td>Leadership</td></tr>
  <tr><td>6</td><td>Planning</td></tr>
  <tr><td>7</td><td>Support (resources, competence, documents)</td></tr>
  <tr><td>8</td><td>Operation (making the product or service)</td></tr>
  <tr><td>9</td><td>Performance evaluation</td></tr>
  <tr><td>10</td><td>Improvement</td></tr>
</table>

<h3>PDCA: the logic behind the order</h3>
<p>The clauses follow the <strong>Plan–Do–Check–Act</strong> cycle: <strong>Plan</strong> (6, informed by context in 4 and
driven by leadership in 5), <strong>Do</strong> (7 and 8), <strong>Check</strong> (9), <strong>Act</strong> (10).
<strong>Why it helps you:</strong> if you know what a clause is <em>for</em> in the cycle, you can usually guess what it requires.</p>

<p><strong>Reading tip:</strong> "shall" means a requirement; "should" is a recommendation. Auditors only raise findings against "shall".</p>
`,
    exercises: [
      {
        id: "iso-structure-1",
        type: "sort",
        prompt: "Place each clause in the PDCA cycle.",
        categories: ["Plan", "Do", "Check", "Act"],
        items: [
          { text: "6.2 Quality objectives", cat: 0, why: "Setting targets is planning." },
          { text: "6.1 Actions to address risks and opportunities", cat: 0, why: "Thinking ahead about what could go wrong is planning." },
          { text: "8.5 Production and service provision", cat: 1, why: "Actually making the product is Do." },
          { text: "7.2 Competence", cat: 1, why: "Clause 7 (Support) gives people the skills to do the work, so it sits in Do." },
          { text: "9.2 Internal audit", cat: 2, why: "Checking the system works as planned." },
          { text: "9.3 Management review", cat: 2, why: "Leaders review performance data, which is Check." },
          { text: "10.2 Nonconformity and corrective action", cat: 3, why: "Acting on problems is Act." },
          { text: "10.3 Continual improvement", cat: 3, why: "Making things better over time is Act." }
        ]
      }
    ]
  },
  {
    id: "iso-clauses",
    module: "ISO 9001",
    title: "The clauses you'll use most",
    minutes: 12,
    body: `
<p>Audit findings and customer requests quote clause numbers, so it pays to know the common ones by heart.</p>
<table class="ref">
  <tr><th>Clause</th><th>Requirement in plain words</th></tr>
  <tr><td>6.1</td><td>Identify risks and opportunities and plan actions for them</td></tr>
  <tr><td>6.3</td><td>Plan changes to the QMS itself in a controlled way</td></tr>
  <tr><td>7.1.5</td><td>Measuring equipment must be fit for use, which in practice means calibrated</td></tr>
  <tr><td>7.2</td><td>People must be competent, with evidence (training records)</td></tr>
  <tr><td>7.5</td><td>Documents and records must be controlled: right version, approved, available</td></tr>
  <tr><td>8.4</td><td>Control suppliers and anything you outsource</td></tr>
  <tr><td>8.5.6</td><td>Review and control changes to production</td></tr>
  <tr><td>8.7</td><td>Identify and control nonconforming outputs so they aren't used by mistake</td></tr>
  <tr><td>9.2</td><td>Run a planned internal audit program</td></tr>
  <tr><td>10.2</td><td>React to nonconformities, find the cause, take corrective action, check it worked</td></tr>
</table>
<p><strong>Why learn them:</strong> when you can say "this is a 7.5 issue," you speak the auditor's language,
and you know exactly which requirement your corrective action has to satisfy.</p>
`,
    exercises: [
      {
        id: "iso-clauses-1",
        type: "sort",
        prompt: "Which clause does each audit observation relate to?",
        categories: ["7.1.5", "7.2", "7.5", "8.4", "8.5.6", "8.7", "9.2", "10.2"],
        items: [
          { text: "The final inspection gauge is six months past its calibration due date", cat: 0, why: "Measuring equipment, so it's 7.1.5." },
          { text: "The press operator has no training record", cat: 1, why: "No evidence of competence, so it's 7.2." },
          { text: "The work instruction at the station is revision B; the current one is revision D", cat: 2, why: "An obsolete document in use, so it's 7.5 (documented information)." },
          { text: "A supplier changed its process and nobody evaluated it", cat: 3, why: "Control of externally provided processes, so it's 8.4." },
          { text: "The line layout changed with no review of the effect on the product", cat: 4, why: "An uncontrolled production change, so it's 8.5.6." },
          { text: "Scrapped parts were mixed into a bin with good parts", cat: 5, why: "Nonconforming output wasn't identified and segregated, so it's 8.7." },
          { text: "The audit program has skipped the warehouse for two years", cat: 6, why: "Internal audit coverage, so it's 9.2." },
          { text: "A corrective action was closed without any root cause analysis", cat: 7, why: "Corrective action must address the cause, so it's 10.2." }
        ]
      }
    ]
  },
  {
    id: "iso-findings",
    module: "ISO 9001",
    title: "Audit findings: major, minor, opportunity",
    minutes: 12,
    body: `
<p>A <strong>nonconformity</strong> means a requirement isn't being met. Auditors grade them, and the grade sets how urgently you must respond.</p>
<table class="ref">
  <tr><th>Grade</th><th>Meaning</th></tr>
  <tr><td><strong>Major</strong></td><td>A required process is missing or has broken down completely, or nonconforming product is likely to reach customers. Several minors on the same clause can add up to a major.</td></tr>
  <tr><td><strong>Minor</strong></td><td>The system exists and mostly works, but there's an isolated lapse.</td></tr>
  <tr><td><strong>Opportunity for improvement (OFI)</strong></td><td>No requirement is broken. It's a suggestion.</td></tr>
</table>
<p>Majors usually need a root cause and corrective action accepted by the auditor before a certificate is issued or kept.
Exact deadlines vary by certification body.</p>

<h3>A well-written finding has three parts</h3>
<ol>
  <li><strong>Requirement:</strong> what the standard or procedure says.</li>
  <li><strong>Evidence:</strong> what the auditor objectively saw.</li>
  <li><strong>Statement:</strong> how the evidence fails the requirement.</li>
</ol>
<p><strong>Why it matters to you:</strong> a vague finding leads to a vague corrective action. Whether you're writing findings or answering them, this structure tells you exactly what to fix.</p>
`,
    exercises: [
      {
        id: "iso-findings-1",
        type: "sort",
        prompt: "Grade each audit observation.",
        categories: ["Major", "Minor", "OFI"],
        items: [
          { text: "No internal audits have been done in the last 18 months", cat: 0, why: "A required process is missing entirely." },
          { text: "One of 40 sampled training records is missing a signature", cat: 1, why: "The system works; this is an isolated lapse." },
          { text: "The calibration system works; 1 of 120 gauges is two weeks overdue", cat: 1, why: "Isolated, and the system exists." },
          { text: "A CAPA process exists, but none of 12 sampled CAPAs had a root cause or effectiveness check", cat: 0, why: "The process exists on paper but has broken down completely. That's systemic." },
          { text: "Records meet requirements but are spread across three systems; combining them would save time", cat: 2, why: "No requirement is broken. It's an improvement idea." },
          { text: "Management review has never been held", cat: 0, why: "A required process is missing entirely." }
        ]
      },
      {
        id: "iso-findings-2",
        type: "choice",
        prompt: "Which finding is written best?",
        options: [
          { text: "Calibration is poor.", why: "No requirement, no evidence. The auditee can't tell what to fix." },
          { text: "ISO 9001 7.1.5 requires measuring equipment to be calibrated at set intervals. Caliper QC-114, used for final inspection on Line 2, was due for calibration on 1 Sep and was still in use on 12 Nov. Equipment is not being kept calibrated as required.", why: "Correct. It states the requirement, the objective evidence, and how the evidence fails the requirement." },
          { text: "The quality manager doesn't take calibration seriously.", why: "Opinion and blame, with no evidence." },
          { text: "You should buy calibration software.", why: "A solution, and it isn't the auditor's job to prescribe one." }
        ],
        answer: 1
      }
    ]
  },

  /* ───────────────────────── Module 5: Change Management ───────────────────────── */
  {
    id: "change-control",
    module: "Change Management",
    title: "Change control: no surprise changes",
    minutes: 10,
    body: `
<p>When you investigate a new problem, one of the first questions is <em>"What changed?"</em>
Uncontrolled changes are a leading source of new defects. <strong>Change control</strong> makes sure changes are reviewed before they happen.</p>
<p>ISO 9001 requires it in <strong>8.5.6</strong> (changes to production) and <strong>6.3</strong> (changes to the QMS).
In automotive, many changes also need customer approval first (through PPAP, the Production Part Approval Process).</p>

<h3>A typical change control flow</h3>
<ol>
  <li><strong>Request:</strong> what's changing and why.</li>
  <li><strong>Classify:</strong> how risky is it? Does the customer need to approve?</li>
  <li><strong>Assess impact:</strong> cross-functional review of everything it touches (next lesson).</li>
  <li><strong>Review and approve:</strong> often by a change control board.</li>
  <li><strong>Plan implementation:</strong> training, document updates, cut-in date, what to do with old stock.</li>
  <li><strong>Implement.</strong></li>
  <li><strong>Verify:</strong> first-article inspection and early production data.</li>
  <li><strong>Close and record:</strong> who approved it, what was done, the results.</li>
</ol>
<p><strong>Why the record matters:</strong> ISO 9001 8.5.6 explicitly requires documented information on the review results,
who authorized the change, and any actions. Months later, that record is what lets you answer "what changed?"</p>
`,
    exercises: [
      {
        id: "change-control-1",
        type: "order",
        prompt: "Put the change control steps in order.",
        items: [
          { text: "Submit a change request", why: "Every change starts by being written down." },
          { text: "Classify the change's risk and whether customer approval is needed", why: "Sets how much review it needs." },
          { text: "Cross-functional impact assessment", why: "Find everything the change touches before deciding." },
          { text: "Review and approve", why: "A decision based on the impact assessment." },
          { text: "Plan implementation: training, documents, cut-in date", why: "Prepare so the change goes in cleanly." },
          { text: "Implement the change", why: "Do it." },
          { text: "Verify with first-article inspection and production data", why: "Confirm the change worked and broke nothing." },
          { text: "Close and keep the record", why: "The record answers \"what changed?\" later." }
        ]
      }
    ]
  },
  {
    id: "change-impact",
    module: "Change Management",
    title: "Impact assessment: what else does this touch?",
    minutes: 10,
    body: `
<p>Most change failures don't come from the change itself. They come from something downstream nobody thought of:
a work instruction that wasn't updated, a customer who wasn't told, old stock that got mixed with new.</p>
<h3>An impact checklist</h3>
<ul>
  <li><strong>Design:</strong> drawings, specifications, material callouts</li>
  <li><strong>Process:</strong> PFMEA, control plan, work instructions</li>
  <li><strong>Validation:</strong> testing, first-article inspection, PPAP</li>
  <li><strong>Suppliers:</strong> approval and evaluation (ISO 9001 8.4)</li>
  <li><strong>Customers:</strong> notification or approval</li>
  <li><strong>Inspection:</strong> incoming, in-process and final checks</li>
  <li><strong>People:</strong> who needs training</li>
  <li><strong>Inventory:</strong> what happens to old stock</li>
  <li><strong>Equipment, software, regulatory, safety</strong></li>
</ul>
<p><strong>Why a checklist:</strong> people reviewing a change focus on what they know best. A checklist makes the
review cover everything, not just one person's specialty.</p>
<p><strong>The other half:</strong> don't pad the assessment. Listing items that aren't really affected wastes reviewers' time
and hides the ones that matter.</p>
`,
    exercises: [
      {
        id: "change-impact-1",
        type: "multi",
        prompt: "Change: \"Switch the A-200 housing to a cheaper resin from a new supplier. Same part geometry, same packaging.\" Which items must the impact assessment cover? Select all that apply.",
        options: [
          { text: "Material validation testing (strength, appearance)", correct: true, why: "A new material must be proven to meet the spec." },
          { text: "Approval of the new supplier", correct: true, why: "ISO 9001 8.4 requires suppliers to be evaluated and controlled." },
          { text: "Customer notification or approval", correct: true, why: "Customers often require approval of material or source changes before shipment (PPAP in automotive)." },
          { text: "PFMEA and control plan", correct: true, why: "New material can bring new failure modes, like the cold-cracking risk from Lesson 5." },
          { text: "What to do with existing resin stock", correct: true, why: "Without a plan, old and new material can get mixed, which ruins traceability." },
          { text: "Redesign the part geometry", correct: false, why: "The geometry isn't changing, so there's nothing to redesign." },
          { text: "Retrain the shipping team", correct: false, why: "Packaging and shipping are unchanged, so shipping isn't affected." },
          { text: "Recalibrate the final inspection gauges", correct: false, why: "The gauges measure dimensions, which aren't changing. Calibration continues on its normal schedule." }
        ]
      }
    ]
  },
  {
    id: "change-people",
    module: "Change Management",
    title: "The people side of change: ADKAR",
    minutes: 10,
    body: `
<p>Change control makes sure a change is <em>technically</em> sound. It doesn't make people <em>adopt</em> it.
A new CAPA system can be approved, installed and trained on, and still be ignored.</p>

<h3>ADKAR</h3>
<p>Prosci's ADKAR model says each person goes through five stages, in order:</p>
<table class="ref">
  <tr><th>Stage</th><th>The person can say…</th></tr>
  <tr><td><strong>A</strong>wareness</td><td>"I understand why this change is needed."</td></tr>
  <tr><td><strong>D</strong>esire</td><td>"I want to take part."</td></tr>
  <tr><td><strong>K</strong>nowledge</td><td>"I know how to do it."</td></tr>
  <tr><td><strong>A</strong>bility</td><td>"I can actually do it on the job."</td></tr>
  <tr><td><strong>R</strong>einforcement</td><td>"It's sticking, and I won't slide back."</td></tr>
</table>

<p><strong>Why it's useful:</strong> resistance is normal, but it isn't all the same. ADKAR helps you find <em>which</em> stage is missing,
so you apply the right fix. More training won't help someone who doesn't see why the change matters.</p>
<p>Another well-known model is Kotter's 8 steps, which focuses on leading change across a whole organization rather than person by person.</p>
`,
    exercises: [
      {
        id: "change-people-1",
        type: "sort",
        prompt: "A new CAPA software system is being rolled out. Which ADKAR stage is missing for each person?",
        categories: ["Awareness", "Desire", "Knowledge", "Ability", "Reinforcement"],
        items: [
          { text: "\"Nobody told us why we're switching.\"", cat: 0, why: "They don't know the reason, so Awareness is missing. Explain the why first." },
          { text: "\"I get why, but my spreadsheet works fine for me.\"", cat: 1, why: "They understand but don't want to, so Desire is missing. Show what's in it for them." },
          { text: "\"I'm keen, but I don't know how to log a containment action.\"", cat: 2, why: "Willing but untrained, so Knowledge is missing." },
          { text: "\"I did the training, but I freeze on the root cause screen without help.\"", cat: 3, why: "They know in theory but can't do it in practice yet, so Ability is missing. Coaching and practice help." },
          { text: "\"We used it for a month, then everyone drifted back to spreadsheets.\"", cat: 4, why: "It started but didn't stick, so Reinforcement is missing." }
        ]
      },
      {
        id: "change-people-2",
        type: "order",
        prompt: "Put the ADKAR stages in order.",
        items: [
          { text: "Awareness", why: "First, people need to know why." },
          { text: "Desire", why: "Then, they need to want to take part." },
          { text: "Knowledge", why: "Next, how to do it." },
          { text: "Ability", why: "Then, being able to do it for real." },
          { text: "Reinforcement", why: "Finally, making it stick." }
        ]
      }
    ]
  }
];

/* The capstone is built together in code, step by step, after the lessons. */
var CAPSTONE = {
  id: "capstone",
  module: "Capstone",
  title: "Build an 8D report builder together",
  steps: [
    { title: "Design the data model", detail: "Decide how an 8D report is stored: fields for D0–D8, team members, actions with owners and dates." },
    { title: "Build the D0–D8 form", detail: "One section per discipline, using what you learned in Module 3." },
    { title: "Save and load reports", detail: "Keep reports in the browser so work isn't lost on refresh." },
    { title: "Add a 5 Whys tool", detail: "An interactive chain inside D4 (Lesson 2)." },
    { title: "Add a fishbone tool", detail: "Group possible causes by the 6Ms (Lesson 3)." },
    { title: "Track CAPA actions", detail: "Owners, due dates, and a required effectiveness criterion (Lesson 6)." },
    { title: "Export a customer-ready report", detail: "A printable or PDF version a client could receive." },
    { title: "Write tests", detail: "Automated checks so the tool stays reliable as it grows." }
  ]
};

if (typeof module !== "undefined") module.exports = { LESSONS: LESSONS, CAPSTONE: CAPSTONE };
