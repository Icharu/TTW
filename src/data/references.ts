/**
 * The works TTW's design draws on, as listed in docs/methods.md (citations checked there on 2026-11-25).
 * Titles stay in their original language in every translation, as CONTRIBUTING.md asks.
 */
export type RefGroupId = 'drift' | 'judge' | 'change' | 'skill' | 'human'

export type RefId =
  | 'laban2025'
  | 'intentMismatch2026'
  | 'dongre2025'
  | 'liu2024'
  | 'judgeSurvey2024'
  | 'llmsAsJudges2024'
  | 'komal2020'
  | 'pmi'
  | 'contextBranching2025'
  | 'anthropic2025'
  | 'agentSkillsSpec'
  | 'koshman2026'
  | 'adamantiadou2025'

export interface Reference {
  id: RefId
  group: RefGroupId
  /** Short label used in lists, e.g. "Laban et al. (2025)". */
  short: string
  authors: string | null
  year: string | null
  title: string
  venue: string | null
  links: { label: string; href: string }[]
  /** How much of the source was read, per the project's own source notes. */
  read?: 'full' | 'summary'
}

export const REF_GROUPS: readonly RefGroupId[] = ['drift', 'judge', 'change', 'skill', 'human']

export const REFERENCES: readonly Reference[] = [
  {
    id: 'laban2025',
    group: 'drift',
    short: 'Laban et al. (2025)',
    authors: 'Laban, P., Hayashi, H., Zhou, Y., & Neville, J.',
    year: '2025',
    title: 'LLMs Get Lost In Multi-Turn Conversation',
    venue: 'ICLR 2026',
    links: [{ label: 'arXiv:2505.06120', href: 'https://arxiv.org/abs/2505.06120' }],
  },
  {
    id: 'intentMismatch2026',
    group: 'drift',
    short: 'Intent Mismatch (2026)',
    authors: null,
    year: '2026',
    title: 'Intent Mismatch Causes LLMs to Get Lost in Multi-Turn Conversation',
    venue: null,
    links: [{ label: 'arXiv:2602.07338', href: 'https://arxiv.org/abs/2602.07338' }],
  },
  {
    id: 'dongre2025',
    group: 'drift',
    short: 'Dongre et al. (2025)',
    authors: 'Dongre, V., Rossi, R. A., Lai, V. D., Yoon, D. S., Hakkani-Tür, D., & Bui, T.',
    year: '2025',
    title: 'Drift No More? Context Equilibria in Multi-Turn LLM Interactions',
    venue: null,
    links: [{ label: 'arXiv:2510.07777', href: 'https://arxiv.org/abs/2510.07777' }],
  },
  {
    id: 'liu2024',
    group: 'drift',
    short: 'Liu et al. (2024)',
    authors: 'Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P.',
    year: '2024',
    title: 'Lost in the Middle: How Language Models Use Long Contexts',
    venue: 'TACL 12, 157–173',
    links: [
      { label: 'doi:10.1162/tacl_a_00638', href: 'https://doi.org/10.1162/tacl_a_00638' },
      { label: 'arXiv:2307.03172', href: 'https://arxiv.org/abs/2307.03172' },
    ],
  },
  {
    id: 'judgeSurvey2024',
    group: 'judge',
    short: 'A Survey on LLM-as-a-Judge (2024)',
    authors: null,
    year: '2024',
    title: 'A Survey on LLM-as-a-Judge',
    venue: null,
    links: [{ label: 'arXiv:2411.15594', href: 'https://arxiv.org/abs/2411.15594' }],
  },
  {
    id: 'llmsAsJudges2024',
    group: 'judge',
    short: 'LLMs-as-Judges (2024)',
    authors: null,
    year: '2024',
    title: 'LLMs-as-Judges: A Comprehensive Survey on LLM-based Evaluation Methods',
    venue: null,
    links: [{ label: 'arXiv:2412.05579', href: 'https://arxiv.org/abs/2412.05579' }],
  },
  {
    id: 'komal2020',
    group: 'change',
    short: 'Komal et al. (2020)',
    authors: 'Komal, B., Janjua, U. I., Anwar, F., Madni, T. M., Cheema, M. F., Malik, M. N., & Shahid, A. R.',
    year: '2020',
    title: 'The Impact of Scope Creep on Project Success: An Empirical Investigation',
    venue: 'IEEE Access 8, 125755–125775',
    links: [{ label: 'doi:10.1109/ACCESS.2020.3007098', href: 'https://doi.org/10.1109/ACCESS.2020.3007098' }],
  },
  {
    id: 'pmi',
    group: 'change',
    short: 'PMI',
    authors: 'PMI',
    year: null,
    title: 'Top five causes of scope creep… and what to do about them',
    venue: null,
    links: [{ label: 'pmi.org', href: 'https://www.pmi.org/learning/library/top-five-causes-scope-creep-6675' }],
  },
  {
    id: 'contextBranching2025',
    group: 'change',
    short: 'Context Branching (2025)',
    authors: null,
    year: '2025',
    title: 'Context Branching for LLM Conversations: A Version Control Approach to Exploratory Programming',
    venue: null,
    links: [{ label: 'arXiv:2512.13914', href: 'https://arxiv.org/abs/2512.13914' }],
  },
  {
    id: 'anthropic2025',
    group: 'skill',
    short: 'Anthropic (2025)',
    authors: 'Anthropic',
    year: '2025',
    title: 'Equipping agents for the real world with Agent Skills',
    venue: 'Anthropic Engineering',
    links: [
      {
        label: 'anthropic.com/engineering',
        href: 'https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills',
      },
    ],
  },
  {
    id: 'agentSkillsSpec',
    group: 'skill',
    short: 'Agent Skills specification',
    authors: null,
    year: null,
    title: 'Agent Skills specification',
    venue: null,
    links: [{ label: 'agentskills.io', href: 'https://agentskills.io/' }],
  },
  {
    id: 'koshman2026',
    group: 'human',
    short: 'Koshman & Zubkova (2026)',
    authors: 'Koshman, Y., & Zubkova, A.',
    year: '2026',
    title: 'Artificial intelligence in project management',
    venue: 'Development Management, 25(1), 23–31',
    links: [{ label: 'doi:10.63341/devt/1.2026.23', href: 'https://doi.org/10.63341/devt/1.2026.23' }],
    read: 'full',
  },
  {
    id: 'adamantiadou2025',
    group: 'human',
    short: 'Adamantiadou & Tsironis (2025)',
    authors: 'Adamantiadou, D. S., & Tsironis, L.',
    year: '2025',
    title:
      'Leveraging Artificial Intelligence in Project Management: A Systematic Review of Applications, Challenges, and Future Directions',
    venue: 'Computers, 14(2), 66',
    links: [{ label: 'doi:10.3390/computers14020066', href: 'https://doi.org/10.3390/computers14020066' }],
    read: 'summary',
  },
]

export const LIMITS_REF = { label: 'arXiv:2512.20662', href: 'https://arxiv.org/abs/2512.20662' }
