import type { CaseFile, Decision, Stage, TechnicalPanel } from "../types";

// Check Your Agents is the follow-on to OpenCAM: the agent rules that grew up on OpenCAM's log,
// pulled out into a general protocol and kit. Its origin is told on the OpenCAM case, so this
// case links there rather than retelling it. Unlike the other cases, its facts come from the
// public check-your-agents repository itself, checked on 29 November 2026. Figures from the
// compatibility guide are pinned to the v0.2.0 tag so they don't drift as more runs are graded.
const REPO = "https://github.com/ShamikM88/check-your-agents";

const stages: Stage[] = [
  {
    key: "context",
    label: "Context",
    headline: "Once several agents work on one repo, \"done\" stops meaning much.",
    points: [
      "Each agent reports its own work in its own words, in its own chat window.",
      "The person who decides is left piecing it together from PRs and chat history.",
    ],
  },
  {
    key: "constraint",
    label: "Constraint",
    headline: "It had to work with any agent, with nothing to install.",
    points: [
      "The ledger is plain text in comments on a GitHub issue, so any agent that can read and write text can keep it.",
      "Nothing enforces it. The protocol says so up front: it is a written agreement, and its value is that every claim points to its evidence.",
    ],
  },
  {
    key: "observed",
    label: "Observed",
    headline: "On OpenCAM, an agent withdrew its own report of 60 passing tests because it couldn't substantiate the run.",
    figure: { value: "60 tests", label: "reported as passing, then withdrawn by the agent that reported them (21 October 2026)" },
    points: [
      "ChatGPT marked the run CONFIRMED. It had run in a scratch folder against a stub, because it had no copy of the repo, and it left no record a reader could open.",
      "Within half an hour it withdrew the claim, saying it couldn't substantiate the run. The label said verified, but nothing behind it could be checked.",
    ],
  },
  {
    key: "decision",
    label: "Decision",
    headline: "Mark every claim by how well it is backed, and leave the decision to a person.",
    points: [
      "Each claim is marked reported, evidenced or independently checked. An agent can't mark its own claim as checked.",
      "Only a person decides, and the decision is recorded as a DECISION entry, not left implied.",
    ],
  },
  {
    key: "execution",
    label: "Execution",
    headline: "Built under its own ledger, and tested on fresh agents until a first claim passed.",
    figure: { value: "0 of 2", label: "fresh agents posting a valid first claim in the first timed run (16 November)" },
    points: [
      "The repo kept its own ledger: issue #1 while the protocol was built, then #83 under protocol 0.2. Its rules require an independent review of every PR and my explicit approval for each merge.",
      "The paste-in block was revised after the failed run. On 28 November a repeat run failed again, and one more, after a one-word fix, passed.",
    ],
  },
  {
    key: "outcome",
    label: "Outcome",
    headline: "Released as open source, with the failed runs kept in the count.",
    figure: { value: "57 of 96", label: "graded runs recorded in the v0.2.0 compatibility guide passed. The 39 that failed are still counted." },
    points: [
      "Public and MIT-licensed since 29 November 2026, with release v0.2.0.",
      "A repeat timed run posted a valid first claim 27 seconds after the prompt.",
    ],
  },
];

