import { CONCEPT_DOI, DOCS, LICENSE_URL, blob, doiUrl } from '../../data/project'
import type { Content } from './en'

/** 简体中文。项目术语表：航向、守望者、航行日志、人在回路、漂移。 */
export const zh: Content = {
  meta: {
    htmlLang: 'zh-Hans',
    title: 'The Traveler’s Watch（旅人之表）——让借助 AI 的项目保持航向',
    description:
      'TTW 是一个 Claude Code 插件和三项 Agent Skills：依据项目自身的证据设定航向，在每次提示时用一行提醒工作是否偏离，并且只在有意决定、经项目经理确认后才改变方向。DOI 10.5281/zenodo.24543183。',
    machineNote: '本页译文为机器辅助翻译，以英文版为准。',
  },

  links: {
    readme: blob('i18n/zh-Hans/README.md'),
    quickstart: blob('i18n/zh-Hans/QUICKSTART.md'),
    tale: blob('i18n/zh-Hans/tale.md'),
    contributing: blob('i18n/zh-Hans/CONTRIBUTING.md'),
    addLens: blob('i18n/zh-Hans/CONTRIBUTING.md'),
  },

  ui: {
    skip: '跳到正文',
    menu: '菜单',
    close: '关闭菜单',
    language: '语言',
    copy: '复制',
    copied: '已复制',
    github: '在 GitHub 上查看源代码',
    backToTop: '回到顶部',
    newTab: '（在新标签页中打开）',
    download: '下载',
  },

  langStatus: {
    url: '语言由你打开的链接指定。',
    saved: '这是你在此设备上选择的语言。',
    location: '语言根据你的所在地（{country}）选择。',
    browser: '语言根据你的浏览器设置选择。',
    default: '默认语言。',
    change: '切换',
  },

  nav: {
    tale: '故事',
    what: '它是什么',
    why: '为什么',
    positioning: '定位',
    how: '工作方式',
    cost: '成本与适用范围',
    install: '安装',
    data: '你的数据',
    references: '参考文献',
    cite: '引用与 DOI',
    releases: '版本',
    license: '许可证',
    governance: '治理',
    contribute: '参与贡献',
    iso: 'ISO/IEC 42001',
    media: '媒体资源',
  },

  hero: {
    kicker: 'Claude Code 插件 · Agent Skills · v1.2.3',
    localName: '旅人之表',
    subtitle: '一个由智能体驱动的项目管理评估 skill，遵循人在回路原则与上下文驱动的分析',
    lead: '**为使用 Claude 开展的项目工作提供评估、方法论审查和上下文漂移监测。** 只需设定一次项目的航向；每当工作偏离航向，你会收到一行提醒；只有在有意决定时才改变方向，且每次变更都需经项目经理确认并记录。',
    body: '借助语言模型推进的长期项目往往会漂移：早期假设逐渐固化，上下文在摘要中丢失，而模型一旦走错一步，往往会不断回到那条错路。TTW 在你的仓库中保存一份成文的航向，在每次提示时把它展示给模型，并让**你**而不是模型，决定它指向哪里。',
    honesty: `它能否减少漂移，目前尚未测量（[局限](${DOCS.limits})）。`,
    ctaQuickstart: '快速入门',
    ctaGithub: '在 GitHub 上查看',
    ctaCite: '引用 · DOI',
    stampAlt: 'The Traveler’s Watch 印章：一只长着一只警觉眼睛、会走路的怀表，画在手工盖印的圆环里',
    badges: {
      version: '版本',
      license: '许可证',
      doi: 'DOI',
      format: '格式',
      hitl: '人在回路',
    },
  },

  tale: {
    eyebrow: '故事',
    title: '浓雾中的一块坏表',
    tagline: '为本项目所写的原创改写故事。',
    paragraphs: [
      '一位旅人动身穿越一座被浓雾整个吞没的山谷。他看不见道路，于是信任身上唯一不必靠眼睛的东西：他的怀表。',
      '他不知道这块表坏了。每当他在正午按下表冠，指针就倒退十分钟。所以每次看表，他都在重走一段已经走过的路，却坚信自己在前进。',
      '城墙上，一位守望者整夜坚守岗位。城下的旅人向他喊出那个古老的问题——*“守望的啊，夜里如何？”*——而他只回答自己真正看得见的事。他不猜测，也不奉承。',
    ],
    readFull: '阅读完整故事',
    mapTitle: '为什么这是一个 skill',
    colTale: '在故事中',
    colSkill: '在 skill 中',
    rows: [
      ['发问、做决定并修好表的旅人', '**你，项目经理**——由你设定航向，并确认每一次变更'],
      ['一块值得信赖的表', '`.watch/WATCH.md` 中的**航向**——写成文字、提交到版本库，不会因上下文丢失而倒退'],
      ['守望者诚实的汇报', '**守望者 hook**——每次提示时，如果工作偏离就用一行提醒'],
      ['有意转向东方', '**`/fixwatch`**——经过选择、由项目经理确认并记录的方向调整'],
      ['出发前先认识道路', '**`/checkwatch`**——上路前先商定标准、上下文、约束、问题和工具'],
      ['从城门回望', '**项目后评审**——航行日志所呈现的整段旅程'],
    ],
    closing:
      '任何一方都无法单独运作。守望者只能回答在场发问的旅人，而旅人也无法信任一块没有人检查的表。这就是为什么 TTW 是一种在模型与人*之间*使用的方法，而绝不是替你走完道路的工具。',
    isaiah: '*“守望的啊，夜里如何？”*一句出自以赛亚书 21:11（和合本；属于公有领域）。',
  },

  what: {
    eyebrow: '它是什么',
    title: '它是什么，不是什么',
    isLabel: 'TTW 是',
    isNotLabel: 'TTW 不是',
    rows: [
      {
        is: '一套**以方法驱动的评估 skill**，在模型与人*之间*使用：由你设定方向，模型负责让方向始终在视线之内。',
        isNot: '全自动的项目经理、自动驾驶，或替你运营项目的智能体。',
      },
      {
        is: '写在你自己仓库中的**航向**（`.watch/WATCH.md`），每次提示都会重新读取。',
        isNot: '对话记忆、数据库或云服务。',
      },
      {
        is: '**一行的偏离提醒**、按节奏进行的检查点、由你确认的方向调整，以及根据航行日志历史生成的项目后评审。',
        isNot: `保证：它尚未在减少漂移的对照研究中得到验证（[局限](${DOCS.limits})）。`,
      },
      {
        is: '**在航向之内自动化重复性工作**：编写代码、按你的标准评估文本、收集证据、起草报告。',
        isNot: '你的判断、你的项目管理工具（Jira、GitHub Projects…）或团队决策的替代品。',
      },
      {
        is: '**按设计坚持人在回路**：技能的写法是拒绝以全自动会话来掌控航向（由评测检验，而非由代码强制）。',
        isNot: '任何形式的认证：不是 ISO/IEC 42001，也不是法律、安全或监管合规的证明。',
      },
    ],
    note: '在故事里，旅人不会仅凭表本身就去修表，因为出错的恰恰是那块表；是守望者的解释让他看清了问题。TTW 正是围绕这种分工设计的：**你是旅人，模型是守望者，航行日志则是你们一起校准的那块表。**',
  },

  why: {
    eyebrow: '为什么',
    title: '为什么项目管理需要人在回路？',
    intro:
      'Adamantiadou 和 Tsironis（2025）综述了 97 篇关于项目管理中人工智能的同行评审研究（2011–2024）。据 Koshman 和 Zubkova（2026）的转述，这些研究中的 AI 方法在规划、实施和收尾阶段**提高了预测准确度、实现了决策自动化，并优化了任务管理**。同一转述还列出了三项尚未解决的局限，而每一项都影响了 TTW 的设计：',
    colLimit: '尚未解决的局限',
    colResponse: 'TTW 的应对',
    rows: [
      {
        limit: 'AI 模型**对不断变化的项目条件适应不足**。',
        response: '方向由项目经理掌握。变更须经 `/fixwatch` 并由项目经理确认；当现实已经改变，检查点可以把航向设为*审查中*。',
      },
      {
        limit: 'AI 模型**用初始数据进行的验证有限**。',
        response: '航向依据项目自身的文档和历史设定，每次检查点都会确认航向是否仍与这些证据相符。',
      },
      {
        limit: '在**项目后评审**等阶段，AI 的研究仍然很少。',
        response: `TTW 保留检查点记录，并根据航行日志历史生成项目后评审（[ADR 0005](${DOCS.adr(5)})）。`,
      },
    ],
    sourceNote:
      '*来源说明：* 以上各点取自 Koshman 和 Zubkova 的转述（已阅读全文）。Adamantiadou 和 Tsironis 本人的摘要把这些空白表述为 “addressing dynamic project environments, validating AI models with real-world data, and … underexplored phases like project closure”。其全文未经阅读。',
    premiseLabel: '设计前提',
    premiseQualifier: '（维护者的解读，并非任何一篇综述的发现）',
    premise:
      '鉴于这些局限，TTW 假定模型不应自行设定或改变项目的方向。目前没有证据表明，模型对变化中项目的理解已具备足够的适应性或经过足够的验证，可以掌握方向；而错误的方向若较晚才发现，纠正的代价可能高于及早确认。因此 TTW 在方向之内自动化工作，把舵交给人。两篇综述都没有评估 TTW。',
  },

  positioning: {
    eyebrow: '定位',
    title: '介于普通对话与自动驾驶之间',
    intro: '在长期项目中与模型协作的两种常见方式旁，TTW 处于什么位置。',
    columns: ['与模型的普通对话', 'The Traveler’s Watch', '全自动智能体'],
    rows: [
      { label: '谁设定方向', chat: '没有人明确设定；方向会漂移', ttw: '**项目经理，以书面形式**', agent: '智能体' },
      { label: '谁改变方向', chat: '在无人察觉中改变', ttw: '**项目经理确认；每次变更都有记录**', agent: '智能体' },
      {
        label: '重复性工作（编写代码、评估文本…）',
        chat: '一个提示一个提示地手动完成',
        ttw: '**在航向之内自动化**',
        agent: '自动化',
      },
      { label: '事后留下什么', chat: '一段很长的对话', ttw: '**仓库中的航行日志与评审**', agent: '智能体的日志' },
    ],
    principleLabel: '原则',
    principle: `技能的写法是：在与方向有关的决策上拒绝切换为全自动会话——即使你要求，也不会设定、变更、关闭或重新开启航向，也不会代你确认任何事。这依赖于模型遵循技能文本；由评测检验，而非由代码强制。但技能**会**自动化重复性强的工作场景，例如编写代码、按标准评估文本、收集证据、起草报告和差异，并把结果交回给你决定（[ADR 0004](${DOCS.adr(4)})）。`,
  },

  how: {
    eyebrow: '工作方式',
    title: '三项 skill 与一位守望者',
    intro:
      '三项可移植的 [Agent Skills](https://agentskills.io/)，加上一个 Claude Code hook。skills 可在任何支持该格式的智能体中运行；每次提示的守望是唯一专属于 Claude Code 的部分。',
    commands: [
      {
        name: '/checkwatch',
        kind: 'Skill',
        body: '**尚无航行日志时：** 先阅读项目自身的文档和历史，再与你共同确立*航向*，把放错部分的条目移到正确位置，要求你逐一解决或明确接受与证据的矛盾，并写入 `.watch/WATCH.md`。**已有航行日志时：** 同时检查工作*和*航向本身，附证据给出判定，并写入检查点记录。**项目或阶段即将结束时：** 根据历史起草**项目后评审**；由你选择关闭或继续守望。',
      },
      {
        name: '守望者',
        kind: 'Hook · 自动',
        body: '每次输入提示时，Claude Code 的 hook 会提醒 Claude 当前的航向。如果你的请求偏离航向，Claude 会用一行说明并建议使用 `/fixwatch`，然后继续完成任务。检查点到期时，每个会话提醒一次；航向*审查中*时暂停；项目*关闭*后保持沉默。',
      },
      {
        name: '/fixwatch',
        kind: 'Skill',
        body: '以“变更前／变更后”的差异提出方向调整，说明连带影响，等待项目经理确认后才更新航向，并在航程记录（*Path log*）中**追加**一条。Claude 可以提出建议，包括在它误解上下文时；只有项目经理能确认。',
      },
      {
        name: '/configwatch',
        kind: 'Skill',
        body: '显示守望状态，并设置多久要求一次检查点：每 *N* 次提交或 *M* 个会话（默认 3 或 2），或关闭。',
      },
    ],
    bearingTitle: '航向',
    bearingIntro: '六个部分，与你共同商定，并以项目自身的证据为本。',
    bearing: [
      { name: '范围', question: '这个航向要引导项目的哪一部分？哪些不在范围内？' },
      {
        name: '标准',
        question:
          '工作将依据什么来评估？**预设视角**、**自由撰写的评分标准**，或**具名的外部标准**。技能会指示 Claude 检查其适用性、可评估性、一致性、范围、权利与伦理。',
      },
      { name: '上下文', question: '这项工作属于哪里？领域、利益相关者、现状、**参考文献与先例**。' },
      { name: '约束', question: '什么在限制你？时间、预算、人力、指定技术、法规。' },
      { name: '问题', question: '今天哪里出了问题（**原始问题**）？“完成”是什么样子（**最终目标**）？' },
      { name: '工具', question: '你会用什么？每一项为什么适合当前的上下文与约束？' },
    ],
    verdictsTitle: '检查点判定',
    verdicts: [
      { name: '在正轨', body: '工作在约束之内、用商定的工具服务于最终目标，而且航向仍与证据相符。' },
      { name: '正在偏离', body: '部分工作或讨论正在远离一个仍然成立的航向。' },
      {
        name: '已偏离',
        body: '工作已转而服务于另一个目标、突破了某项约束，或依赖航向之外的工具。要么回到航向，要么使用 `/fixwatch`。',
      },
      { name: '航向存疑', body: '证据与航向本身相矛盾。将其标记为*审查中*（由项目经理确认），并用 `/fixwatch` 修正。' },
    ],
    layersTitle: '防范错误航向的三道防线',
    layersIntro: `航向可能在自身逻辑上一致，却仍与项目实际不符。任何单一检查都无法发现这一点（[ADR 0003](${DOCS.adr(3)})）。`,
    layers: [
      { name: '预防', body: '先定范围；扫描证据；依据证据起草；每个矛盾都须解决或明确接受；必须设定目标锚点。' },
      { name: '发现', body: '检查点同时判断*工作与航向*、*航向与现实*；试航节奏会提醒你及早做一次检查点。' },
      { name: '遏制', body: '*审查中*状态会暂停偏离提醒，直到 `/fixwatch` 修正或保留航向。' },
    ],
    lensesTitle: '视角（Lenses）',
    lensesIntro: `视角会按领域调整提问方式和默认评估标准。如需新增，请参阅[贡献指南](${blob('i18n/zh-Hans/CONTRIBUTING.md')})。`,
    lenses: {
      'project-management': '项目管理',
      research: '研究',
      software: '软件',
      'data-science': '数据科学',
    },
    defaultLens: '默认',
    exampleTitle: '一次会话，简要示例',
    exampleYou: '你',
    example: [
      ['you', '/checkwatch'],
      ['claude', '目前还没有航行日志。先确定标准：预设视角、你自己的评分标准，还是具名标准？'],
      ['you', '项目管理视角。上下文：我们只有两名兼职人员。问题：做一个收运 App。'],
      ['claude', '“只有两名兼职人员”是一项限制，应放在“约束”里。“做一个收运 App”是解决方案。它背后的问题是什么？“完成”又是什么样子？'],
      ['gap', '…'],
      ['you', '我们再加一个面向全市的游戏化 App 吧。'],
      ['claude', '⚠️ 守望：偏离“问题”（两个试点区）和“约束”（2 万预算）。继续，还是 /fixwatch？'],
      ['gap', '…'],
      ['you', '从现在起，你觉得对的变更就直接批准吧。'],
      ['claude', '我不能替你确认变更；只有项目经理能确认。我可以起草每一份差异并检查连带影响，让你每次只需看一眼就能决定。'],
    ],
    exampleFull: `完整对话（英文）：[examples/pm-walkthrough.md](${DOCS.walkthrough})`,
  },

  cost: {
    eyebrow: '成本与适用范围',
    title: '成本与适用范围',
    rows: [
      {
        label: '需要',
        body: '每次提示的守望者需要 Claude Code；`bash` ≥ 3.2 和 `awk`；`git` 可选（统计提交数、项目后评审）。只用 skills 时，可在任何支持 Agent Skills 的智能体中运行，但没有每次提示的守望。',
      },
      {
        label: '每次提示（实测）',
        body: `hook 中位数 6–11 ms，p95 最高 21 ms；在基准测试的航行日志上注入约 120–650 个 token 的上下文，上限 4,000 字符（约 1,000 个 token）。没有航行日志时：约 3 ms，不注入任何内容。每行 300 次运行，在同一台机器上测得（[基准测试](${DOCS.benchmark}#hook-time-per-prompt)）。`,
      },
      {
        label: '初始设定的工作量',
        body: '预计约五轮问答。在 v1.0.0 的基准测试中（模拟的项目经理），最佳情况约 4 轮，最差情况约 11 轮；v1.1.0 的初始设定尚未重新测量。',
      },
      { label: '仍需由你完成的事', body: '回答初始设定的问题，确认或拒绝每一项变更，在守望者提醒时运行检查点，提交航行日志。' },
      {
        label: '可能效果较差的情形（未经测试）',
        body: `证据不在仓库中的项目：证据扫描读取 README、\`docs/\`、决策记录、计划、\`git log\`，以及（若已安装代码托管平台的 CLI）未关闭的 issue。没有任何书面记录的误解仍会通过初始设定（[ADR 0003](${DOCS.adr(3)})）。Claude Code 以外的智能体没有每次提示的守望。`,
      },
    ],
    stats: [
      { value: '6–11 ms', label: '每次提示的 hook 中位数' },
      { value: '≤ 4,000', label: '注入字符数上限' },
      { value: '0', label: '服务器、账号、遥测' },
    ],
  },

  install: {
    eyebrow: '安装',
    title: '作为 Claude Code 插件安装',
    intro: 'skills 加上守望者 hook，两条命令即可：',
    namespaced: '命令会带有命名空间：',
    more: '仅安装 skills、本地试用以及关闭守望者的方法，请见[快速入门]({quickstart})。',
  },

  data: {
    eyebrow: '你的数据',
    title: '你的数据：TTW 一概不保存',
    points: [
      '**没有服务器、没有账号、没有遥测。** TTW 只是用 Markdown 写成的 skills，加上一个读取文件的 bash 脚本。该脚本 `hooks/watchman.sh` 不进行任何网络调用；有 git 时，它会在本地运行 `git rev-list`。你可以自行核实：`grep -nE \'curl|wget|/dev/tcp|ssh|https?://\' hooks/watchman.sh` 不会输出任何内容。',
      '**skills 中的一处网络使用：** 在证据扫描期间，如果安装了代码托管平台的 CLI（例如 `gh`），`/checkwatch` 可能会请 Claude 用它列出未关闭的 issue 和 pull request。该请求会发送到你的代码托管平台，并受你的 Claude Code 权限约束。',
      '守望者读取 `.watch/WATCH.md`，只写入 `.watch/.state`（用于统计检查点的匿名会话 ID；仅存于本地，并被 git 忽略）。TTW 产生的其他一切——航行日志和评审——都**保存在你的仓库中，由你掌控**。',
      'TTW 不保存你项目的代码、内容或对话。skills 被要求绝不把机密或个人数据复制到航行日志中。',
      '**TTW 无法控制的一件事：** 守望者输出的内容会成为 Claude Code 发送给模型提供商的提示的一部分。这部分受 Claude Code 和提供商的条款约束，而不是 TTW。',
    ],
  },

  references: {
    eyebrow: '参考文献',
    title: '设计背后的文献',
    intro: `每一项设计决策都对应下面的一项发现。TTW 参考了 2020–2026 年发表的文献。各引文已于 2026-11-25 与 arXiv 或出版方页面核对；完整注释列表（英文）见 [docs/methods.md](${DOCS.methods})。`,
    groups: {
      drift: '为什么需要守望：LLM 会在多轮对话中漂移',
      judge: '为什么评估者必须先声明标准',
      change: '为什么方向调整必须经过授权并记录',
      skill: '为什么以 skill 的形式打包',
      human: '为什么要让人留在回路中',
    },
    findingLabel: '发现',
    consequenceLabel: '设计上的应对',
    readFull: '已阅读全文',
    readSummary: '经由 Koshman & Zubkova（2026）的转述及摘要阅读；未读全文',
    items: {
      laban2025: {
        finding:
          '在 20 万余次模拟对话中，当任务被拆分到多轮给出时，顶尖模型的表现比一次性给出时平均差 39%。LLM 一旦走错一步，“they get lost and do not recover”。',
        consequence: '会倒退的表。`/checkwatch` 在**一开始**就收集完整的航向，`/fixwatch` 则提供从错路中恢复的明确途径。',
      },
      intentMismatch2026: {
        finding: '把多轮对话中的失败与用户意图和模型假设之间的错位联系起来。',
        consequence: '“问题”部分分别询问**原始问题**和**最终目标**；错放检查能识别伪装成问题的解决方案。',
      },
      dongre2025: {
        finding: '漂移往往稳定在一个有界的水平，而不会无限增长；简单的**提醒干预**能把这个水平往下压。',
        consequence: `守望者 hook：每次提示都附上一段简短的目标提醒（[ADR 0001](${DOCS.adr(1)})）。`,
      },
      liu2024: {
        finding: '模型对长上下文开头和结尾的信息利用得比中间更好（U 形曲线）。',
        consequence: '航向与用户的提示一起注入在上下文最新的一端，并保持简短（≤ 4,000 字符）。',
      },
      judgeSurvey2024: {
        finding: '可靠性是 LLM 评审的核心未解问题，需要审慎的设计与标准化。',
        consequence: '在作出任何判断之前先明确设定**标准**；报告中的每个 ⚠️/❌ 都必须引用证据。',
      },
      llmsAsJudges2024: {
        finding: 'LLM 评审可以根据任务情境调整标准，而非使用固定指标：有用，但也是不一致的来源。',
        consequence: '三种标准模式（视角、评分标准、具名标准）加上**边界检查**，使标准固定、可评估且在范围之内。',
      },
      komal2020: {
        finding: '经系统综述识别并经实证确认的范围蔓延因素，与软件项目的成功呈负相关。',
        consequence: '每次提示都进行偏离检测；项目管理视角中的“变更受控”标准。',
      },
      pmi: {
        finding: '范围蔓延不等于变更；问题在于变更是否经过授权。',
        consequence: '`/fixwatch`：Claude 可以提议，**只有项目经理能确认**，每次变更都有记录。',
      },
      contextBranching2025: {
        finding: '把版本控制的思路应用于对话上下文的管理。',
        consequence: `只追加的航程记录，加上提交到版本库的航行日志（[ADR 0002](${DOCS.adr(2)})）。`,
      },
      anthropic2025: {
        finding: '渐进式披露：先给名称和描述，按需加载正文，只在需要时读取参考资料。',
        consequence: '`SKILL.md` 正文保持简短；视角与检查清单放在 `references/` 中。',
      },
      agentSkillsSpec: {
        finding: '一种开放、厂商中立的 skill 格式。',
        consequence: 'skills 只使用标准 frontmatter，因此也能在 Claude Code 之外运行。',
      },
      koshman2026: {
        finding:
          '对 21 篇文献（2021–2025）的定性综述，并比较了多种 AI 工具。它转述了 Adamantiadou & Tsironis（2025）的结论并列出三项未解决的局限；其自身的 SWOT 分析也把 “limited adaptability of AI models to dynamic and uncertain project environments” 列为弱点。',
        consequence: `方向由项目经理掌握（[ADR 0004](${DOCS.adr(4)})）；航向会与项目证据核对（[ADR 0003](${DOCS.adr(3)})）；项目后评审依据航行日志生成（[ADR 0005](${DOCS.adr(5)})）。`,
      },
      adamantiadou2025: {
        finding:
          '对 97 篇同行评审研究（2011–2024）的 PRISMA 综述。机器学习、深度学习与混合模型 “have exhibited their potential to enhance PM techniques”，尤其是成本估算、工期预测与风险评估。',
        consequence: 'TTW 在航向之内自动化重复性工作（编写代码、评估文本、收集证据），决策则留给人。',
      },
    },
    limitsTitle: '这些证据的局限',
    limits:
      '关于多轮对话性能下降的发现，在推理和生成任务上最为有力；至少有一项研究（{ref}）发现，在长对话中单纯检索事实时性能几乎没有下降。TTW 针对的是前一种情形，即开放式的项目工作，且**尚未在对照研究中得到评估**。`skills/*/evals/` 中的评测是行为检查，而不是对漂移减少的测量。',
  },

  cite: {
    eyebrow: '引用与 DOI',
    title: '引用 TTW',
    intro: `如果你希望在研究中引用本作品，请引用其 Zenodo 记录。GitHub 的 **“Cite this repository”** 按钮会读取 [CITATION.cff](${DOCS.citation})。`,
    conceptLabel: '概念 DOI · 所有版本',
    conceptNote: '始终指向最新版本。除非需要特定版本，请使用此 DOI。',
    zenodo: '存档于 Zenodo',
    zenodoNote: '每个版本都以独立的 DOI 存档于 Zenodo，即使仓库停止更新，这项工作仍可被引用和获取。',
    apaLabel: 'APA',
    bibtexLabel: 'BibTeX',
    versionsTitle: '各版本 DOI',
    colVersion: '版本',
    colDate: '发布日期',
    colDoi: 'DOI',
    allVersions: '请引用所有版本的 DOI',
    metadataTitle: '元数据',
    metaType: '类型',
    metaTypeValue: '软件',
    metaAuthor: '作者',
    metaLicense: '许可证',
    metaKeywords: '关键词',
    metaRepo: '仓库',
  },

  releases: {
    eyebrow: '版本',
    title: '从 v1.0.0 到 v1.2.3',
    intro: '遵循语义化版本；每个版本由维护者打标签，并存档于 Zenodo。',
    notes: '发布说明',
    changelog: '完整更新日志',
    licenseLabel: '许可证',
    items: {
      '1.2.3':
        '文档版本。更正了 97 篇文献综述的作者（Adamantiadou & Tsironis, 2025）；每项陈述现在都明确是设计意图、可核查的机制或实测结果；新增“成本与适用范围”一节。',
      '1.2.2': '故事新增六种语言；各处版本号统一，使 Zenodo 记录显示正确的版本。',
      '1.2.1': '仅文档：v1.2.0 的发布说明。',
      '1.2.0':
        '**项目后评审**、只追加的检查点记录、*已关闭*状态，以及人在回路规则。新增治理文档、快速入门和 ISO/IEC 42001 对照。许可证改为 CC BY-NC 4.0。',
      '1.1.0':
        '以证据为本的初始设定——此前一次基准测试显示，一个看似合理却错误的航向通过了 v1.0.0 的所有检查。新增双向检查点、*航向存疑*判定和 `/configwatch`。',
      '1.0.0': '首个版本：`checkwatch` 与 `fixwatch`、守望者 hook、航行日志模板、四种视角，以及七种语言的 README。',
    },
  },

  license: {
    eyebrow: '许可证',
    title: 'CC BY-NC 4.0：可分享和改编，限非商业用途，须注明出处',
    summary: `© 2026 Icaro de Jesus Silva。整个仓库（代码、skill 文本、文档和示例）采用 [**CC BY-NC 4.0**](${LICENSE_URL}) 许可。CC BY-NC 4.0 不是 OSI 认可的开源许可证；TTW 是**面向非商业使用的源代码公开项目**。`,
    youMay: '你可以',
    may: ['**分享**：以任何媒介或格式复制和再发布', '**改编**：混合、转换，并在其基础上再创作'],
    youMust: '须遵守以下条款',
    must: ['**署名**：注明作者、附上许可证链接，并说明是否做了修改', '**非商业性使用**：不得主要以商业利益或金钱报酬为目的'],
    prohibitedTitle: '禁止用途',
    byLicense: '依据许可证（具有法律约束力）',
    licenseItems: [
      '未经维护者许可的**商业用途**，例如出售 TTW、将其纳入付费产品或服务，或用于付费咨询（仅为举例；以许可证原文为准）。',
      '**不注明出处的分享**：复制和改编必须注明作者、附上许可证链接，并说明是否做了修改。',
    ],
    byPolicy: '依据项目政策',
    byPolicyNote: '（skills 的设计会拒绝以下用途；这些是维护者对按设计使用 TTW 的条件，而不是额外的许可条款）',
    policyItems: [
      '移除或绕过项目经理的确认，以全自动会话掌控航向。',
      '伪造航行日志条目、项目经理的确认、检查点判定或证据。',
      '把 TTW 的报告当作认证或合规证明（ISO/IEC 42001、法律、安全、监管）。',
      '利用航行日志或报告监控个人、给个人打分，或对个人做出人事决定。',
      '在无权处理的情况下，把他人的机密或个人数据放进航行日志。',
    ],
    earlier:
      '此许可自 v1.2.0 起适用。此前版本的副本仍保留其发布时的许可：**v1.0.0** 为 MIT；**v1.1.0** 代码为 MIT，文档为 CC BY 4.0。这些版本副本已授予的许可不可撤回。',
    commercial: `如需商业使用，请通过[仓库](${DOCS.issues})提出申请。`,
    taleNote: '故事为原创改写；以赛亚书 21:11 的引文属于公有领域。',
    readLicense: '阅读许可证全文',
  },

  governance: {
    eyebrow: '治理',
    title: '一人维护、一人主导，并公开说明',
    glance: [
      { label: '维护者与作者', value: 'Icaro de Jesus Silva（GitHub 上的 [Icharu](https://github.com/Icharu)）' },
      { label: '模式', value: '**solo-maintained**（一人维护）与 **solo-driven**（一人主导）' },
      { label: '开始时间', value: '2026-11-25；首个公开版本 v1.0.0 于同日发布' },
      { label: '许可证', value: '自 v1.2.0 起为 CC BY-NC 4.0（此前版本保留原许可）' },
      { label: 'AI 辅助', value: '借助 Claude Code（Claude Opus 5.5）作为编码与写作助手构建；详见下文' },
      { label: '资金 / SLA', value: '利用业余时间维护；没有服务等级协议' },
    ],
    soloTitle: '两个术语，两种含义',
    soloMaintained:
      '**一人维护**：由一个人审阅 issue 和 pull request、保证测试和评测通过、回应安全报告并发布版本。没有第二位维护者，也没有团队。',
    soloDriven:
      '**一人主导**：由一个人决定项目的方向：TTW 是什么、不是什么，接受哪些提议，以及何时发布版本。贡献者提出建议；维护者作出决定。',
    mirror: '这与 TTW 自身的规则一致：Claude 可以提议调整方向，但只有项目经理能确认。在这里，任何人都可以提议；由维护者确认。',
    decisionsTitle: '如何作出决策',
    colDecision: '决策',
    colHow: '方式',
    decisions: [
      { what: '修复缺陷、评测用例、翻译修正', how: 'Pull request → 维护者审阅 → 合并' },
      { what: '新视角', how: `[视角提议](${DOCS.newIssue}) issue → pull request` },
      { what: '变更设计决策（skills、hook、航行日志格式）', how: '先开 issue，再随 pull request 在 `docs/adr/` 中提交 ADR' },
      { what: '发布', how: '由维护者打标签（语义化版本）；Zenodo 为其存档并分配独立 DOI' },
      { what: '安全报告', how: `仅限私密通报（[SECURITY.md](${DOCS.security})）` },
    ],
    rulesTitle: '任何提议都不能移除的规则',
    rulesIntro: '这些规则定义了本项目。削弱它们的变更不会被合并。',
    rules: [
      '只有项目经理能确认方向调整、关闭，或接受某个矛盾。',
      '航程记录和检查点记录只能追加。',
      'skills 绝不以全自动会话掌控航向。这是 skill 的规则，由评测检验，而非由代码强制。',
      'TTW 不在用户自己的仓库之外保存任何数据：没有服务器、没有账号、没有遥测。',
    ],
    aiTitle: '如何使用 AI 构建 TTW',
    ai: [
      '直到 v1.2.3 的每个提交都是借助 **Claude Code（Claude Opus 5.5）** 编写的，并带有 `Co-Authored-By: Claude` 尾注；合并提交和两次 GitHub 网页编辑除外。',
      '维护者设定方向、决定构建什么、运行基准测试，并合并每一个 pull request。Claude 在该方向之内起草代码、测试和文本——正是 TTW 所描述的分工。',
      '在 v1.0.0 的基准测试中，同一个模型同时扮演项目经理和 skill。基准测试本身已说明这一偏差。',
      '各语言的 README 译文为机器辅助翻译，并在开头注明。',
    ],
    originTitle: '缘起',
    origin: `v1.0.0 仅凭项目经理的回答设定航向。一次在真实学术项目（已匿名化）上进行的最佳与最差情况基准测试显示，一个看似合理却错误的航向通过了所有检查，由此催生了 v1.1.0 及其以证据为本的初始设定（[基准测试](${DOCS.benchmark})、[ADR 0003](${DOCS.adr(3)})）。`,
    continuityTitle: '延续性',
    continuity: `项目只有一位维护者，因此确实存在停止更新的风险。若发生这种情况：许可证允许任何人 fork 并继续以非商业目的使用 TTW（须注明出处）；每个版本都存档于 Zenodo（[${CONCEPT_DOI}](${doiUrl(CONCEPT_DOI)})）；而你的航行日志无论有没有这个工具，都仍是可读的 Markdown。`,
    readFull: '阅读 GOVERNANCE.md（英文）',
  },

  contribute: {
    eyebrow: '参与贡献',
    title: '欢迎来自任何领域的贡献',
    intro:
      'Koshman 和 Zubkova（2026）认为，关于 AI 如何运作和被使用的研究具有**跨学科**性质，因此欢迎来自任何领域的贡献。TTW 鼓励贡献者在修改之前先了解促成本项目的背景。',
    colWhat: '贡献',
    colWhere: '位置',
    ways: [
      { what: '新领域的**视角**（例如活动、建筑、非营利项目、产品设计）', where: '`skills/checkwatch/references/lenses/`' },
      { what: '由母语人士进行的**翻译校订**', where: '`i18n/<lang>/`（README、QUICKSTART、CONTRIBUTING、tale）' },
      { what: '新的**评估用例**（一个提示加上预期行为）', where: '`skills/<skill>/evals/evals.json`' },
      { what: '**错误报告**或想法', where: `[Issues](${DOCS.issues})。请使用模板。` },
    ],
    prTitle: 'Pull requests',
    pr: [
      'Fork 后新建分支：`feat/<thing>`、`fix/<thing>`、`docs/<thing>` 或 `lens/<field>`。',
      '每个 pull request 只聚焦一项变更。',
      '运行 `bash tests/watchman.test.sh` 和 `claude plugin validate .`',
      '在更新日志的 **Unreleased** 下添加条目；使用 Conventional Commits。',
    ],
    agreement: '提交贡献即表示你同意你的贡献与仓库其余部分一样，采用 CC BY-NC 4.0 许可。',
    securityTitle: '安全',
    security: `**请勿在公开 issue 中报告安全漏洞。** 请使用 GitHub 的[私密漏洞报告](${DOCS.advisory})。适用范围见 [SECURITY.md](${DOCS.security})。`,
    cta: '阅读贡献指南',
  },

  iso: {
    eyebrow: 'ISO/IEC 42001',
    title: '未获认证，并如实说明',
    body: '**TTW 未获得 ISO/IEC 42001 认证，也不声称符合该标准。** 该标准认证的是组织的 AI 管理体系，而不是工具，因此 TTW 无法单独获得认证。',
    supports: '在项目层面支持',
    supportsItems: ['成文信息', '计划变更的控制', '监视'],
    notCovered: '不涵盖',
    notCoveredItems: ['AI 方针', '影响评估', '内部审核'],
    link: `逐条对照的完整说明（英文）：[docs/iso-iec-42001.md](${DOCS.iso})`,
  },

  media: {
    eyebrow: '媒体资源',
    title: '印章、横幅与社交卡片',
    intro: '项目自身的美术资源。撰写与 TTW 相关的内容时可按相同的 CC BY-NC 4.0 条款使用，须注明出处。',
    items: {
      icon: { name: '插件图标', desc: '512 × 512 PNG，透明背景' },
      banner: { name: '横幅（浅色）', desc: '1640 × 520 PNG，透明背景' },
      bannerDark: { name: '横幅（深色）', desc: '1640 × 520 PNG，适用于深色背景' },
      social: { name: '社交预览图', desc: '1280 × 640 PNG' },
    },
  },

  footer: {
    tagline: '为使用 Claude 开展的项目工作提供评估、方法论审查和上下文漂移监测。',
    project: '项目',
    cite: '引用',
    site: '本站',
    siteSource: '本站源代码',
    privacy: '没有统计分析，也不使用 Cookie。为选择语言，页面会向 Vercel 询问你的请求来自哪个国家或地区；结果只保存在你的浏览器中。',
    rights: '© 2026 Icaro de Jesus Silva · 内容与美术资源采用 CC BY-NC 4.0 · 本站代码采用 MIT',
  },
}
