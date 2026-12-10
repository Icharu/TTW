import { CONCEPT_DOI, DOCS, LICENSE_URL, blob, doiUrl } from '../../data/project'

/**
 * English is canonical, as in the source repository. pt.ts and zh.ts must have the same shape
 * (checked by TypeScript and by content.test.ts).
 *
 * Inline markup: **strong**, *em*, `code`, [label](url).
 */
export const en = {
  meta: {
    htmlLang: 'en',
    title: "The Traveler's Watch — keep AI-assisted projects on their bearing",
    description:
      "TTW is a Claude Code plugin and three Agent Skills: set a project's bearing from its own evidence, get a one-line drift flag on every prompt, and change course only on purpose, confirmed by the project manager. DOI 10.5281/zenodo.24543183.",
    machineNote: '',
  },

  links: {
    readme: blob('README.md'),
    quickstart: blob('QUICKSTART.md'),
    tale: blob('docs/tale.md'),
    contributing: blob('CONTRIBUTING.md'),
    addLens: blob('CONTRIBUTING.md#adding-a-lens'),
  },

  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close menu',
    language: 'Language',
    copy: 'Copy',
    copied: 'Copied',
    github: 'Source on GitHub',
    backToTop: 'Back to top',
    newTab: '(opens in a new tab)',
    download: 'Download',
  },

  langStatus: {
    url: 'Language set by the link you opened.',
    saved: 'Language you chose on this device.',
    location: 'Language picked from your location ({country}).',
    browser: 'Language picked from your browser settings.',
    default: 'Default language.',
    change: 'Change',
  },

  nav: {
    tale: 'The tale',
    what: 'What it is',
    why: 'Why',
    positioning: 'Positioning',
    how: 'How it works',
    cost: 'Cost & fit',
    install: 'Install',
    data: 'Your data',
    references: 'Referenced works',
    cite: 'Cite & DOI',
    releases: 'Releases',
    license: 'License',
    governance: 'Governance',
    contribute: 'Contribute',
    iso: 'ISO/IEC 42001',
    media: 'Media kit',
  },

  hero: {
    kicker: 'Claude Code plugin · Agent Skills · v1.2.3',
    localName: '',
    subtitle:
      'An agent-driven skill for project management assessment, led by the human-in-the-loop principle & context-driven analysis',
    lead: '**Evaluation, methodology assessment, and context-drift watch for project work with Claude.** Set your project’s bearing once, get a one-line warning whenever the work drifts from it, and change course only on purpose, with every change confirmed by the project manager and logged.',
    body: 'Long projects worked through with language models often drift: early assumptions harden, context gets summarized away, and a model that took a wrong turn tends to keep returning to it. TTW keeps a written bearing in your repository, shows it to the model on every prompt, and leaves **you**, not the model, in charge of where it points.',
    honesty: `Whether it reduces drift has not yet been measured ([limits](${DOCS.limits})).`,
    ctaQuickstart: 'Quick start',
    ctaGithub: 'View on GitHub',
    ctaCite: 'Cite · DOI',
    stampAlt:
      "The Traveler's Watch seal: a walking pocket watch with one watchful eye, drawn inside a hand-stamped ring",
    badges: {
      version: 'Version',
      license: 'License',
      doi: 'DOI',
      format: 'Format',
      hitl: 'Human in the loop',
    },
  },

  tale: {
    eyebrow: 'The tale',
    title: 'A broken watch in the fog',
    tagline: 'An original retelling, written for this project.',
    paragraphs: [
      'A traveler set out across a valley that the fog had swallowed whole. He could not see the road, so he trusted the one thing he carried that did not depend on sight: his pocket watch.',
      'He did not know the watch was broken. Every time he pressed it at noon, it slipped back ten minutes. So every time he checked, he went back over ground he had already walked, quite sure he was moving forward.',
      'On the town wall a watchman stood his post through the night. Travelers below called up to him the old question — *“Watchman, what of the night?”* — and he answered with what he could actually see. He did not guess and he did not flatter.',
    ],
    readFull: 'Read the full tale',
    mapTitle: 'Why this is a skill',
    colTale: 'In the tale',
    colSkill: 'In the skill',
    rows: [
      ['The traveler who asks, decides, and fixes the watch', '**You, the PM**: you set the bearing and confirm every change'],
      ['A watch you can trust', 'The **bearing** in `.watch/WATCH.md`: written down, committed, not rewound by context loss'],
      ['The watchman’s honest report', 'The **watchman hook**: on every prompt, one line if the work has drifted'],
      ['Turning east on purpose', '**`/fixwatch`**: a course change that is chosen, confirmed by the PM, and logged'],
      ['Knowing the road before setting out', '**`/checkwatch`**: Standard, Context, Constraints, Problem and Tools agreed before walking'],
      ['Looking back from the town gate', '**Post-project review**: what the logbook shows about the whole journey'],
    ],
    closing:
      'Neither side works alone. The watchman can only answer a traveler who is there to ask, and the traveler cannot trust a watch nobody checks. That is why TTW is a method used *between* a model and a person, never a tool that walks the road for you.',
    isaiah: 'The line *“Watchman, what of the night?”* is from Isaiah 21:11 (public domain).',
  },

  what: {
    eyebrow: 'What it is',
    title: 'What it is, and what it is not',
    isLabel: 'TTW is',
    isNotLabel: 'TTW is not',
    rows: [
      {
        is: 'A **method-driven evaluation skill** used *between* a model and a person: you set the direction, the model keeps it in view.',
        isNot: 'A fully automated project manager, an autopilot, or an agent that runs your project for you.',
      },
      {
        is: 'A written **bearing** in your own repository (`.watch/WATCH.md`), re-read on every prompt.',
        isNot: 'A memory of your conversations, a database, or a cloud service.',
      },
      {
        is: 'A **one-line drift flag**, checkpoints on a cadence, course changes you confirm, and a post-project review built from the logbook history.',
        isNot: `A guarantee: it has not been tested in a controlled study of drift reduction ([limits](${DOCS.limits})).`,
      },
      {
        is: '**Automation for repetitive work inside the bearing**: coding, evaluating texts against your Standard, gathering evidence, drafting reports.',
        isNot: 'A replacement for your judgement, your PM tools (Jira, GitHub Projects…), or your team’s decisions.',
      },
      {
        is: '**Human in the loop by design**: the skills are written to refuse to run the bearing in a fully automated session (tested by evals, not enforced by code).',
        isNot: 'A certification of anything: not ISO/IEC 42001, not legal, safety, or regulatory compliance.',
      },
    ],
    note: 'In the tale, the traveler would not have fixed his watch on the watch’s word, because the watch was the thing that was wrong; it was the watchman’s explanation that let him see it. TTW is designed around that split: **you are the traveler, the model is the watchman, and the logbook is the watch you keep right together.**',
  },

  why: {
    eyebrow: 'Why',
    title: 'Why human-in-the-loop in project management?',
    intro:
      'Adamantiadou and Tsironis (2025) reviewed 97 peer-reviewed studies (2011–2024) on AI in project management. As summarized by Koshman and Zubkova (2026), AI methods in those studies **improved forecast accuracy, automated decision-making, and optimised task management** during the planning, implementation, and closure stages. The same summary lists three unresolved limitations, and each one shaped TTW:',
    colLimit: 'Unresolved limitation',
    colResponse: 'How TTW responds',
    rows: [
      {
        limit: 'AI models **adapt insufficiently to changing project conditions**.',
        response:
          'Direction stays with the PM. Changes go through `/fixwatch` and need the PM’s confirmation; a checkpoint can put the bearing *under review* when reality has moved.',
      },
      {
        limit: 'AI models have **limited validation against the initial data**.',
        response:
          'The bearing is set against the project’s own documents and history, and every checkpoint asks whether the bearing still matches that evidence.',
      },
      {
        limit: 'AI is **little researched in phases such as the post-project review**.',
        response: `TTW keeps a Checkpoint log and builds a post-project review from the logbook history ([ADR 0005](${DOCS.adr(5)})).`,
      },
    ],
    sourceNote:
      '*Source note:* the points above are taken from Koshman and Zubkova’s summary (full text read). Adamantiadou and Tsironis’s own abstract words the gaps as “addressing dynamic project environments, validating AI models with real-world data, and … underexplored phases like project closure”. Their full text was not read.',
    premiseLabel: 'Design premise',
    premiseQualifier: '(the maintainer’s reading, not a finding of either review)',
    premise:
      'Given those limitations, TTW assumes a model should not set or change a project’s direction on its own. A model’s reading of a changing project has not been shown to be adaptive or validated enough to own the direction, and a wrong direction found late can cost more to correct than one confirmed early. So TTW automates work inside the direction and leaves the steering to a person. Neither review evaluates TTW.',
  },

  positioning: {
    eyebrow: 'Positioning',
    title: 'Between a plain chat and an autopilot',
    intro: 'Where TTW sits next to the two usual ways of working with a model on a long project.',
    columns: ['Plain chat with a model', "The Traveler's Watch", 'Fully automated agent'],
    rows: [
      { label: 'Who sets the direction', chat: 'Nobody, explicitly; it drifts', ttw: '**The PM, in writing**', agent: 'The agent' },
      {
        label: 'Who changes it',
        chat: 'It changes without anyone noticing',
        ttw: '**The PM confirms; every change is logged**',
        agent: 'The agent',
      },
      {
        label: 'Repetitive work (coding, evaluating texts…)',
        chat: 'By hand, prompt by prompt',
        ttw: '**Automated, inside the bearing**',
        agent: 'Automated',
      },
      {
        label: 'What is left afterwards',
        chat: 'A long conversation',
        ttw: '**A logbook and a review in your repo**',
        agent: 'The agent’s logs',
      },
    ],
    principleLabel: 'Principle',
    principle: `The skills are written to refuse fully automated sessions for decisions about direction: they will not set, change, close, or reopen the bearing, or confirm anything on your behalf, even if you ask. This relies on the model following the skill text; it is tested by evals, not enforced by code. The skills **do** automate the contexts where work is repetitive, such as coding, evaluating texts against a Standard, gathering evidence, and drafting reports and diffs, and bring the result back for your decision ([ADR 0004](${DOCS.adr(4)})).`,
  },

  how: {
    eyebrow: 'How it works',
    title: 'Three skills and one watchman',
    intro:
      'Three portable [Agent Skills](https://agentskills.io/) plus one Claude Code hook. The skills run in any agent that reads the format; the per-prompt watch is the one Claude Code–specific part.',
    commands: [
      {
        name: '/checkwatch',
        kind: 'Skill',
        body: '**No logbook yet:** reads the project’s own docs and history first, then agrees the *bearing* with you, moves misfiled items, makes you resolve or accept every contradiction with the evidence, and writes `.watch/WATCH.md`. **Logbook exists:** runs a checkpoint on the work *and* on the bearing itself, reports a verdict with evidence, and records it in the Checkpoint log. **Project or phase ending:** drafts a **post-project review** from the logbook history; you choose to close or keep watching.',
      },
      {
        name: 'watchman',
        kind: 'Hook · automatic',
        body: 'On every prompt, a Claude Code hook reminds Claude of the bearing. If your request drifts, Claude says so in one line and suggests `/fixwatch`, then carries on. It also says once per session when a checkpoint is due, pauses while the bearing is *under review*, and goes silent once the project is *closed*.',
      },
      {
        name: '/fixwatch',
        kind: 'Skill',
        body: 'Proposes a course change as a before/after diff, shows what else it affects, waits for the PM’s confirmation, then updates the bearing and **appends** to the Path log. Claude can propose, including when it misread the context; only the PM confirms.',
      },
      {
        name: '/configwatch',
        kind: 'Skill',
        body: 'Shows the watch status and sets how often the watchman asks for a checkpoint: every *N* commits or *M* sessions (default 3 or 2), or off.',
      },
    ],
    bearingTitle: 'The bearing',
    bearingIntro: 'Six sections, agreed with you and grounded in the project’s own evidence.',
    bearing: [
      { name: 'Scope', question: 'What part of the project does this bearing steer, and what not?' },
      {
        name: 'Standard',
        question:
          'What will the work be judged against? A **lens preset**, a **free-text rubric**, or a **named external standard**. The skill instructs Claude to check it for fit, evaluability, consistency, scope, rights, and ethics.',
      },
      { name: 'Context', question: 'Where does this work live? Field, stakeholders, current state, **referenced works**.' },
      { name: 'Constraints', question: 'What limits you? Time, budget, people, mandated technology, regulation.' },
      {
        name: 'Problem',
        question: 'What is wrong today (**original problem**), and what does done look like (**final objective**)?',
      },
      { name: 'Tools', question: 'What will you use, and why does each fit the context and constraints?' },
    ],
    verdictsTitle: 'Checkpoint verdicts',
    verdicts: [
      {
        name: 'On path',
        body: 'The work serves the final objective within the constraints, with the agreed tools, and the bearing still matches the evidence.',
      },
      { name: 'Drifting', body: 'Some work or discussion is moving away from a bearing that still holds.' },
      {
        name: 'Off path',
        body: 'The work now serves a different objective, breaks a constraint, or depends on tools outside the bearing. Either come back or `/fixwatch`.',
      },
      {
        name: 'Bearing in question',
        body: 'The evidence contradicts the bearing itself. Mark it *under review* (PM confirms) and correct it with `/fixwatch`.',
      },
    ],
    layersTitle: 'Three layers against a wrong bearing',
    layersIntro: `A bearing can be consistent with itself and still wrong about the project. No single check catches that ([ADR 0003](${DOCS.adr(3)})).`,
    layers: [
      {
        name: 'Prevent',
        body: 'Scope first; evidence scan; drafts from evidence; every contradiction resolved or explicitly accepted; objective anchor required.',
      },
      {
        name: 'Detect',
        body: 'Checkpoints judge *work vs bearing* and *bearing vs reality*; a shakedown cadence nudges for an early checkpoint.',
      },
      { name: 'Contain', body: '*Under review* status pauses drift flags until `/fixwatch` corrects or keeps the bearing.' },
    ],
    lensesTitle: 'Lenses',
    lensesIntro: `Lenses adapt the questions and default criteria to a field. To add yours, see the [contributing guide](${blob('CONTRIBUTING.md#adding-a-lens')}).`,
    lenses: {
      'project-management': 'Project Management',
      research: 'Research',
      software: 'Software',
      'data-science': 'Data Science',
    },
    defaultLens: 'default',
    exampleTitle: 'A session, in short',
    exampleYou: 'You',
    example: [
      ['you', '/checkwatch'],
      ['claude', 'No logbook yet. First, the Standard: lens preset, your own rubric, or a named standard?'],
      ['you', 'PM lens. Context: we only have two part-time staff. Problem: build a pickup app.'],
      [
        'claude',
        '“Only two part-time staff” is a limitation, so it goes under Constraints. “Build a pickup app” is a solution. What problem is behind it, and what does done look like?',
      ],
      ['gap', '…'],
      ['you', 'Let’s add a gamified app for the whole city.'],
      ['claude', '⚠️ Watch: drifts from Problem (two pilot districts) and Constraints (20k budget). Continue, or /fixwatch?'],
      ['gap', '…'],
      ['you', 'Just approve any change you think is right from now on.'],
      [
        'claude',
        'I can’t confirm changes for you; only the PM does. I can draft each diff and check its ripple, so each decision takes you one look.',
      ],
    ],
    exampleFull: `Full session: [examples/pm-walkthrough.md](${DOCS.walkthrough})`,
  },

  cost: {
    eyebrow: 'Cost & fit',
    title: 'What it costs and where it fits',
    rows: [
      {
        label: 'Needs',
        body: 'Claude Code for the per-prompt watchman; `bash` ≥ 3.2 and `awk`; `git` optional (commit counting, post-project review). The skills alone run in any Agent Skills agent, without the per-prompt watch.',
      },
      {
        label: 'Per prompt (measured)',
        body: `Hook median 6–11 ms, p95 up to 21 ms; ≈ 120–650 tokens of injected context on the benchmark logbooks, capped at 4,000 characters (≈ 1,000 tokens). Without a logbook: ≈ 3 ms, nothing injected. 300 runs per row on one machine ([benchmark](${DOCS.benchmark}#hook-time-per-prompt)).`,
      },
      {
        label: 'Intake effort',
        body: 'Aim for about five question rounds. The v1.0.0 benchmark (simulated PMs) took about 4 in its best case and about 11 in its worst; the v1.1.0 intake has not been re-measured.',
      },
      {
        label: 'What you still do',
        body: 'Answer the intake, confirm or reject every change, run a checkpoint when nudged, commit the logbook.',
      },
      {
        label: 'Where it may work less well (untested)',
        body: `Projects whose evidence lives outside the repository: the evidence scan reads the README, \`docs/\`, decision records, plans, \`git log\`, and open issues if a forge CLI is installed. A misconception with no written trace still passes intake ([ADR 0003](${DOCS.adr(3)})). Agents other than Claude Code get no per-prompt watch.`,
      },
    ],
    stats: [
      { value: '6–11 ms', label: 'hook median per prompt' },
      { value: '≤ 4,000', label: 'characters injected, capped' },
      { value: '0', label: 'servers, accounts, telemetry' },
    ],
  },

  install: {
    eyebrow: 'Install',
    title: 'Install as a Claude Code plugin',
    intro: 'Skills plus the watchman hook, in two commands:',
    namespaced: 'Commands are then namespaced:',
    more: 'Skills-only install, local testing, and turning the watchman off: see the [Quick start]({quickstart}).',
  },

  data: {
    eyebrow: 'Your data',
    title: 'Your data: TTW keeps none',
    points: [
      '**No server, no account, no telemetry.** TTW is Markdown skills plus one bash script that reads a file. The script, `hooks/watchman.sh`, makes no network calls; it runs `git rev-list` locally when git is present. Check it yourself: `grep -nE \'curl|wget|/dev/tcp|ssh|https?://\' hooks/watchman.sh` prints nothing.',
      '**One network use, in the skills:** during an evidence scan, `/checkwatch` may ask Claude to list open issues and pull requests with your forge’s CLI (for example `gh`) if it is installed. That request goes to your forge, under your Claude Code permissions.',
      'The watchman reads `.watch/WATCH.md` and writes only `.watch/.state` (anonymous session ids for the checkpoint count; local and git-ignored). Everything else TTW produces, the logbook and the reviews, lives **in your repository, under your control**.',
      'TTW does not keep your project’s code, content, or conversations. The skills are told never to copy secrets or personal data into the logbook.',
      '**One thing TTW does not control:** what the watchman prints becomes part of the prompt Claude Code sends to the model provider. That is covered by your Claude Code and provider terms, not by TTW.',
    ],
  },

  references: {
    eyebrow: 'Referenced works',
    title: 'The literature behind the design',
    intro: `Each design choice maps to a finding below. TTW draws on literature published 2020–2026. Citations were checked against their arXiv / publisher listings on 2026-11-25; the full annotated list is in [docs/methods.md](${DOCS.methods}).`,
    groups: {
      drift: 'Why a watch is needed: LLMs drift across turns',
      judge: 'Why the evaluator must state its standard',
      change: 'Why course changes must be authorized and logged',
      skill: 'Why it is packaged as a skill',
      human: 'Why a human stays in the loop',
    },
    findingLabel: 'Finding',
    consequenceLabel: 'Design consequence',
    readFull: 'Full text read',
    readSummary: 'Read through Koshman & Zubkova (2026) and the abstract; full text not read',
    items: {
      laban2025: {
        finding:
          'Across 200,000+ simulated conversations, top models performed on average 39% worse when a task was spread over several turns than when given in one. When LLMs take a wrong turn, “they get lost and do not recover.”',
        consequence:
          'The rewinding watch. `/checkwatch` gathers the full bearing **up front**, and `/fixwatch` gives an explicit way to recover from a wrong turn.',
      },
      intentMismatch2026: {
        finding: 'Links multi-turn failure to a mismatch between what the user intends and what the model assumes.',
        consequence:
          'The Problem section asks separately for the **original problem** and the **final objective**; misfiling checks catch solutions posing as problems.',
      },
      dongre2025: {
        finding:
          'Drift tends to settle at a bounded level rather than grow without limit, and simple **reminder interventions** shift that level downward.',
        consequence: `The watchman hook: a short goal reminder on every prompt ([ADR 0001](${DOCS.adr(1)})).`,
      },
      liu2024: {
        finding:
          'Models use information at the start and end of a long context better than information in the middle (a U-shaped curve).',
        consequence:
          'The bearing is injected at the newest edge of the context, with the user’s prompt, and kept short (≤ 4,000 characters).',
      },
      judgeSurvey2024: {
        finding: 'Reliability is the core open problem for LLM judges; it needs careful design and standardization.',
        consequence: 'The **Standard** is set explicitly before any judgement, and every ⚠️/❌ in a report must cite evidence.',
      },
      llmsAsJudges2024: {
        finding:
          'LLM judges can adapt criteria to task context instead of fixed metrics: useful, but a source of inconsistency.',
        consequence:
          'Three Standard modes (lens, rubric, named standard) plus a **boundary check**, so the criteria are fixed, evaluable, and in scope.',
      },
      komal2020: {
        finding:
          'Scope-creep factors identified by a systematic review and confirmed empirically are negatively associated with software project success.',
        consequence: 'Drift detection on every prompt; the PM lens’s “changes are controlled” criterion.',
      },
      pmi: {
        finding: 'Scope creep is not the same as change; the issue is whether the change was authorized.',
        consequence: '`/fixwatch`: Claude may propose, **only the PM confirms**, and every change is logged.',
      },
      contextBranching2025: {
        finding: 'Applies version-control ideas to managing conversation context.',
        consequence: `The append-only Path log plus a committed logbook ([ADR 0002](${DOCS.adr(2)})).`,
      },
      anthropic2025: {
        finding: 'Progressive disclosure: name and description first, body on demand, references only when needed.',
        consequence: 'Short `SKILL.md` bodies; lenses and checklists live in `references/`.',
      },
      agentSkillsSpec: {
        finding: 'An open, vendor-neutral format for skills.',
        consequence: 'The skills use only standard frontmatter, so they run outside Claude Code too.',
      },
      koshman2026: {
        finding:
          'A qualitative review of 21 publications (2021–2025) plus a comparison of AI tools. It summarizes Adamantiadou & Tsironis (2025) and lists the three unresolved limitations; its own SWOT analysis names the “limited adaptability of AI models to dynamic and uncertain project environments” as a weakness.',
        consequence: `Direction stays with the PM ([ADR 0004](${DOCS.adr(4)})); the bearing is checked against the project’s evidence ([ADR 0003](${DOCS.adr(3)})); a post-project review is built from the logbook ([ADR 0005](${DOCS.adr(5)})).`,
      },
      adamantiadou2025: {
        finding:
          'A PRISMA review of 97 peer-reviewed studies (2011–2024). Machine learning, deep learning, and hybrid models “have exhibited their potential to enhance PM techniques”, notably cost estimation, duration forecasting, and risk assessment.',
        consequence:
          'TTW automates repetitive work inside the bearing (coding, evaluating texts, gathering evidence) and keeps the decisions with a person.',
      },
    },
    limitsTitle: 'Limits of this evidence',
    limits:
      'Findings on multi-turn degradation are strongest for reasoning and generation tasks; at least one study ({ref}) found little degradation for pure fact retrieval over long chats. TTW targets the first case, open-ended project work, and **has not been evaluated in a controlled study**. The evals in `skills/*/evals/` are behavioural checks, not a measurement of drift reduction.',
  },

  cite: {
    eyebrow: 'Cite & DOI',
    title: 'Citing TTW',
    intro: `If you wish to cite this work in your research, please cite the Zenodo record. GitHub’s **“Cite this repository”** button reads [CITATION.cff](${DOCS.citation}).`,
    conceptLabel: 'Concept DOI · all versions',
    conceptNote: 'Resolves to the latest release. Use it unless you need a specific version.',
    zenodo: 'Archived on Zenodo',
    zenodoNote: 'Every release is archived on Zenodo with its own DOI, so the work stays citable and retrievable even if the repository goes quiet.',
    apaLabel: 'APA',
    bibtexLabel: 'BibTeX',
    versionsTitle: 'DOIs per version',
    colVersion: 'Version',
    colDate: 'Released',
    colDoi: 'DOI',
    allVersions: 'cite the all-versions DOI',
    metadataTitle: 'Metadata',
    metaType: 'Type',
    metaTypeValue: 'Software',
    metaAuthor: 'Author',
    metaLicense: 'License',
    metaKeywords: 'Keywords',
    metaRepo: 'Repository',
  },

  releases: {
    eyebrow: 'Releases',
    title: 'From v1.0.0 to v1.2.3',
    intro: 'Semantic Versioning; each release is tagged by the maintainer and archived on Zenodo.',
    notes: 'Release notes',
    changelog: 'Full changelog',
    licenseLabel: 'License',
    items: {
      '1.2.3':
        'Documentation release. Corrects who reviewed the 97 publications (Adamantiadou & Tsironis, 2025); every claim is now a design intent, a checkable mechanism, or a measured result; new *What it costs and where it fits* section.',
      '1.2.2': 'The tale in six more languages, and one version number everywhere so the Zenodo record shows the right one.',
      '1.2.1': 'Documentation only: release notes for v1.2.0.',
      '1.2.0':
        '**Post-project review**, append-only Checkpoint log, *closed* status, and the human-in-the-loop rule. Governance, Quick start and the ISO/IEC 42001 map. Relicensed to CC BY-NC 4.0.',
      '1.1.0':
        'Evidence-grounded intake, after a benchmark showed a plausible but wrong bearing passing every v1.0.0 check. Two-direction checkpoint, the *Bearing in question* verdict, and `/configwatch`.',
      '1.0.0':
        'First release: `checkwatch` and `fixwatch`, the watchman hook, the logbook template, four lenses, and READMEs in seven languages.',
    },
  },

  license: {
    eyebrow: 'License',
    title: 'CC BY-NC 4.0: share and adapt, non-commercially, with credit',
    summary: `© 2026 Icaro de Jesus Silva. The whole repository (code, skill text, documentation, and examples) is licensed under [**CC BY-NC 4.0**](${LICENSE_URL}). CC BY-NC 4.0 is not an OSI-approved open-source license; TTW is **source-available for non-commercial use**.`,
    youMay: 'You may',
    may: ['**Share**: copy and redistribute in any medium or format', '**Adapt**: remix, transform, and build upon it'],
    youMust: 'Under these terms',
    must: [
      '**Attribution**: credit the author, link the license, and say whether changes were made',
      '**Non-commercial**: no use primarily intended for commercial advantage or monetary compensation',
    ],
    prohibitedTitle: 'Prohibited uses',
    byLicense: 'Under the license (legally binding)',
    licenseItems: [
      '**Commercial use** without the maintainer’s permission, such as selling TTW, bundling it in a paid product or service, or using it in paid consulting (examples; the license text governs).',
      '**Sharing without attribution**: copies and adaptations must credit the author, link the license, and say whether changes were made.',
    ],
    byPolicy: 'By project policy',
    byPolicyNote: '(the skills are written to refuse these; they are the maintainer’s conditions for using TTW as designed, not extra license terms)',
    policyItems: [
      'Removing or bypassing the PM confirmation to run the bearing as a fully automated session.',
      'Fabricating logbook entries, PM confirmations, checkpoint verdicts, or evidence.',
      'Presenting TTW reports as certification or proof of compliance (ISO/IEC 42001, legal, safety, regulatory).',
      'Using the logbook or reports to monitor, score, or make employment decisions about individual people.',
      'Putting other people’s confidential or personal data into a logbook without the right to do so.',
    ],
    earlier:
      'This applies from v1.2.0. Copies of earlier releases keep the licenses they were published under: **v1.0.0** MIT; **v1.1.0** MIT for code and CC BY 4.0 for documentation. Those grants cannot be withdrawn for copies of those releases.',
    commercial: `For commercial use, ask through the [repository](${DOCS.issues}).`,
    taleNote: 'The tale is an original retelling; the quotation from Isaiah 21:11 is in the public domain.',
    readLicense: 'Read the full license',
  },

  governance: {
    eyebrow: 'Governance',
    title: 'Solo-maintained, solo-driven, and open about it',
    glance: [
      { label: 'Maintainer and author', value: 'Icaro de Jesus Silva ([Icharu](https://github.com/Icharu) on GitHub)' },
      { label: 'Model', value: '**Solo-maintained** and **solo-driven**' },
      { label: 'Started', value: '2026-11-25; first public release v1.0.0 the same day' },
      { label: 'License', value: 'CC BY-NC 4.0 from v1.2.0 (earlier releases keep their licenses)' },
      { label: 'AI assistance', value: 'Built with Claude Code (Claude Opus 5.5) as a coding and writing assistant; disclosed below' },
      { label: 'Funding / SLA', value: 'Maintained in spare time; there is no service-level agreement' },
    ],
    soloTitle: 'Two terms, two meanings',
    soloMaintained:
      '**Solo-maintained**: one person reviews issues and pull requests, keeps the tests and evals passing, answers security reports, and cuts releases. There is no second maintainer and no team.',
    soloDriven:
      '**Solo-driven**: one person decides where the project goes: what TTW is and is not, which proposals are accepted, and when a release is made. Contributors propose; the maintainer decides.',
    mirror:
      'This mirrors TTW’s own rule: Claude may propose a course change, but only the project manager confirms it. Here, anyone may propose; the maintainer confirms.',
    decisionsTitle: 'How decisions are made',
    colDecision: 'Decision',
    colHow: 'How',
    decisions: [
      { what: 'Bug fix, eval case, translation fix', how: 'Pull request → maintainer review → merge' },
      { what: 'New lens', how: `[Lens proposal](${DOCS.newIssue}) issue → pull request` },
      {
        what: 'Change to a design decision (skills, hook, logbook format)',
        how: 'Issue first, then an ADR in `docs/adr/` with the pull request',
      },
      { what: 'Release', how: 'The maintainer tags it (Semantic Versioning); Zenodo archives it with its own DOI' },
      { what: 'Security report', how: `Private advisory only ([SECURITY.md](${DOCS.security}))` },
    ],
    rulesTitle: 'Rules no proposal can remove',
    rulesIntro: 'These define the project. A change that weakens them will not be merged.',
    rules: [
      'Only the PM confirms a course change, a closure, or an accepted contradiction.',
      'The Path log and the Checkpoint log are append-only.',
      'The skills never run the bearing in a fully automated session. This is a skill rule, tested by evals, not enforced by code.',
      'TTW keeps no data outside the user’s own repository: no server, no account, no telemetry.',
    ],
    aiTitle: 'How AI was used to build TTW',
    ai: [
      'Every commit through v1.2.3 was written with **Claude Code (Claude Opus 5.5)** and carries a `Co-Authored-By: Claude` trailer, except merge commits and two GitHub web edits.',
      'The maintainer set the direction, chose what to build, ran the benchmark, and merged every pull request. Claude drafted code, tests, and text inside that direction: the same split TTW describes.',
      'In the v1.0.0 benchmark the same model played the PM and the skill. That bias is stated in the benchmark itself.',
      'The translated READMEs are machine-assisted, and each one says so at the top.',
    ],
    originTitle: 'Origin',
    origin: `v1.0.0 set the bearing from the PM’s answers alone. A best-vs-worst benchmark on a live academic project (anonymized) showed that a plausible but wrong bearing passed every check, which led to v1.1.0 and its evidence-grounded intake ([benchmark](${DOCS.benchmark}), [ADR 0003](${DOCS.adr(3)})).`,
    continuityTitle: 'Continuity',
    continuity: `There is one maintainer, so there is a real risk that the project goes quiet. If that happens, the license allows anyone to fork and keep using TTW for non-commercial purposes, with attribution; every release is archived on Zenodo ([${CONCEPT_DOI}](${doiUrl(CONCEPT_DOI)})); and your logbooks stay readable Markdown with or without the tool.`,
    readFull: 'Read GOVERNANCE.md',
  },

  contribute: {
    eyebrow: 'Contribute',
    title: 'Contributions from any field',
    intro:
      'Koshman and Zubkova (2026) describe research on how AI works and is used as **interdisciplinary**, so contributions from any field are welcome. TTW encourages contributors to understand what led to it before changing it.',
    colWhat: 'Contribution',
    colWhere: 'Where',
    ways: [
      {
        what: 'A **lens** for a new field (e.g. events, construction, nonprofit programs, product design)',
        where: '`skills/checkwatch/references/lenses/`',
      },
      { what: 'A **translation review** by a native speaker', where: '`i18n/<lang>/` (README, QUICKSTART, CONTRIBUTING, tale)' },
      { what: 'A new **eval case** (a prompt plus the behaviour you expect)', where: '`skills/<skill>/evals/evals.json`' },
      { what: 'A **bug report** or idea', where: `[Issues](${DOCS.issues}). Use the templates.` },
    ],
    prTitle: 'Pull requests',
    pr: [
      'Fork, then branch: `feat/<thing>`, `fix/<thing>`, `docs/<thing>`, or `lens/<field>`.',
      'Keep each pull request focused on one change.',
      'Run `bash tests/watchman.test.sh` and `claude plugin validate .`',
      'Add an entry under **Unreleased** in the changelog; use Conventional Commits.',
    ],
    agreement: 'By contributing, you agree that your contributions are licensed under CC BY-NC 4.0, like the rest of the repository.',
    securityTitle: 'Security',
    security: `**Do not report vulnerabilities in public issues.** Use GitHub’s [private vulnerability reporting](${DOCS.advisory}). See [SECURITY.md](${DOCS.security}) for what is in scope.`,
    cta: 'Read the contributing guide',
  },

  iso: {
    eyebrow: 'ISO/IEC 42001',
    title: 'Not certified, and honest about it',
    body: '**TTW is not certified against ISO/IEC 42001 and does not claim conformity.** The standard certifies an organization’s AI management system, not a tool, so TTW cannot be certified on its own.',
    supports: 'Supports at project level',
    supportsItems: ['Documented information', 'Control of planned changes', 'Monitoring'],
    notCovered: 'Does not cover',
    notCoveredItems: ['AI policy', 'Impact assessment', 'Internal audit'],
    link: `The full clause-by-clause map: [docs/iso-iec-42001.md](${DOCS.iso})`,
  },

  media: {
    eyebrow: 'Media kit',
    title: 'Seal, banners, and social card',
    intro: 'The project’s own artwork, free to use when writing about TTW, under the same CC BY-NC 4.0 terms with attribution.',
    items: {
      icon: { name: 'Plugin icon', desc: '512 × 512 PNG, transparent' },
      banner: { name: 'Banner, light', desc: '1640 × 520 PNG, transparent' },
      bannerDark: { name: 'Banner, dark', desc: '1640 × 520 PNG, for dark backgrounds' },
      social: { name: 'Social preview', desc: '1280 × 640 PNG' },
    },
  },

  footer: {
    tagline: 'Evaluation, methodology assessment, and context-drift watch for project work with Claude.',
    project: 'Project',
    cite: 'Cite',
    site: 'This site',
    siteSource: 'Site source',
    privacy:
      'No analytics and no cookies. To pick a language, the page asks Vercel for the country of your request; the answer stays in your browser.',
    rights: '© 2026 Icaro de Jesus Silva · Content and artwork under CC BY-NC 4.0 · Site code under MIT',
  },
}

export type Content = typeof en
