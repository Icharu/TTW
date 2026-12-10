/**
 * Facts about The Traveler's Watch that do not change with the language.
 * Source of truth: CITATION.cff, .zenodo.json and CHANGELOG.md in github.com/Icharu/travelerswatch (v1.2.3).
 */
export const REPO = 'https://github.com/Icharu/travelerswatch'
export const SITE_REPO = 'https://github.com/Icharu/TTW'
export const blob = (path: string) => `${REPO}/blob/main/${path}`

export const VERSION = '1.2.3'
export const RELEASED = '2026-11-26'
export const AUTHOR = 'Icaro de Jesus Silva'
export const GITHUB_USER = 'Icharu'

export const CONCEPT_DOI = '10.5281/zenodo.24543183'
export const doiUrl = (doi: string) => `https://doi.org/${doi}`

export const LICENSE_NAME = 'CC BY-NC 4.0'
export const LICENSE_URL = 'https://creativecommons.org/licenses/by-nc/4.0/'
export const LICENSE_LEGALCODE = 'https://creativecommons.org/licenses/by-nc/4.0/legalcode'

export type ReleaseId = '1.2.3' | '1.2.2' | '1.2.1' | '1.2.0' | '1.1.0' | '1.0.0'

export interface Release {
  version: ReleaseId
  date: string
  /** Version DOI; null when the release is cited with the all-versions DOI. */
  doi: string | null
  license: string
}

export const RELEASES: readonly Release[] = [
  { version: '1.2.3', date: '2026-11-26', doi: null, license: 'CC BY-NC 4.0' },
  { version: '1.2.2', date: '2026-11-26', doi: '10.5281/zenodo.24548998', license: 'CC BY-NC 4.0' },
  { version: '1.2.1', date: '2026-11-26', doi: '10.5281/zenodo.24548859', license: 'CC BY-NC 4.0' },
  { version: '1.2.0', date: '2026-11-26', doi: '10.5281/zenodo.24548668', license: 'CC BY-NC 4.0' },
  { version: '1.1.0', date: '2026-11-25', doi: '10.5281/zenodo.24543326', license: 'MIT + CC BY 4.0' },
  { version: '1.0.0', date: '2026-11-25', doi: '10.5281/zenodo.24543184', license: 'MIT' },
]

export const CITATION_TITLE =
  "The Traveler's Watch: Evaluation, methodology assessment and context-drift watch for project work with Claude"

export const APA = {
  before: 'de Jesus Silva, I. (2026). ',
  title: CITATION_TITLE,
  after: ` (Version ${VERSION}) [Computer software]. Zenodo. `,
  url: doiUrl(CONCEPT_DOI),
}

export const APA_TEXT = `${APA.before}${APA.title}${APA.after}${APA.url}`

export const BIBTEX = `@software{dejesussilva_travelerswatch_2026,
  author    = {de Jesus Silva, Icaro},
  title     = {The Traveler's Watch: evaluation, methodology assessment and context-drift watch for project work with Claude},
  year      = {2026},
  version   = {${VERSION}},
  publisher = {Zenodo},
  doi       = {${CONCEPT_DOI}},
  url       = {${doiUrl(CONCEPT_DOI)}}
}`

export const INSTALL = ['/plugin marketplace add Icharu/travelerswatch', '/plugin install travelerswatch@travelerswatch']

export const COMMANDS_NAMESPACED = ['/travelerswatch:checkwatch', '/travelerswatch:fixwatch', '/travelerswatch:configwatch']

export const KEYWORDS = [
  'agent-skills',
  'claude-code',
  'project-management',
  'evaluation',
  'methodology',
  'context-drift',
  'large-language-models',
]

/** Links that exist only in English in the source repository. */
export const DOCS = {
  methods: blob('docs/methods.md'),
  limits: blob('docs/methods.md#limits-of-this-evidence'),
  concepts: blob('docs/concepts.md'),
  iso: blob('docs/iso-iec-42001.md'),
  governance: blob('GOVERNANCE.md'),
  security: blob('SECURITY.md'),
  license: blob('LICENSE'),
  changelog: blob('CHANGELOG.md'),
  citation: blob('CITATION.cff'),
  zenodoJson: blob('.zenodo.json'),
  benchmark: blob('docs/benchmarks/2026-11-25-best-vs-worst.md'),
  walkthrough: blob('examples/pm-walkthrough.md'),
  adr: (n: 1 | 2 | 3 | 4 | 5) =>
    blob(
      `docs/adr/${
        {
          1: '0001-hook-for-per-prompt-watch',
          2: '0002-committed-logbook',
          3: '0003-evidence-grounded-bearing',
          4: '0004-human-in-the-loop',
          5: '0005-post-project-review',
        }[n]
      }.md`,
    ),
  lens: (name: 'project-management' | 'research' | 'software' | 'data-science') =>
    blob(`skills/checkwatch/references/lenses/${name}.md`),
  issues: `${REPO}/issues`,
  newIssue: `${REPO}/issues/new/choose`,
  advisory: `${REPO}/security/advisories/new`,
  releases: `${REPO}/releases`,
  release: (v: string) => blob(`docs/releases/v${v}.md`),
  compare: (from: string, to: string) => `${REPO}/compare/v${from}...v${to}`,
  agentSkills: 'https://agentskills.io/',
} as const
