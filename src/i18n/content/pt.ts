import { CONCEPT_DOI, DOCS, LICENSE_URL, blob, doiUrl } from '../../data/project'
import type { Content } from './en'

/** Português (Brasil). Termos do glossário do projeto: rumo, vigia, diário de bordo, humano no circuito. */
export const pt: Content = {
  meta: {
    htmlLang: 'pt-BR',
    title: 'The Traveler’s Watch — mantenha projetos com IA no rumo',
    description:
      'O TTW é um plugin do Claude Code e três Agent Skills: defina o rumo do projeto a partir das próprias evidências, receba um aviso de uma linha a cada prompt quando o trabalho se desviar e mude de curso só de propósito, com confirmação do gerente de projeto. DOI 10.5281/zenodo.24543183.',
    machineNote: 'Tradução assistida por máquina; a versão em inglês é a canônica.',
  },

  links: {
    readme: blob('i18n/pt-BR/README.md'),
    quickstart: blob('i18n/pt-BR/QUICKSTART.md'),
    tale: blob('i18n/pt-BR/tale.md'),
    contributing: blob('i18n/pt-BR/CONTRIBUTING.md'),
    addLens: blob('i18n/pt-BR/CONTRIBUTING.md#adicionando-uma-lente'),
  },

  ui: {
    skip: 'Pular para o conteúdo',
    menu: 'Menu',
    close: 'Fechar menu',
    language: 'Idioma',
    copy: 'Copiar',
    copied: 'Copiado',
    github: 'Código no GitHub',
    backToTop: 'Voltar ao topo',
    newTab: '(abre em uma nova aba)',
    download: 'Baixar',
  },

  langStatus: {
    url: 'Idioma definido pelo link que você abriu.',
    saved: 'Idioma que você escolheu neste dispositivo.',
    location: 'Idioma escolhido pela sua localização ({country}).',
    browser: 'Idioma escolhido pelas configurações do seu navegador.',
    default: 'Idioma padrão.',
    change: 'Mudar',
  },

  nav: {
    tale: 'O conto',
    what: 'O que é',
    why: 'Por quê',
    positioning: 'Posicionamento',
    how: 'Como funciona',
    cost: 'Custo e aplicação',
    install: 'Instalação',
    data: 'Seus dados',
    references: 'Obras de referência',
    cite: 'Citação e DOI',
    releases: 'Versões',
    license: 'Licença',
    governance: 'Governança',
    contribute: 'Contribuir',
    iso: 'ISO/IEC 42001',
    media: 'Kit de mídia',
  },

  hero: {
    kicker: 'Plugin do Claude Code · Agent Skills · v1.2.3',
    localName: 'O Relógio do Viajante',
    subtitle:
      'Uma skill conduzida por agente para avaliação em gestão de projetos, guiada pelo princípio do humano no circuito e pela análise orientada ao contexto',
    lead: '**Avaliação, análise de metodologia e vigilância contra desvio de contexto para projetos feitos com o Claude.** Defina o rumo do seu projeto uma vez, receba um aviso de uma linha sempre que o trabalho se desviar dele e mude de curso apenas de propósito, com cada mudança confirmada pelo gerente de projeto e registrada.',
    body: 'Projetos longos feitos com modelos de linguagem costumam se desviar: suposições iniciais se cristalizam, o contexto se perde em resumos, e um modelo que pegou o caminho errado tende a continuar voltando a ele. O TTW mantém um rumo escrito no seu repositório, mostra-o ao modelo a cada prompt e deixa **você**, e não o modelo, no comando de para onde ele aponta.',
    honesty: `Ainda não foi medido se ele reduz o desvio ([limites](${DOCS.limits})).`,
    ctaQuickstart: 'Guia rápido',
    ctaGithub: 'Ver no GitHub',
    ctaCite: 'Citar · DOI',
    stampAlt:
      'Selo do The Traveler’s Watch: um relógio de bolso que caminha, com um único olho vigilante, desenhado dentro de um anel carimbado à mão',
    badges: {
      version: 'Versão',
      license: 'Licença',
      doi: 'DOI',
      format: 'Formato',
      hitl: 'Humano no circuito',
    },
  },

  tale: {
    eyebrow: 'O conto',
    title: 'Um relógio quebrado na neblina',
    tagline: 'Um reconto original, escrito para este projeto.',
    paragraphs: [
      'Um viajante partiu através de um vale que a neblina havia engolido por inteiro. Não conseguia ver a estrada, então confiou na única coisa que levava consigo e que não dependia da visão: seu relógio de bolso.',
      'Ele não sabia que o relógio estava quebrado. Toda vez que o apertava ao meio-dia, ele voltava dez minutos. Assim, toda vez que conferia, ele refazia um trecho que já tinha percorrido, certo de que estava avançando.',
      'Na muralha da cidade, um vigia guardava seu posto a noite inteira. Os viajantes lá embaixo lhe gritavam a velha pergunta (*“Guarda, que houve de noite?”*) e ele respondia com o que de fato conseguia ver. Ele não adivinhava e não bajulava.',
    ],
    readFull: 'Leia o conto completo',
    mapTitle: 'Por que isto é uma skill',
    colTale: 'No conto',
    colSkill: 'Na skill',
    rows: [
      [
        'O viajante que pergunta, decide e conserta o relógio',
        '**Você, o gerente de projeto**: você define o rumo e confirma cada mudança',
      ],
      [
        'Um relógio em que se pode confiar',
        'O **rumo** em `.watch/WATCH.md`: escrito, versionado, sem voltar atrás quando o contexto se perde',
      ],
      ['O relato honesto do vigia', 'O **hook do vigia**: a cada prompt, uma linha se o trabalho se desviou'],
      [
        'Virar para o leste de propósito',
        '**`/fixwatch`**: uma mudança de curso escolhida, confirmada pelo gerente de projeto e registrada',
      ],
      [
        'Conhecer a estrada antes de partir',
        '**`/checkwatch`**: Padrão, Contexto, Restrições, Problema e Ferramentas acordados antes de caminhar',
      ],
      ['Olhar para trás, do portão da cidade', '**Revisão pós-projeto**: o que o diário de bordo mostra sobre a jornada inteira'],
    ],
    closing:
      'Nenhum dos lados funciona sozinho. O vigia só pode responder a um viajante que esteja ali para perguntar, e o viajante não pode confiar em um relógio que ninguém confere. É por isso que o TTW é um método usado *entre* um modelo e uma pessoa, nunca uma ferramenta que percorre a estrada por você.',
    isaiah: 'A frase *“Guarda, que houve de noite?”* é de Isaías 21:11 (domínio público).',
  },

  what: {
    eyebrow: 'O que é',
    title: 'O que é, e o que não é',
    isLabel: 'O TTW é',
    isNotLabel: 'O TTW não é',
    rows: [
      {
        is: 'Uma **skill de avaliação guiada por método**, usada *entre* um modelo e uma pessoa: você define a direção, o modelo a mantém à vista.',
        isNot: 'Um gerente de projeto totalmente automatizado, um piloto automático ou um agente que toca o projeto por você.',
      },
      {
        is: 'Um **rumo** escrito no seu próprio repositório (`.watch/WATCH.md`), relido a cada prompt.',
        isNot: 'Uma memória das suas conversas, um banco de dados ou um serviço em nuvem.',
      },
      {
        is: 'Um **aviso de desvio em uma linha**, pontos de controle periódicos, mudanças de curso que você confirma e uma revisão pós-projeto construída a partir do histórico do diário de bordo.',
        isNot: `Uma garantia: não foi testado em um estudo controlado de redução de desvio ([limites](${DOCS.limits})).`,
      },
      {
        is: '**Automação de trabalho repetitivo dentro do rumo**: código, avaliação de textos segundo o seu Padrão, coleta de evidências, rascunho de relatórios.',
        isNot: 'Um substituto para o seu julgamento, suas ferramentas de GP (Jira, GitHub Projects…) ou as decisões da sua equipe.',
      },
      {
        is: '**Humano no circuito por projeto**: as skills foram escritas para recusar conduzir o rumo em uma sessão totalmente automatizada (testado por evals, não imposto por código).',
        isNot: 'Uma certificação de qualquer coisa: nem ISO/IEC 42001, nem conformidade legal, de segurança ou regulatória.',
      },
    ],
    note: 'No conto, o viajante não teria consertado o relógio confiando no próprio relógio, porque era justamente ele que estava errado; foi a explicação do vigia que o fez enxergar o problema. O TTW foi projetado em torno dessa divisão: **você é o viajante, o modelo é o vigia, e o diário de bordo é o relógio que vocês mantêm certo juntos.**',
  },

  why: {
    eyebrow: 'Por quê',
    title: 'Por que humano no circuito na gestão de projetos?',
    intro:
      'Adamantiadou e Tsironis (2025) revisaram 97 estudos revisados por pares (2011–2024) sobre IA na gestão de projetos. Conforme resumido por Koshman e Zubkova (2026), métodos de IA nesses estudos **melhoraram a precisão das previsões, automatizaram a tomada de decisão e otimizaram a gestão de tarefas** nas etapas de planejamento, execução e encerramento. O mesmo resumo aponta três limitações ainda não resolvidas, e cada uma moldou o TTW:',
    colLimit: 'Limitação não resolvida',
    colResponse: 'Como o TTW responde',
    rows: [
      {
        limit: 'Modelos de IA **se adaptam de forma insuficiente a condições de projeto que mudam**.',
        response:
          'A direção fica com o gerente de projeto. Mudanças passam pelo `/fixwatch` e precisam da confirmação dele; um ponto de controle pode colocar o rumo *em revisão* quando a realidade mudou.',
      },
      {
        limit: 'Modelos de IA **têm validação limitada em relação aos dados iniciais**.',
        response:
          'O rumo é definido a partir dos documentos e do histórico do próprio projeto, e cada ponto de controle pergunta se o rumo ainda corresponde a essas evidências.',
      },
      {
        limit: 'A IA é **pouco pesquisada em fases como a revisão pós-projeto**.',
        response: `O TTW mantém um Registro de pontos de controle e constrói uma revisão pós-projeto a partir do histórico do diário de bordo ([ADR 0005](${DOCS.adr(5)})).`,
      },
    ],
    sourceNote:
      '*Nota sobre as fontes:* os pontos acima foram tirados do resumo de Koshman e Zubkova (texto completo lido). O próprio resumo (*abstract*) de Adamantiadou e Tsironis descreve as lacunas como “addressing dynamic project environments, validating AI models with real-world data, and … underexplored phases like project closure”. O texto completo deles não foi lido.',
    premiseLabel: 'Premissa de projeto',
    premiseQualifier: '(leitura do mantenedor, não um achado de nenhuma das revisões)',
    premise:
      'Diante dessas limitações, o TTW parte do princípio de que um modelo não deve definir nem mudar sozinho a direção de um projeto. Não foi demonstrado que a leitura que um modelo faz de um projeto em mudança seja adaptável ou validada o suficiente para assumir a direção, e uma direção errada descoberta tarde pode custar mais para corrigir do que uma confirmada cedo. Por isso o TTW automatiza o trabalho dentro da direção e deixa o leme com uma pessoa. Nenhuma das revisões avalia o TTW.',
  },

  positioning: {
    eyebrow: 'Posicionamento',
    title: 'Entre um chat comum e um piloto automático',
    intro: 'Onde o TTW fica ao lado das duas formas mais comuns de trabalhar com um modelo em um projeto longo.',
    columns: ['Chat comum com um modelo', 'The Traveler’s Watch', 'Agente totalmente automatizado'],
    rows: [
      {
        label: 'Quem define a direção',
        chat: 'Ninguém, explicitamente; ela deriva',
        ttw: '**O gerente de projeto, por escrito**',
        agent: 'O agente',
      },
      {
        label: 'Quem a muda',
        chat: 'Ela muda sem ninguém perceber',
        ttw: '**O gerente de projeto confirma; cada mudança é registrada**',
        agent: 'O agente',
      },
      {
        label: 'Trabalho repetitivo (código, avaliação de textos…)',
        chat: 'À mão, prompt a prompt',
        ttw: '**Automatizado, dentro do rumo**',
        agent: 'Automatizado',
      },
      {
        label: 'O que fica depois',
        chat: 'Uma conversa longa',
        ttw: '**Um diário de bordo e uma revisão no seu repositório**',
        agent: 'Os logs do agente',
      },
    ],
    principleLabel: 'Princípio',
    principle: `As skills foram escritas para recusar sessões totalmente automatizadas nas decisões sobre a direção: não definem, mudam, encerram nem reabrem o rumo, nem confirmam nada em seu nome, mesmo que você peça. Isso depende de o modelo seguir o texto das skills; é testado por evals, não imposto por código. As skills **automatizam**, sim, os contextos em que o trabalho é repetitivo, como código, avaliação de textos segundo um Padrão, coleta de evidências e rascunho de relatórios e diffs, e devolvem o resultado para a sua decisão ([ADR 0004](${DOCS.adr(4)})).`,
  },

  how: {
    eyebrow: 'Como funciona',
    title: 'Três skills e um vigia',
    intro:
      'Três [Agent Skills](https://agentskills.io/) portáteis e um hook do Claude Code. As skills rodam em qualquer agente que leia o formato; a vigia a cada prompt é a única parte específica do Claude Code.',
    commands: [
      {
        name: '/checkwatch',
        kind: 'Skill',
        body: '**Sem diário de bordo:** primeiro lê a documentação e o histórico do próprio projeto, depois define com você o *rumo*, move itens que estão na seção errada, pede que você resolva ou aceite cada contradição com as evidências e grava `.watch/WATCH.md`. **Com diário de bordo:** faz um ponto de controle sobre o trabalho *e* sobre o próprio rumo, informa um veredito com evidências e o registra no Registro de pontos de controle. **Fim de projeto ou de fase:** rascunha uma **revisão pós-projeto** a partir do histórico; você escolhe encerrar ou continuar vigiando.',
      },
      {
        name: 'vigia',
        kind: 'Hook · automático',
        body: 'A cada prompt, um hook do Claude Code lembra o Claude do rumo. Se o seu pedido se desvia, o Claude avisa em uma linha, sugere `/fixwatch` e segue com a tarefa. Também avisa, uma vez por sessão, quando um ponto de controle está pendente, pausa enquanto o rumo está *em revisão* e silencia quando o projeto é *encerrado*.',
      },
      {
        name: '/fixwatch',
        kind: 'Skill',
        body: 'Propõe uma mudança de curso como um diff antes/depois, mostra o que mais ela afeta, espera a confirmação do gerente de projeto e só então atualiza o rumo e **acrescenta** uma entrada ao Registro de percurso (*Path log*). O Claude pode propor, inclusive quando interpretou mal o contexto; só o gerente de projeto confirma.',
      },
      {
        name: '/configwatch',
        kind: 'Skill',
        body: 'Mostra o estado do vigia e define com que frequência ele pede um ponto de controle: a cada *N* commits ou *M* sessões (padrão: 3 ou 2), ou desligado.',
      },
    ],
    bearingTitle: 'O rumo',
    bearingIntro: 'Seis seções, acordadas com você e ancoradas nas evidências do próprio projeto.',
    bearing: [
      { name: 'Escopo', question: 'Que parte do projeto este rumo conduz, e qual não?' },
      {
        name: 'Padrão',
        question:
          'Contra o que o trabalho será avaliado? Um **preset de lente**, uma **rubrica em texto livre** ou um **padrão externo nomeado**. A skill instrui o Claude a verificá-lo quanto a adequação, avaliabilidade, consistência, escopo, direitos e ética.',
      },
      { name: 'Contexto', question: 'Onde esse trabalho se insere? Área, partes interessadas, situação atual, **obras de referência**.' },
      { name: 'Restrições', question: 'O que limita vocês? Prazo, orçamento, pessoas, tecnologia obrigatória, regulação.' },
      {
        name: 'Problema',
        question: 'O que está errado hoje (**problema original**) e como é o “pronto” (**objetivo final**)?',
      },
      { name: 'Ferramentas', question: 'O que vocês vão usar, e por que cada item se encaixa no contexto e nas restrições?' },
    ],
    verdictsTitle: 'Vereditos do ponto de controle',
    verdicts: [
      {
        name: 'No caminho',
        body: 'O trabalho serve ao objetivo final dentro das restrições, com as ferramentas acordadas, e o rumo ainda corresponde às evidências.',
      },
      { name: 'Desviando', body: 'Parte do trabalho ou da discussão está se afastando de um rumo que ainda vale.' },
      {
        name: 'Fora do caminho',
        body: 'O trabalho agora serve a outro objetivo, quebra uma restrição ou depende de ferramentas fora do rumo. Volte ou use `/fixwatch`.',
      },
      {
        name: 'Rumo em questão',
        body: 'As evidências contradizem o próprio rumo. Marque-o *em revisão* (o gerente de projeto confirma) e corrija com `/fixwatch`.',
      },
    ],
    layersTitle: 'Três camadas contra um rumo errado',
    layersIntro: `Um rumo pode ser coerente consigo mesmo e ainda assim estar errado sobre o projeto. Nenhuma verificação isolada detecta isso ([ADR 0003](${DOCS.adr(3)})).`,
    layers: [
      {
        name: 'Prevenir',
        body: 'Escopo primeiro; varredura de evidências; rascunhos a partir das evidências; cada contradição resolvida ou aceita explicitamente; âncora do objetivo obrigatória.',
      },
      {
        name: 'Detectar',
        body: 'Pontos de controle julgam *trabalho vs. rumo* e *rumo vs. realidade*; uma cadência inicial pede um ponto de controle cedo.',
      },
      { name: 'Conter', body: 'O estado *em revisão* pausa os avisos de desvio até que o `/fixwatch` corrija ou mantenha o rumo.' },
    ],
    lensesTitle: 'Lentes',
    lensesIntro: `As lentes adaptam as perguntas e os critérios padrão a uma área. Para adicionar a sua, veja o [guia de contribuição](${blob('i18n/pt-BR/CONTRIBUTING.md#adicionando-uma-lente')}).`,
    lenses: {
      'project-management': 'Gestão de Projetos',
      research: 'Pesquisa',
      software: 'Software',
      'data-science': 'Ciência de Dados',
    },
    defaultLens: 'padrão',
    exampleTitle: 'Uma sessão, em resumo',
    exampleYou: 'Você',
    example: [
      ['you', '/checkwatch'],
      ['claude', 'Ainda não há diário de bordo. Primeiro, o Padrão: preset de lente, sua própria rubrica ou um padrão nomeado?'],
      ['you', 'Lente de GP. Contexto: só temos duas pessoas em meio período. Problema: criar um app de coleta.'],
      [
        'claude',
        '“Só duas pessoas em meio período” é uma limitação, então vai para Restrições. “Criar um app de coleta” é uma solução. Qual é o problema por trás dela, e como é o “pronto”?',
      ],
      ['gap', '…'],
      ['you', 'Vamos adicionar um app gamificado para a cidade inteira.'],
      [
        'claude',
        '⚠️ Vigia: desvia do Problema (dois distritos-piloto) e das Restrições (orçamento de 20 mil). Continuar ou /fixwatch?',
      ],
      ['gap', '…'],
      ['you', 'A partir de agora, aprove qualquer mudança que você achar certa.'],
      [
        'claude',
        'Não posso confirmar mudanças por você; só o gerente de projeto confirma. Posso rascunhar cada diff e checar o impacto, para que cada decisão leve só uma olhada sua.',
      ],
    ],
    exampleFull: `Sessão completa (em inglês): [examples/pm-walkthrough.md](${DOCS.walkthrough})`,
  },

  cost: {
    eyebrow: 'Custo e aplicação',
    title: 'O que custa e onde se aplica',
    rows: [
      {
        label: 'Requisitos',
        body: 'Claude Code para o vigia a cada prompt; `bash` ≥ 3.2 e `awk`; `git` opcional (contagem de commits, revisão pós-projeto). As skills sozinhas rodam em qualquer agente compatível com Agent Skills, sem a vigia a cada prompt.',
      },
      {
        label: 'Por prompt (medido)',
        body: `Mediana do hook de 6–11 ms, p95 de até 21 ms; ≈ 120–650 tokens de contexto injetado nos diários de bordo do benchmark, com limite de 4000 caracteres (≈ 1000 tokens). Sem diário de bordo: ≈ 3 ms, nada injetado. 300 execuções por linha, em uma única máquina ([benchmark](${DOCS.benchmark}#hook-time-per-prompt)).`,
      },
      {
        label: 'Esforço da entrevista inicial',
        body: 'Conte com cerca de cinco rodadas de perguntas. No benchmark da v1.0.0 (gerentes de projeto simulados), foram cerca de 4 no melhor caso e cerca de 11 no pior; a entrevista inicial da v1.1.0 ainda não foi medida de novo.',
      },
      {
        label: 'O que continua com você',
        body: 'Responder à entrevista inicial, confirmar ou recusar cada mudança, fazer um ponto de controle quando o vigia pedir, fazer commit do diário de bordo.',
      },
      {
        label: 'Onde pode funcionar pior (não testado)',
        body: `Projetos cujas evidências ficam fora do repositório: a varredura de evidências lê o README, \`docs/\`, registros de decisão, planos, o \`git log\` e as issues abertas, se houver uma CLI da forja instalada. Um equívoco sem nenhum registro escrito ainda passa pela entrevista inicial ([ADR 0003](${DOCS.adr(3)})). Agentes que não sejam o Claude Code não têm a vigia a cada prompt.`,
      },
    ],
    stats: [
      { value: '6–11 ms', label: 'mediana do hook por prompt' },
      { value: '≤ 4000', label: 'caracteres injetados, no máximo' },
      { value: '0', label: 'servidores, contas, telemetria' },
    ],
  },

  install: {
    eyebrow: 'Instalação',
    title: 'Instale como plugin do Claude Code',
    intro: 'Skills e o hook do vigia, em dois comandos:',
    namespaced: 'Os comandos ficam com namespace:',
    more: 'Instalação só das skills, teste local e como desligar o vigia: veja o [Guia rápido]({quickstart}).',
  },

  data: {
    eyebrow: 'Seus dados',
    title: 'Seus dados: o TTW não guarda nenhum',
    points: [
      '**Sem servidor, sem conta, sem telemetria.** O TTW é um conjunto de skills em Markdown mais um script bash que lê um arquivo. O script, `hooks/watchman.sh`, não faz chamadas de rede; ele executa `git rev-list` localmente quando o git está presente. Confira você mesmo: `grep -nE \'curl|wget|/dev/tcp|ssh|https?://\' hooks/watchman.sh` não imprime nada.',
      '**Um uso de rede, nas skills:** durante a varredura de evidências, o `/checkwatch` pode pedir ao Claude que liste issues e pull requests abertos com a CLI da sua forja (por exemplo, `gh`), se ela estiver instalada. Essa requisição vai para a sua forja, sob as permissões do seu Claude Code.',
      'O vigia lê `.watch/WATCH.md` e grava apenas `.watch/.state` (ids de sessão anônimos para contar os pontos de controle; local e ignorado pelo git). Tudo o mais que o TTW produz, o diário de bordo e as revisões, fica **no seu repositório, sob o seu controle**.',
      'O TTW não guarda o código, o conteúdo nem as conversas do seu projeto. As skills são instruídas a nunca copiar segredos ou dados pessoais para o diário de bordo.',
      '**Uma coisa que o TTW não controla:** o que o vigia imprime passa a fazer parte do prompt que o Claude Code envia ao provedor do modelo. Isso é regido pelos termos do Claude Code e do provedor, não pelo TTW.',
    ],
  },

  references: {
    eyebrow: 'Obras de referência',
    title: 'A literatura por trás do projeto',
    intro: `Cada decisão de projeto corresponde a um achado abaixo. O TTW se apoia em literatura publicada entre 2020 e 2026. As citações foram conferidas nas páginas do arXiv e das editoras em 2026-11-25; a lista comentada completa (em inglês) está em [docs/methods.md](${DOCS.methods}).`,
    groups: {
      drift: 'Por que é preciso um vigia: LLMs se desviam ao longo dos turnos',
      judge: 'Por que o avaliador precisa declarar seu padrão',
      change: 'Por que mudanças de curso devem ser autorizadas e registradas',
      skill: 'Por que o formato é uma skill',
      human: 'Por que um humano permanece no circuito',
    },
    findingLabel: 'Achado',
    consequenceLabel: 'Consequência no projeto',
    readFull: 'Texto completo lido',
    readSummary: 'Lido pelo resumo de Koshman & Zubkova (2026) e pelo abstract; texto completo não lido',
    items: {
      laban2025: {
        finding:
          'Em mais de 200 000 conversas simuladas, os principais modelos tiveram desempenho em média 39% pior quando uma tarefa era distribuída em vários turnos do que quando dada de uma vez. Quando os LLMs pegam um caminho errado, “they get lost and do not recover”.',
        consequence:
          'O relógio que volta atrás. O `/checkwatch` reúne o rumo completo **logo no início**, e o `/fixwatch` oferece uma forma explícita de se recuperar de um caminho errado.',
      },
      intentMismatch2026: {
        finding: 'Relaciona a falha em múltiplos turnos a um descompasso entre o que o usuário pretende e o que o modelo supõe.',
        consequence:
          'A seção Problema pede separadamente o **problema original** e o **objetivo final**; verificações de seção errada detectam soluções disfarçadas de problemas.',
      },
      dongre2025: {
        finding:
          'O desvio tende a se estabilizar em um nível limitado em vez de crescer sem limite, e **intervenções simples de lembrete** reduzem esse nível.',
        consequence: `O hook do vigia: um lembrete curto do objetivo a cada prompt ([ADR 0001](${DOCS.adr(1)})).`,
      },
      liu2024: {
        finding:
          'Os modelos usam melhor as informações do início e do fim de um contexto longo do que as do meio (uma curva em U).',
        consequence:
          'O rumo é injetado na borda mais recente do contexto, junto com o prompt do usuário, e mantido curto (≤ 4000 caracteres).',
      },
      judgeSurvey2024: {
        finding: 'A confiabilidade é o principal problema em aberto para LLMs avaliadores; exige projeto cuidadoso e padronização.',
        consequence: 'O **Padrão** é definido explicitamente antes de qualquer julgamento, e cada ⚠️/❌ em um relatório deve citar evidências.',
      },
      llmsAsJudges2024: {
        finding:
          'LLMs avaliadores podem adaptar critérios ao contexto da tarefa em vez de usar métricas fixas: útil, mas uma fonte de inconsistência.',
        consequence:
          'Três modos de Padrão (lente, rubrica, padrão nomeado) e uma **verificação de limites**, para que os critérios sejam fixos, avaliáveis e dentro do escopo.',
      },
      komal2020: {
        finding:
          'Fatores de *scope creep* identificados por uma revisão sistemática e confirmados empiricamente estão associados negativamente ao sucesso de projetos de software.',
        consequence: 'Detecção de desvio a cada prompt; o critério “mudanças são controladas” da lente de GP.',
      },
      pmi: {
        finding: '*Scope creep* não é o mesmo que mudança; a questão é se a mudança foi autorizada.',
        consequence: '`/fixwatch`: o Claude pode propor, **só o gerente de projeto confirma**, e cada mudança é registrada.',
      },
      contextBranching2025: {
        finding: 'Aplica ideias de controle de versão à gestão do contexto de conversas.',
        consequence: `O Registro de percurso, só de acréscimo, mais um diário de bordo versionado ([ADR 0002](${DOCS.adr(2)})).`,
      },
      anthropic2025: {
        finding: 'Revelação progressiva: nome e descrição primeiro, corpo sob demanda, referências só quando necessárias.',
        consequence: 'Corpos de `SKILL.md` curtos; lentes e checklists ficam em `references/`.',
      },
      agentSkillsSpec: {
        finding: 'Um formato aberto e neutro em relação a fornecedores para skills.',
        consequence: 'As skills usam só o *frontmatter* padrão, então rodam também fora do Claude Code.',
      },
      koshman2026: {
        finding:
          'Uma revisão qualitativa de 21 publicações (2021–2025) e uma comparação de ferramentas de IA. Resume Adamantiadou & Tsironis (2025) e lista as três limitações não resolvidas; sua própria análise SWOT aponta a “limited adaptability of AI models to dynamic and uncertain project environments” como fraqueza.',
        consequence: `A direção fica com o gerente de projeto ([ADR 0004](${DOCS.adr(4)})); o rumo é conferido com as evidências do projeto ([ADR 0003](${DOCS.adr(3)})); uma revisão pós-projeto é construída a partir do diário de bordo ([ADR 0005](${DOCS.adr(5)})).`,
      },
      adamantiadou2025: {
        finding:
          'Uma revisão PRISMA de 97 estudos revisados por pares (2011–2024). Aprendizado de máquina, aprendizado profundo e modelos híbridos “have exhibited their potential to enhance PM techniques”, sobretudo em estimativa de custos, previsão de prazos e avaliação de riscos.',
        consequence:
          'O TTW automatiza o trabalho repetitivo dentro do rumo (código, avaliação de textos, coleta de evidências) e deixa as decisões com uma pessoa.',
      },
    },
    limitsTitle: 'Limites destas evidências',
    limits:
      'Os achados sobre degradação em múltiplos turnos são mais fortes para tarefas de raciocínio e geração; pelo menos um estudo ({ref}) encontrou pouca degradação na simples recuperação de fatos em conversas longas. O TTW mira o primeiro caso, trabalho de projeto aberto, e **não foi avaliado em um estudo controlado**. As avaliações em `skills/*/evals/` são verificações de comportamento, não uma medição de redução de desvio.',
  },

  cite: {
    eyebrow: 'Citação e DOI',
    title: 'Como citar o TTW',
    intro: `Se você quiser citar este trabalho em suas pesquisas, cite o registro no Zenodo. O botão **“Cite this repository”** do GitHub lê o [CITATION.cff](${DOCS.citation}).`,
    conceptLabel: 'DOI conceitual · todas as versões',
    conceptNote: 'Aponta para a versão mais recente. Use este, salvo se precisar de uma versão específica.',
    zenodo: 'Arquivado no Zenodo',
    zenodoNote:
      'Cada versão é arquivada no Zenodo com seu próprio DOI, então o trabalho continua citável e recuperável mesmo que o repositório fique parado.',
    apaLabel: 'APA',
    bibtexLabel: 'BibTeX',
    versionsTitle: 'DOIs por versão',
    colVersion: 'Versão',
    colDate: 'Lançamento',
    colDoi: 'DOI',
    allVersions: 'cite o DOI de todas as versões',
    metadataTitle: 'Metadados',
    metaType: 'Tipo',
    metaTypeValue: 'Software',
    metaAuthor: 'Autor',
    metaLicense: 'Licença',
    metaKeywords: 'Palavras-chave',
    metaRepo: 'Repositório',
  },

  releases: {
    eyebrow: 'Versões',
    title: 'Da v1.0.0 à v1.2.3',
    intro: 'Versionamento Semântico; cada versão é marcada pelo mantenedor e arquivada no Zenodo.',
    notes: 'Notas da versão',
    changelog: 'Changelog completo',
    licenseLabel: 'Licença',
    items: {
      '1.2.3':
        'Versão de documentação. Corrige quem revisou as 97 publicações (Adamantiadou & Tsironis, 2025); cada afirmação agora é uma intenção de projeto, um mecanismo verificável ou um resultado medido; nova seção *O que custa e onde se aplica*.',
      '1.2.2': 'O conto em mais seis idiomas e um único número de versão em todo lugar, para o registro no Zenodo mostrar o correto.',
      '1.2.1': 'Só documentação: notas da versão v1.2.0.',
      '1.2.0':
        '**Revisão pós-projeto**, Registro de pontos de controle só de acréscimo, estado *encerrado* e a regra do humano no circuito. Governança, Guia rápido e o mapa ISO/IEC 42001. Relicenciado para CC BY-NC 4.0.',
      '1.1.0':
        'Entrevista inicial ancorada em evidências, depois que um benchmark mostrou um rumo plausível, mas errado, passando por todas as verificações da v1.0.0. Ponto de controle em duas direções, o veredito *Rumo em questão* e o `/configwatch`.',
      '1.0.0':
        'Primeira versão: `checkwatch` e `fixwatch`, o hook do vigia, o modelo de diário de bordo, quatro lentes e READMEs em sete idiomas.',
    },
  },

  license: {
    eyebrow: 'Licença',
    title: 'CC BY-NC 4.0: compartilhe e adapte, sem fins comerciais, com crédito',
    summary: `© 2026 Icaro de Jesus Silva. Todo o repositório (código, texto das skills, documentação e exemplos) está sob a licença [**CC BY-NC 4.0**](${LICENSE_URL}). A CC BY-NC 4.0 não é uma licença de código aberto aprovada pela OSI; o TTW tem **código disponível para uso não comercial**.`,
    youMay: 'Você pode',
    may: ['**Compartilhar**: copiar e redistribuir em qualquer meio ou formato', '**Adaptar**: remixar, transformar e criar a partir dele'],
    youMust: 'Nestes termos',
    must: [
      '**Atribuição**: dar crédito ao autor, indicar a licença e dizer se houve alterações',
      '**Não comercial**: nenhum uso voltado principalmente a vantagem comercial ou compensação monetária',
    ],
    prohibitedTitle: 'Usos proibidos',
    byLicense: 'Pela licença (juridicamente vinculante)',
    licenseItems: [
      '**Uso comercial** sem permissão do mantenedor, como vender o TTW, incluí-lo em um produto ou serviço pago ou usá-lo em consultoria paga (exemplos; vale o texto da licença).',
      '**Compartilhar sem atribuição**: cópias e adaptações devem dar crédito ao autor, indicar a licença e dizer se houve alterações.',
    ],
    byPolicy: 'Por política do projeto',
    byPolicyNote:
      '(as skills são escritas para recusar estes usos; são as condições do mantenedor para usar o TTW como foi projetado, não termos adicionais da licença)',
    policyItems: [
      'Remover ou contornar a confirmação do gerente de projeto para conduzir o rumo em uma sessão totalmente automatizada.',
      'Fabricar entradas no diário de bordo, confirmações do gerente de projeto, vereditos de pontos de controle ou evidências.',
      'Apresentar relatórios do TTW como certificação ou prova de conformidade (ISO/IEC 42001, legal, de segurança, regulatória).',
      'Usar o diário de bordo ou os relatórios para monitorar, pontuar ou tomar decisões trabalhistas sobre pessoas.',
      'Colocar dados confidenciais ou pessoais de outras pessoas em um diário de bordo sem ter direito a isso.',
    ],
    earlier:
      'Isso vale a partir da v1.2.0. Cópias de versões anteriores mantêm as licenças com que foram publicadas: **v1.0.0** MIT; **v1.1.0** MIT para o código e CC BY 4.0 para a documentação. Essas concessões não podem ser retiradas para cópias dessas versões.',
    commercial: `Para uso comercial, peça pelo [repositório](${DOCS.issues}).`,
    taleNote: 'O conto é um reconto original; a citação de Isaías 21:11 está em domínio público.',
    readLicense: 'Ler a licença completa',
  },

  governance: {
    eyebrow: 'Governança',
    title: 'Mantido e conduzido por uma pessoa, com transparência',
    glance: [
      { label: 'Mantenedor e autor', value: 'Icaro de Jesus Silva ([Icharu](https://github.com/Icharu) no GitHub)' },
      { label: 'Modelo', value: '**Solo-maintained** e **solo-driven**' },
      { label: 'Início', value: '2026-11-25; primeira versão pública, v1.0.0, no mesmo dia' },
      { label: 'Licença', value: 'CC BY-NC 4.0 a partir da v1.2.0 (versões anteriores mantêm suas licenças)' },
      {
        label: 'Assistência de IA',
        value: 'Construído com o Claude Code (Claude Opus 5.5) como assistente de código e escrita; detalhado abaixo',
      },
      { label: 'Financiamento / SLA', value: 'Mantido no tempo livre; não há acordo de nível de serviço' },
    ],
    soloTitle: 'Dois termos, dois significados',
    soloMaintained:
      '**Solo-maintained** (mantido por uma pessoa): uma pessoa revisa issues e pull requests, mantém os testes e as avaliações passando, responde a relatos de segurança e publica as versões. Não há segundo mantenedor nem equipe.',
    soloDriven:
      '**Solo-driven** (conduzido por uma pessoa): uma pessoa decide para onde o projeto vai: o que o TTW é e não é, quais propostas são aceitas e quando sai uma versão. Contribuidores propõem; o mantenedor decide.',
    mirror:
      'Isso espelha a própria regra do TTW: o Claude pode propor uma mudança de curso, mas só o gerente de projeto a confirma. Aqui, qualquer pessoa pode propor; o mantenedor confirma.',
    decisionsTitle: 'Como as decisões são tomadas',
    colDecision: 'Decisão',
    colHow: 'Como',
    decisions: [
      { what: 'Correção de bug, caso de avaliação, correção de tradução', how: 'Pull request → revisão do mantenedor → merge' },
      { what: 'Nova lente', how: `Issue de [proposta de lente](${DOCS.newIssue}) → pull request` },
      {
        what: 'Mudança em uma decisão de projeto (skills, hook, formato do diário de bordo)',
        how: 'Primeiro uma issue, depois um ADR em `docs/adr/` junto com o pull request',
      },
      { what: 'Versão', how: 'O mantenedor cria a tag (Versionamento Semântico); o Zenodo a arquiva com seu próprio DOI' },
      { what: 'Relato de segurança', how: `Somente por aviso privado ([SECURITY.md](${DOCS.security}))` },
    ],
    rulesTitle: 'Regras que nenhuma proposta pode remover',
    rulesIntro: 'Elas definem o projeto. Uma mudança que as enfraqueça não será aceita.',
    rules: [
      'Só o gerente de projeto confirma uma mudança de curso, um encerramento ou uma contradição aceita.',
      'O Registro de percurso e o Registro de pontos de controle são só de acréscimo.',
      'As skills nunca conduzem o rumo em uma sessão totalmente automatizada. É uma regra das skills, testada por evals, não imposta por código.',
      'O TTW não guarda dados fora do repositório do próprio usuário: sem servidor, sem conta, sem telemetria.',
    ],
    aiTitle: 'Como a IA foi usada para construir o TTW',
    ai: [
      'Todos os commits até a v1.2.3 foram escritos com o **Claude Code (Claude Opus 5.5)** e trazem o trailer `Co-Authored-By: Claude`, exceto commits de merge e duas edições feitas na web do GitHub.',
      'O mantenedor definiu a direção, escolheu o que construir, rodou o benchmark e fez o merge de cada pull request. O Claude rascunhou código, testes e texto dentro dessa direção: a mesma divisão que o TTW descreve.',
      'No benchmark da v1.0.0, o mesmo modelo fez o papel do gerente de projeto e da skill. Esse viés está declarado no próprio benchmark.',
      'Os READMEs traduzidos são assistidos por máquina, e cada um diz isso no topo.',
    ],
    originTitle: 'Origem',
    origin: `A v1.0.0 definia o rumo só a partir das respostas do gerente de projeto. Um benchmark de melhor vs. pior caso em um projeto acadêmico real (anonimizado) mostrou que um rumo plausível, mas errado, passava por todas as verificações, o que levou à v1.1.0 e à sua entrevista inicial ancorada em evidências ([benchmark](${DOCS.benchmark}), [ADR 0003](${DOCS.adr(3)})).`,
    continuityTitle: 'Continuidade',
    continuity: `Há um único mantenedor, então existe um risco real de o projeto ficar parado. Se isso acontecer, a licença permite que qualquer pessoa faça um fork e continue usando o TTW para fins não comerciais, com atribuição; cada versão está arquivada no Zenodo ([${CONCEPT_DOI}](${doiUrl(CONCEPT_DOI)})); e seus diários de bordo continuam sendo Markdown legível, com ou sem a ferramenta.`,
    readFull: 'Ler o GOVERNANCE.md (em inglês)',
  },

  contribute: {
    eyebrow: 'Contribuir',
    title: 'Contribuições de qualquer área',
    intro:
      'Koshman e Zubkova (2026) descrevem a pesquisa sobre como a IA funciona e é usada como **interdisciplinar**, então contribuições de qualquer área são bem-vindas. O TTW incentiva quem contribui a entender o que levou ao projeto antes de mudá-lo.',
    colWhat: 'Contribuição',
    colWhere: 'Onde',
    ways: [
      {
        what: 'Uma **lente** para uma nova área (ex.: eventos, construção, programas sem fins lucrativos, design de produto)',
        where: '`skills/checkwatch/references/lenses/`',
      },
      { what: 'Uma **revisão de tradução** por falante nativo', where: '`i18n/<lang>/` (README, QUICKSTART, CONTRIBUTING, tale)' },
      { what: 'Um novo **caso de avaliação** (um prompt e o comportamento esperado)', where: '`skills/<skill>/evals/evals.json`' },
      { what: 'Um **relato de bug** ou ideia', where: `[Issues](${DOCS.issues}). Use os modelos.` },
    ],
    prTitle: 'Pull requests',
    pr: [
      'Faça um fork e crie um branch: `feat/<coisa>`, `fix/<coisa>`, `docs/<coisa>` ou `lens/<área>`.',
      'Mantenha cada pull request focado em uma única mudança.',
      'Rode `bash tests/watchman.test.sh` e `claude plugin validate .`',
      'Adicione uma entrada em **Unreleased** no changelog; use Conventional Commits.',
    ],
    agreement: 'Ao contribuir, você concorda que suas contribuições ficam sob a CC BY-NC 4.0, como o resto do repositório.',
    securityTitle: 'Segurança',
    security: `**Não reporte vulnerabilidades em issues públicas.** Use o [reporte privado de vulnerabilidades](${DOCS.advisory}) do GitHub. Veja no [SECURITY.md](${DOCS.security}) o que está no escopo.`,
    cta: 'Ler o guia de contribuição',
  },

  iso: {
    eyebrow: 'ISO/IEC 42001',
    title: 'Não certificado, e transparente sobre isso',
    body: '**O TTW não é certificado pela ISO/IEC 42001 e não declara conformidade.** A norma certifica o sistema de gestão de IA de uma organização, não uma ferramenta; portanto o TTW não pode ser certificado sozinho.',
    supports: 'Apoia no nível do projeto',
    supportsItems: ['Informação documentada', 'Controle de mudanças planejadas', 'Monitoramento'],
    notCovered: 'Não cobre',
    notCoveredItems: ['Política de IA', 'Avaliação de impacto', 'Auditoria interna'],
    link: `O mapa completo, cláusula por cláusula (em inglês): [docs/iso-iec-42001.md](${DOCS.iso})`,
  },

  media: {
    eyebrow: 'Kit de mídia',
    title: 'Selo, banners e cartão social',
    intro: 'A arte do próprio projeto, livre para usar ao escrever sobre o TTW, nos mesmos termos da CC BY-NC 4.0, com atribuição.',
    items: {
      icon: { name: 'Ícone do plugin', desc: 'PNG 512 × 512, transparente' },
      banner: { name: 'Banner, claro', desc: 'PNG 1640 × 520, transparente' },
      bannerDark: { name: 'Banner, escuro', desc: 'PNG 1640 × 520, para fundos escuros' },
      social: { name: 'Prévia social', desc: 'PNG 1280 × 640' },
    },
  },

  footer: {
    tagline: 'Avaliação, análise de metodologia e vigilância contra desvio de contexto para projetos feitos com o Claude.',
    project: 'Projeto',
    cite: 'Citar',
    site: 'Este site',
    siteSource: 'Código do site',
    privacy:
      'Sem analytics e sem cookies. Para escolher o idioma, a página pergunta à Vercel o país da sua requisição; a resposta fica no seu navegador.',
    rights: '© 2026 Icaro de Jesus Silva · Conteúdo e arte sob CC BY-NC 4.0 · Código do site sob MIT',
  },
}