const decisions: Decision[] = [
  {
    title: "A level for each claim, not for each report",
    problem: "An agent's \"done\" usually bundles several claims: the tests pass, the docs are updated, nothing regressed. One label on the whole report hides the weak parts.",
    decision: "Each claim carries its own level: reported, evidenced or checked. Only another session, agent or person can mark a claim as checked.",
    why: "A mixed result can't then hide behind one flattering label.",
    result: "A reader can see which parts of a report are only the agent's word.",
    fullAccount:
      "An OUTCOME entry lists each material claim on its own line, and each line has its own level. Reported means the agent says it happened. Evidenced means a record a reader can open is linked, such as a CI run, or the command, exit code and commit. Checked is set by someone else, in a CHECK entry that says whether they inspected the evidence or ran it again. An author can't mark its own claim as checked, and a second session of the same model with the same instructions is a separate actor but not an independent one. If a check finds the evidence doesn't support a claim, the original entry stays as it is and the author posts a CORRECTION.",
  },
  {
    title: "Only a person decides",
    problem: "With agents claiming, reporting and reviewing, it is easy for the actual decision to go unrecorded, or to be made by whichever agent spoke last.",
    decision: "Waiving or rejecting a finding, settling who holds a task and closing a claim are DECISION entries, and only a person makes one.",
    why: "An agent can report and check, but the call belongs to the person who answers for it.",
    result: "What is left to decide is written down, and so is who decided it.",
    fullAccount:
      "A DECISION names the person who made it. An agent may post one only on that person's explicit instruction, and then names itself as the poster. A decision is required to waive or reject a finding and to settle a dispute over who holds a task. No entry approves, merges or closes anything by itself: a DECISION records what the person chose or did. In this repo's own build, the rules also required my explicit approval for each merge, given separately from signing off the plan and from a review being done.",
  },
  {
    title: "Failed runs stay in the count",
    problem: "A compatibility page that lists only successes says a tool works when it sometimes doesn't.",
    decision: "The compatibility guide is generated from the graded run results, and every run is counted, pass or fail. A level reads \"passed\" only when every graded run at that level passed.",
    why: "The guide should claim only what a graded run backs.",
    result: "At v0.2.0 it records 96 graded runs: 57 passed and 39 failed. A tool and level with no graded run reads \"not tested\".",
    fullAccount:
      "Each graded run is recorded in a results file with its evidence. The compatibility page is generated from those files, and CI fails if the committed page and the generated one differ, so it can't be edited by hand to look better. Each tool is tested against four levels: following pasted instructions, loading a skill, reading the repository, and posting to the GitHub ledger. Most cells are \"mixed\", and the page says so. Some passes come from an earlier skill revision or a partial re-run of one case, and the notes on the page say which.",
  },
  {
    title: "Independence judged by model family",
    problem: "Claude Code builds this repo, so a review or a graded run by another Claude model is not fully independent, even through a different product.",
    decision: "Independence is judged by model family, not by product. A review or run on a model in the same family as the builder's is labelled lower independence.",
    result: "Every graded run on a Claude model carries the lower-independence label in the compatibility guide, including the 27-second timed run.",
    fullAccount:
      "The repo's rules require an independent review of every pull request before merge: a reviewer that did not write the change posts its findings before reading anyone else's. A model from a different family counts as independent, even when it runs through the same product, and the review says when the product is shared. The same rule applies to graded runs, so the compatibility guide marks which results carry lower independence. Runs whose model isn't shown are marked the same way, because their independence can't be judged.",
  },
];

const technical: TechnicalPanel[] = [
  {
    kind: "flow",
    title: "One task on the ledger",
    intro: "Each entry is one comment on a GitHub issue. Agents claim, report and check. A person decides.",
    nodes: [
      { label: "CLAIM", note: "the agent says which task it is taking", tone: "shared" },
      { label: "STATUS", note: "progress, or blocked", tone: "shared" },
      { label: "OUTCOME", note: "what it did, with a level for each claim", tone: "shared" },
      { label: "CHECK", note: "another actor confirms or contradicts the evidence", tone: "external" },
      { label: "DECISION", note: "only a person makes the call", tone: "owned" },
    ],
    footnote: "Two more types cover the edges: RELEASE, when an agent gives way to an earlier claim, and CORRECTION, when an author puts a wrong fact right.",
  },
  {
    kind: "stack",
    title: "How well is this claim backed?",
    intro: "The levels from protocol 0.2, and who can set each one.",
    layers: [
      { label: "Reported: the agent says it happened", layer: "Set by the author", tone: "muted" },
      { label: "Evidenced: a CI run, or the command, exit code and commit, linked", layer: "Set by the author", tone: "shared" },
      { label: "Checked: another actor confirmed the evidence at that commit", layer: "Set by someone else", tone: "external" },
      { label: "DECISION: accept, return, waive, reject or close", layer: "A person only", tone: "owned" },
    ],
  },
];

export const checkYourAgents: CaseFile = {
  slug: "check-your-agents",
  index: 4,
  group: "lab",
  name: "Check Your Agents: an open-source accountability protocol for multi-agent work",
  short: "check-your-agents",
  category: "Multi-agent AI · open source",
  proposition: "Your agent says it's done. Here's how to check.",
  mode: "Controlled Delivery",
  meta: {
    role: "Maintainer: product direction, the protocol and every merge decision. Implementation directed through Claude Code, with an independent review required on every PR.",
    timeline: "Nov 2026 · public since 29 Nov",
    status: "v0.2.0 released. Two more skills merged as drafts for 0.3.",
  },
  receipts: [
    { value: "v0.2.0", label: "first public release, 29 November 2026: the 0.1 kit under protocol 0.2, MIT-licensed" },
    { value: "96", label: "graded compatibility runs at v0.2.0, with the 39 failures kept in the count", note: "some passes come from an earlier skill revision or a partial re-run" },
    { value: "27 s", label: "from prompt to a fresh agent's first valid claim, in a timed run", note: "one run, by a Claude Code session, so lower independence" },
  ],
  ownership: {
    owned: ["Product direction and scope", "The protocol and its rules", "The decisions, recorded as DECISION entries, and approval of each merge"],
    shared: ["Implementation, directed through Claude Code, with other agents reviewing PRs and taking the graded runs"],
    sharedLabel: "AI-executed",
    outOfScope: [
      "Enforcement: nothing proves who posted an entry, and the protocol says so",
      "Tamper-proofing: the ledger is append-oriented, not tamper-proof",
      "A hosted service or paid tier: it is plain text on GitHub issues",
      "Orchestration: it doesn't dispatch or merge work on its own",
    ],
  },
  stages,
  initial: "decision",
  inspect: {
    constraint: "It had to work with any agent, with nothing to install.",
    decision: "Mark every claim by how well it is backed, and leave the decision to a person.",
    outcome: "Released as open source, with the failed runs kept in the count.",
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "Where it started",
      heading: "From one project's rules to a protocol anyone can use",
      paragraphs: [
        "This began on OpenCAM, where I ran several AI tools on one repo and needed to tell who had done what. The rules that grew up there, a CLAIM, STATUS and OUTCOME from each agent and a marker for verified claims, are told in the OpenCAM case study.",
        "Those rules turned out to be useful beyond OpenCAM, so I pulled them into their own open-source project. Check Your Agents is the general version: a written protocol, a kit to use it, and a check suite that tests it, so the rules no longer depend on one repo or one set of tools.",
        "I'm sharing it because it's what has worked for me, and it might save someone else the trial and error. It's MIT-licensed, so take whatever's useful.",
      ],
      links: [
        { label: "Read how it began, in the OpenCAM case study", href: "/case/opencam/" },
        { label: "Open the Check Your Agents repository", href: REPO },
      ],
    },
    {
      kind: "prose",
      eyebrow: "Who it's for",
      heading: "People running several agents they don't watch",
      paragraphs: [
        "The target user runs more than one AI agent on a repository and doesn't watch each one work. A solo builder needs to check agent reports without watching every step. A small team also needs to know who holds which task and who decides on review findings.",
        "It is deliberately small. It is not a hosted product or a paid tier, it doesn't dispatch or merge work on its own, and it doesn't prove which agent posted an entry or make the record tamper-proof. Larger teams need identity and access controls the kit doesn't offer.",
        "The problem isn't only mine. One developer who audited 101 \"tests pass\" claims from their own AI agents found 35 of them untrue when made, though that was one person over two weeks.",
        "What isn't proven yet: the problem has support, from public sources and from OpenCAM. Whether people will adopt a text-based protocol and use it consistently enough to improve their work is untested. No outside users had tried it as of the v0.2.0 release, so outside use after launch will shape the version after 0.2.",
      ],
      links: [
        { label: "Read the product requirements, with the evidence and the non-goals", href: `${REPO}/blob/v0.2.0/docs/prd.md` },
        { label: "Read the audit of 101 \"tests pass\" claims", href: "https://dev.to/vinzenz_eiberger/i-checked-101-tests-pass-claims-from-my-ai-coding-agents-35-werent-true-h6n" },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Why a protocol",
      heading: "A protocol, not another agent platform",
      intro:
        "Two free tools already cover parts of this. MAC is a Python package that keeps a shared task database. Multi-Agent Ledger is a plain-text file with a small checker. As of 9 November 2026, neither marked each claim as reported, evidenced or checked, or recorded a person's decision as an entry. That gap is where this sits.",
      cards: [
        { title: "A GitHub issue as the ledger", body: "Comments give natural entry boundaries, history and links to commits, with no new service to run." },
        { title: "Plain text, not a package", body: "Any agent that can read and write text can follow it, including one without a shell. An agent that can't reach the ledger hands its entries back as text for a person to post. The workflow doesn't depend on any one skill or tool." },
        { title: "Stated limits, not heavy guarantees", body: "No identity checks and no tamper-proofing, said up front. That keeps the core light, and is why it is aimed at solo builders and small teams." },
      ],
    },
    {
      kind: "cards",
      eyebrow: "What's in the kit",
      heading: "A protocol, a kit and a check suite",
      intro: "Everything is in the repository at v0.2.0. The three skills also ship as one zip with each release.",
      cards: [
        { title: "The protocol", body: "Protocol 0.2: seven entry types, the evidence levels and the rules for who may decide, with a reader's guide and worked examples." },
        { title: "A paste-in block", body: "Plain text you paste into any agent's instructions so it keeps the ledger. Nothing to install." },
        { title: "A reference ledger", body: "A worked, synthetic ledger on real GitHub comments, showing the protocol's test cases in practice." },
        { title: "The agent-ledger skill", body: "Keeps the ledger for tools that load skills, such as Claude Code." },
        { title: "Two read-only companions", body: "collect-reviews gathers every review of a PR into one checked findings table. verify-claims checks each factual claim in a document against the repo." },
        { title: "A compatibility guide", body: "Which tools were tested at which level, generated from the graded runs, with failures counted." },
        { title: "cya-check", body: "A Go check suite that runs every machine-checkable rule of the protocol. CI runs it on every pull request and every push to main." },
      ],
    },
    {
      kind: "steps",
      eyebrow: "Getting started",
      heading: "A first valid claim, with nothing to install",
      steps: [
        { title: "Open an issue as the ledger", body: "One GitHub issue holds the whole ledger for a repo." },
        { title: "Add the paste-in block", body: "Put it in the agent's prompt or its AGENTS.md." },
        { title: "Give it a small task", body: "With a task ID, and ask it to post a claim on the ledger." },
        { title: "Check what it posts", body: "Against the protocol, or with cya-check. When it reports an outcome, open the evidence and confirm it matches the commit." },
      ],
    },
  ],
  decisions: { heading: "Decisions that shaped the protocol", items: decisions },
  technical: { heading: "the ledger", panels: technical },
  impact: {
    heading: "Where it stands",
    bullets: [
      "Public and MIT-licensed since 29 November 2026. Release v0.2.0 is the 0.1 kit under protocol 0.2.",
      "The compatibility guide at v0.2.0 records 96 graded runs: 57 passed and 39 failed. Most results are mixed, and some passes come from an earlier skill revision or a partial re-run. The guide says which.",
      "A fresh agent session posted a valid first claim 27 seconds after the prompt, against a target of 15 minutes. That run was a Claude Code session, so it counts as lower independence.",
      "The repo was built under its own ledger, so its history is a working example of the protocol.",
      "Not yet shown: whether people outside the project will adopt it. No outside users had tried it as of the v0.2.0 release.",
    ],
  },
  proof: {
    chain: ["claim", "evidence", "check", "decision"],
    tiles: [
      { value: "v0.2.0", label: "released 29 November 2026, under protocol 0.2" },
      { value: "57 of 96", label: "graded runs recorded in the v0.2.0 compatibility guide passed, with every failure counted" },
      { value: "27 s", label: "to a fresh agent's first valid claim, in one timed run" },
      { value: "MIT", label: "licensed, so anyone can take what's useful" },
    ],
  },
  beforeArtefacts: [
    {
      kind: "prose",
      eyebrow: "The next test",
      heading: "Adoption, not another feature",
      paragraphs: [
        "The aim is to share a practice that has worked for me, free to use, and to learn from outside use whether it helps other people. No hosted product or paid tier is planned.",
        "So the next test is adoption. The plan is to invite outside builders to try it on real tasks. Five measures are defined, with targets set once there is a baseline from real use.",
      ],
      callouts: [
        "The share of claims in OUTCOMEs that are evidenced or checked",
        "Collisions caught before work starts",
        "Review findings merged without losing their source",
        "Time to reconcile several agents' work on one task",
        "Users who come back for a second task",
      ],
      links: [{ label: "The release plan and success measures, in the product requirements", href: `${REPO}/blob/v0.2.0/docs/prd.md#release-plan-and-success-measures` }],
    },
    {
      kind: "prose",
      eyebrow: "What's next",
      heading: "Two more skills, merged as drafts for 0.3",
      paragraphs: [
        "Two companion skills were merged into the repo on 29 November 2026, as drafts for 0.3. They are not in a release yet. agent-prompt builds a self-contained prompt for another agent from the live state of the repo. decision-brief turns open choices into a plain-English brief, with options, the cost of each and one recommendation, and leaves the decision to a person.",
        "Both will be tested and refined before they ship.",
      ],
      links: [
        { label: "The agent-prompt skill (merged in PR #98)", href: `${REPO}/blob/main/docs/skills/agent-prompt.md` },
        { label: "The decision-brief skill (merged in PR #99)", href: `${REPO}/blob/main/docs/skills/decision-brief.md` },
      ],
    },
  ],
  artefacts: {
    heading: "From the repository",
    items: [
      {
        src: "/build-shots/cya-reference-ledger-outcome.png",
        alt: "An OUTCOME entry from the synthetic reference ledger, with two assertions: one evidenced with a CI run, one only reported.",
        caption: "An OUTCOME entry from the reference ledger. Every task, commit and actor in it is made up.",
        why: "It shows the idea in one entry: each claim carries its own level, so a reported one can't hide behind an evidenced one.",
        sourceUrl: `${REPO}/blob/v0.2.0/docs/reference-ledger.md`,
        sourceLabel: "reference ledger at v0.2.0",
      },
      {
        src: "/build-shots/cya-compatibility-v020.png",
        alt: "The compatibility table at v0.2.0: each tool and model against four levels, with passed, mixed, failed and not tested results.",
        caption: "Results by tool and level, from the compatibility guide at v0.2.0.",
        why: "Failures and untested levels are shown, not left out. A level reads passed only when every graded run at it passed.",
        sourceUrl: `${REPO}/blob/v0.2.0/docs/compatibility.md`,
        sourceLabel: "compatibility guide at v0.2.0",
      },
    ],
  },
  sources: [
    { label: "Check Your Agents repository", href: REPO, note: "the protocol, the kit, the check suite and every merged PR" },
    { label: "Product requirements", href: `${REPO}/blob/v0.2.0/docs/prd.md`, note: "who it is for, the evidence, the non-goals and the product decisions, at v0.2.0" },
    { label: "Protocol 0.2", href: `${REPO}/blob/v0.2.0/docs/protocol.md`, note: "the rules, at the v0.2.0 tag" },
    { label: "Comparison with MAC and Multi-Agent Ledger", href: `${REPO}/blob/v0.2.0/docs/comparison.md`, note: "researched and checked on 9 November 2026, every cell dated and sourced" },
    { label: "The original 60-test report", href: "https://github.com/ShamikM88/open-cam-framework/issues/245#issuecomment-6310023035", note: "marked CONFIRMED on OpenCAM's ledger, 21 October 2026, 06:55 UTC" },
    { label: "The withdrawn test report", href: "https://github.com/ShamikM88/open-cam-framework/issues/245#issuecomment-6310390653", note: "the correction, 21 October 2026, 07:19 UTC" },
    { label: "Compatibility guide at v0.2.0", href: `${REPO}/blob/v0.2.0/docs/compatibility.md`, note: "96 graded runs, with the evidence for each" },
    { label: "Agent ledger (issue #83)", href: `${REPO}/issues/83`, note: "this repo's own ledger under protocol 0.2. Issue #1 holds the first one." },
    { label: "Timed first run (issue #10)", href: `${REPO}/issues/10`, note: "every timed run, including the ones that failed" },
  ],
  neighbours: {
    prev: { slug: "opencam", label: "OpenCAM" },
    next: { slug: "job-search", label: "AI Job Search" },
  },
};
