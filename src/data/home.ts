import { CONTACT, OG_IMAGES, SCHEMA_ALUMNI, SCHEMA_SAME_AS, SITE_URL } from "./site";

export interface FaqItem {
  question: string;
  answers: string[];
  schemaQuestion?: string;
}

export interface ServiceItem {
  tag: string;
  title: string;
  description: string;
  href: string;
}

export interface FocusItem {
  tag: string;
  value: string;
  note: string;
  href: string;
}

export interface QuickAnswerItem {
  question: string;
  answer: string;
}

export interface CredibilityItem {
  tag: string;
  title: string;
  description: string;
}

export interface StepItem {
  num: string;
  title: string;
  description: string;
}

export interface BlogCardItem {
  tag: string;
  title: string;
  description: string;
  href: string;
}

export interface PaymentItem {
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  featured?: boolean;
}

export interface HomeContent {
  lang: "pt-BR" | "en";
  meta: {
    title: string;
    description: string;
    keywords: string;
    canonical: string;
    ogLocale: string;
    ogLocaleAlternate: string;
    ogSiteName: string;
    ogDescription: string;
  };
  skipLabel: string;
  brandSubtitle: string;
  mobileHeaderTitle: string;
  mobileHeaderSubtitle: string;
  nav: {
    ariaMain: string;
    ariaSections: string;
    items: { label: string; href: string }[];
    langSwitch: { label: string; href: string; hreflang: string; ariaLabel: string };
    ctaLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    id: string;
    badge: string;
    firstName: string;
    lastName: string;
    lead: string;
    factsAria: string;
    facts: string[];
    actionsAria: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryHref: string;
    mediaAria: string;
    mainPhotoAlt: string;
    logoAlt: string;
    noteLabel: string;
    noteText: string;
  };
  care: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    focusAria: string;
    focus: FocusItem[];
    gridId: string;
    moreLabel: string;
    services: ServiceItem[];
  };
  stripAria: string;
  stripAlts: string[];
  about: {
    id: string;
    kicker: string;
    title: string;
    lead: string;
    paragraphs: string[];
    moreLinkLabel?: string;
    moreLinkHref?: string;
  };
  profile: {
    aria: string;
    photoAlt: string;
    eyebrow: string;
    title: string;
    lead: string;
    bullets: string[];
    note: string;
  };
  quickAnswers: {
    id: string;
    kicker: string;
    title: string;
    items: QuickAnswerItem[];
  };
  credibility: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    items: CredibilityItem[];
  };
  session: {
    kicker: string;
    title: string;
    photoAlt: string;
    steps: StepItem[];
  };
  payments: {
    kicker: string;
    title: string;
    subtitle: string;
    cards: PaymentItem[];
  };
  quote: {
    aria: string;
    ctaLabel: string;
    ctaHref: string;
    isPortugueseHighlight: boolean;
    textEn?: string;
  };
  office: {
    id: string;
    kicker: string;
    title: string;
    description: string;
    photoAlt: string;
  };
  local: {
    id: string;
    kicker: string;
    title: string;
    description: string;
    facts: string[];
  };
  blog: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    allLabel: string;
    allHref: string;
    posts: BlogCardItem[];
  };
  faq: {
    id: string;
    kicker: string;
    title: string;
    items: FaqItem[];
  };
  start: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
    ctaLabel: string;
  };
  contact: {
    id: string;
    kicker: string;
    title: string;
    locationNote: string;
    socialAria: string;
    whatsappTitle: string;
    whatsappLead: string;
    whatsappCta: string;
  };
  footer: {
    roleLine: string;
    quoteLine: string;
    linksAria: string;
    emailLabel: string;
  };
  whatsappHref: string;
  mainId: string;
}

export const homePt: HomeContent = {
  lang: "pt-BR",
  mainId: "conteudo",
  whatsappHref: CONTACT.whatsappPt,
  meta: {
    title: "Carla Suzana Marinho | Psicóloga em Dourados/MS e online",
    description:
      "Psicóloga em Dourados/MS e terapia online para adolescentes e adultos. Carla Suzana Marinho atende ansiedade, TDAH, depressão e burnout em português e inglês.",
    keywords:
      "psicóloga em Dourados MS, psicóloga online, terapia online, terapia em português, terapia em inglês, neuropsicóloga, TCC, terapia para ansiedade, terapia para TDAH, avaliação de TDAH presencial, terapia para depressão, burnout, relacionamentos, adolescentes, brasileiros no exterior, Carla Suzana Marinho",
    canonical: `${SITE_URL}/`,
    ogLocale: "pt_BR",
    ogLocaleAlternate: "en_US",
    ogSiteName: "CSM Psicologia",
    ogDescription:
      "Psicóloga clínica e neuropsicóloga. Atendimento online para adolescentes e adultos em português e inglês."
  },
  skipLabel: "Pular para o conteúdo",
  brandSubtitle: "Psicóloga clínica e Neuropsicóloga",
  mobileHeaderTitle: "CSM Psicologia",
  mobileHeaderSubtitle: "Online e Dourados/MS",
  nav: {
    ariaMain: "Navegação principal",
    ariaSections: "Seções da página",
    items: [
      { label: "Sobre", href: "#sobre" },
      { label: "Atendimento", href: "#atendimento" },
      { label: "Consultório", href: "#consultorio" },
      { label: "Blog", href: "#blog" },
      { label: "Dúvidas", href: "#faq" }
    ],
    langSwitch: {
      label: "EN",
      href: "/en/",
      hreflang: "en",
      ariaLabel: "View this page in English"
    },
    ctaLabel: "Agendar",
    menuOpenLabel: "Abrir menu",
    menuCloseLabel: "Fechar menu"
  },
  hero: {
    id: "inicio",
    badge: "Atendimento psicológico",
    firstName: "Carla\u00A0Suzana",
    lastName: "Marinho",
    lead: "Sessões online, acolhedoras e sigilosas, em português e inglês.",
    factsAria: "Diferenciais do atendimento",
    facts: [
      "Ansiedade, TDAH e sobrecarga emocional",
      "Relacionamentos e família",
      "12+ anos de experiência clínica"
    ],
    actionsAria: "Ações principais",
    primaryCta: "Agendar pelo WhatsApp",
    secondaryCta: "Conhecer minha abordagem",
    secondaryHref: "#sobre",
    mediaAria: "Consultório de psicologia",
    mainPhotoAlt: "Carla Suzana Marinho, psicóloga clínica",
    logoAlt: "Logo CSM Psicologia - Carla Suzana Marinho",
    noteLabel: "Terapia online",
    noteText: "Sessões online, acolhedoras e sigilosas, em português e inglês."
  },
  care: {
    id: "atendimento",
    kicker: "Quem posso ajudar",
    title: "Encontre o cuidado que conversa com sua fase",
    subtitle: "Clique em um tema para ler uma orientação inicial e conhecer caminhos de cuidado.",
    focusAria: "Informações rápidas",
    focus: [
      {
        tag: "Modalidade",
        value: "Online",
        note: "Atendimento com sigilo e combinados claros.",
        href: "/temas/terapia-online.html"
      },
      {
        tag: "Idiomas",
        value: "PT / EN",
        note: "Para quem precisa transitar entre português e inglês.",
        href: "/temas/atendimento-em-portugues-e-ingles.html"
      }
    ],
    gridId: "temas-cuidado",
    moreLabel: "Saiba mais",
    services: [
      {
        tag: "TDAH",
        title: "Atenção, organização e autocobrança",
        description:
          "TDAH não é falta de esforço. É viver com uma mente que muitas vezes funciona em um ritmo diferente.",
        href: "/temas/tdah.html"
      },
      {
        tag: "Ansiedade",
        title: "Preocupação, medo e corpo em alerta",
        description:
          "Nem toda ansiedade é visível. Às vezes ela aparece como preocupação constante ou uma mente que não desliga.",
        href: "/temas/ansiedade.html"
      },
      {
        tag: "Depressão",
        title: "Desânimo, isolamento e perda de energia",
        description:
          "A depressão vai muito além da tristeza. Pode surgir como cansaço constante, culpa ou dificuldade para sentir prazer.",
        href: "/temas/depressao.html"
      },
      {
        tag: "Burnout",
        title: "Sobrecarga emocional e burnout",
        description: "Você sente que está sempre dando conta de tudo... até não conseguir mais?",
        href: "/temas/burnout.html"
      },
      {
        tag: "Relações",
        title: "Relacionamentos e família",
        description:
          "Relacionamentos saudáveis também se constroem. Conflitos, limites e culpa podem gerar sofrimento.",
        href: "/temas/relacionamentos.html"
      },
      {
        tag: "Adolescentes",
        title: "Atendimento para adolescentes",
        description:
          "A adolescência é uma fase de muitas mudanças e desafios. Um espaço de escuta ajuda a atravessá-la.",
        href: "/temas/adolescentes.html"
      },
      {
        tag: "Exterior",
        title: "Brasileiros no exterior",
        description:
          "Morar fora transforma a vida - e desperta desafios emocionais que nem sempre são visíveis.",
        href: "/temas/brasileiros-no-exterior.html"
      }
    ]
  },
  stripAria: "Prévia visual do consultório",
  stripAlts: [
    "Carla Suzana Marinho em pé no consultório",
    "Carla Suzana Marinho em atendimento online",
    "Carla Suzana Marinho sentada na poltrona do consultório",
    "Carla Suzana Marinho, psicóloga clínica",
    "Carla Suzana Marinho estudando com notebook",
    "Retrato de Carla Suzana Marinho",
    "Carla Suzana Marinho em foto externa",
    "Carla Suzana Marinho sorrindo no consultório",
    "Carla Suzana Marinho sorrindo na poltrona",
    "Carla Suzana Marinho no consultório com vestido azul",
    "Carla Suzana Marinho em atendimento no consultório",
    "Carla Suzana Marinho em momento de estudo"
  ],
  about: {
    id: "sobre",
    kicker: "Sobre a profissional",
    title: "Prazer, sou Carla Suzana Marinho.",
    lead: "Psicóloga clínica, neuropsicóloga e terapeuta cognitivo-comportamental.",
    paragraphs: [
      "Sou psicóloga clínica formada pela UFGD, neuropsicóloga pela IBNeuro e terapeuta cognitivo-comportamental pela PUC-PR. Há mais de 12 anos acompanho adolescentes, adultos e famílias em sua jornada de cuidado com a saúde mental.",
      "Minha trajetória também inclui formação em Desenvolvimento Humano e Aprendizagem pela Unesp - Bauru e muitos anos de atuação com crianças, adolescentes, famílias e contexto escolar. Essa vivência ampliou minha compreensão sobre desenvolvimento humano, relações familiares, comportamento, aprendizagem e saúde emocional ao longo das diferentes fases da vida.",
      "Ao longo dos anos, acompanhei pessoas em diferentes momentos de suas histórias, tanto no Brasil quanto no exterior, atendendo brasileiros e estrangeiros em diferentes contextos culturais. Essa experiência ampliou meu olhar para desafios relacionados à adaptação, pertencimento, identidade e construção de novos caminhos.",
      "Além da psicologia, sou esposa, mãe, cristã e alguém que acredita profundamente no potencial de crescimento, amadurecimento e transformação das pessoas."
    ],
    moreLinkLabel: "Ler trajetória completa",
    moreLinkHref: "/sobre.html"
  },
  profile: {
    aria: "Perfil profissional",
    photoAlt: "Carla Suzana Marinho, psicóloga clínica",
    eyebrow: "Abordagem",
    title: "Terapia como espaço seguro de acolhimento, autoconhecimento e transformação.",
    lead: "Acredito que a terapia vai além do alívio dos sintomas. Ela pode ajudar cada pessoa a viver com mais clareza, equilíbrio e propósito.",
    bullets: [
      "Atendimento online.",
      "Português e Inglês.",
      "Mais de 12 anos de experiência clínica.",
      "Neuropsicologia.",
      "Experiência com adolescentes e adultos.",
      "Atendimento para brasileiros no exterior."
    ],
    note: "Atendimento online e presencial em Dourados/MS para avaliação de TDAH."
  },
  quickAnswers: {
    id: "respostas-rapidas",
    kicker: "Respostas rápidas",
    title: "Dúvidas comuns em uma frase",
    items: [
      {
        question: "Carla atende online?",
        answer:
          "Sim. O atendimento é online, por videochamada, para adolescentes e adultos em qualquer cidade do Brasil ou do exterior."
      },
      {
        question: "Atende em inglês?",
        answer:
          "Sim. As sessões podem ser em português ou inglês, conforme a língua em que você se sente mais à vontade."
      },
      {
        question: "Atende brasileiros no exterior?",
        answer:
          "Sim. Atendo brasileiros que vivem em outros países, com terapia online em português e atenção aos desafios de morar fora."
      },
      {
        question: "Faz avaliação de TDAH?",
        answer:
          "Sim. A terapia é online; a avaliação de TDAH é feita presencialmente em Dourados/MS. Os detalhes são combinados pelo WhatsApp."
      }
    ]
  },
  credibility: {
    id: "credibilidade",
    kicker: "Por que confiar no cuidado",
    title: "Transparência sobre formação e forma de trabalho",
    subtitle:
      "Sem depoimentos de pacientes, por respeito ao sigilo. Aqui você encontra as informações que ajudam a decidir com segurança.",
    items: [
      {
        tag: "Formação",
        title: "Psicóloga clínica e neuropsicóloga",
        description:
          "Graduação em Psicologia pela UFGD, neuropsicologia pela IBNeuro e terapia cognitivo-comportamental pela PUC-PR."
      },
      {
        tag: "Abordagem",
        title: "Terapia cognitivo-comportamental (TCC)",
        description:
          "Escuta acolhedora e baseada em evidências, focada em pensamentos, emoções e padrões do dia a dia."
      },
      {
        tag: "Experiência",
        title: "Mais de 12 anos de clínica",
        description: "Acompanhamento de adolescentes, adultos e famílias, no Brasil e no exterior."
      },
      {
        tag: "Idiomas",
        title: "Português e inglês",
        description: "Sessões na língua em que você se sente mais à vontade para se expressar."
      },
      {
        tag: "Cidade e modalidade",
        title: "Online e Dourados/MS",
        description:
          "Terapia online para todo o Brasil e exterior; avaliação de TDAH presencial em Dourados/MS."
      },
      {
        tag: "Limites e primeira conversa",
        title: "Cuidado ético e claro",
        description:
          "Não substitui urgência ou emergência. Na primeira conversa, acolhemos sua demanda e combinamos os próximos passos com calma."
      }
    ]
  },
  session: {
    kicker: "Primeira sessão",
    title: "Como começa o processo terapêutico?",
    photoAlt: "Carla Suzana Marinho em ambiente de atendimento online",
    steps: [
      {
        num: "1",
        title: "Acolhimento",
        description:
          "Você fala sobre o momento atual, suas dúvidas e o que motivou a busca por terapia."
      },
      {
        num: "2",
        title: "Compreensão da demanda",
        description:
          "Observamos padrões de pensamentos, emoções, rotina e relações que aparecem no sofrimento."
      },
      {
        num: "3",
        title: "Plano de cuidado",
        description:
          "Combinamos próximos passos possíveis, sempre respeitando seu ritmo e sua história."
      }
    ]
  },
  payments: {
    kicker: "Pagamentos",
    title: "Opções para Brasil e exterior",
    subtitle:
      "Após a confirmação do horário, os dados de pagamento são enviados em conversa privada, com orientação clara sobre prazo, comprovante e moeda.",
    cards: [
      {
        tag: "Brasil",
        title: "Pagamento via Pix",
        description:
          "Para pacientes no Brasil, o pagamento pode ser feito por Pix. A chave e os dados necessários são informados pelo WhatsApp no momento do agendamento.",
        bullets: ["Confirmação do horário", "Envio da chave Pix", "Comprovante na conversa"]
      },
      {
        tag: "Exterior",
        title: "Pagamento internacional",
        description:
          "Para brasileiros no exterior, o pagamento pode ser combinado com instruções internacionais conforme país, moeda e plataforma disponível.",
        bullets: [
          "Dados enviados de forma privada",
          "Moeda e prazo combinados antes da sessão",
          "Taxas podem variar conforme banco ou plataforma"
        ],
        featured: true
      }
    ]
  },
  quote: {
    aria: "Mensagem da CSM Psicologia",
    ctaLabel: "Conversar sobre terapia",
    ctaHref: "#contato",
    isPortugueseHighlight: true
  },
  office: {
    id: "consultorio",
    kicker: "Consultório",
    title: "Ambiente pensado para acolher",
    description:
      "Um espaço reservado para escuta, elaboração e cuidado, com atendimento online e acolhimento profundo.",
    photoAlt: "Carla Suzana Marinho escrevendo em um livro no consultório"
  },
  local: {
    id: "dourados",
    kicker: "Dourados e região",
    title: "Psicóloga em Dourados/MS e terapia online",
    description:
      "Baseada em Dourados/MS, atendo online pessoas de todo o Brasil e brasileiros no exterior. Para quem está na região, a avaliação de TDAH também acontece presencialmente na cidade.",
    facts: [
      "Psicóloga em Dourados/MS",
      "Terapia online no Brasil e no mundo",
      "Avaliação de TDAH presencial em Dourados"
    ]
  },
  blog: {
    id: "blog",
    kicker: "Blog",
    title: "Textos para começar a entender seu cuidado emocional",
    subtitle:
      "Conteúdos introdutórios sobre terapia, TCC, ansiedade, TDAH, depressão e atendimento online para adultos.",
    allLabel: "Ver todos os artigos",
    allHref: "/blog/",
    posts: [
      {
        tag: "Terapia",
        title: "Por que fazer terapia mesmo quando a vida parece seguir?",
        description:
          "Um texto para entender terapia como cuidado contínuo, não apenas como último recurso.",
        href: "/blog/importancia-da-terapia.html"
      },
      {
        tag: "TCC",
        title: "Como funciona a terapia cognitivo-comportamental?",
        description:
          "Conheça a relação entre pensamentos, emoções e comportamentos no processo terapêutico.",
        href: "/blog/terapia-cognitivo-comportamental.html"
      },
      {
        tag: "Ansiedade",
        title: "Quando a ansiedade começa a pedir cuidado?",
        description: "Sinais de alerta para observar quando a preocupação vira peso na rotina.",
        href: "/blog/ansiedade-quando-buscar-terapia.html"
      },
      {
        tag: "TDAH",
        title: "TDAH em adultos: como a terapia pode ajudar?",
        description: "Organização, autocobrança e atenção vistos com acolhimento e estratégia.",
        href: "/blog/tdah-em-adultos-e-terapia.html"
      },
      {
        tag: "Depressão",
        title: "Depressão não é fraqueza: é pedido de cuidado",
        description: "Uma conversa sobre sofrimento emocional, energia baixa e busca por apoio.",
        href: "/blog/depressao-e-cuidado-emocional.html"
      },
      {
        tag: "Online",
        title: "Terapia online para brasileiros vivendo fora",
        description: "Como a escuta em português pode apoiar fases de adaptação e distância.",
        href: "/blog/terapia-online-para-brasileiros-fora.html"
      }
    ]
  },
  faq: {
    id: "faq",
    kicker: "Antes de agendar",
    title: "Dúvidas frequentes",
    items: [
      {
        question: "Como funciona a terapia online?",
        answers: [
          "As sessões são realizadas por videochamada, com o mesmo cuidado, acolhimento e sigilo do atendimento presencial. Basta um ambiente reservado e uma boa conexão com a internet (e um fone, se preferir)."
        ]
      },
      {
        question: "Como faço para agendar uma sessão?",
        answers: [
          "Basta entrar em contato pelo WhatsApp. Terei prazer em conversar com você, esclarecer suas dúvidas e verificar a disponibilidade de horários."
        ]
      },
      {
        question: "Você atende adolescentes?",
        answers: [
          "Sim. O atendimento é adaptado à fase do desenvolvimento e realizado em parceria com a família sempre que necessário, preservando o sigilo e o vínculo terapêutico do adolescente."
        ]
      },
      {
        question: "Você atende brasileiros que moram fora do Brasil?",
        answers: [
          "Sim. Atendo brasileiros que vivem em diferentes países, oferecendo terapia online em português, respeitando os desafios emocionais e culturais que fazem parte dessa experiência."
        ]
      },
      {
        question: "As sessões podem ser realizadas em inglês?",
        answers: [
          "Sim. Também realizo atendimentos em inglês, quando essa for a melhor forma de comunicação para o paciente."
        ]
      },
      {
        question: "Fé e psicoterapia",
        schemaQuestion: "Como a fé pode aparecer na psicoterapia?",
        answers: [
          "Sou psicóloga e cristã.",
          "Para algumas pessoas, a fé ocupa um lugar importante em sua história, em seus valores e na forma como compreendem suas experiências. Por fazer parte desse contexto, compreendo também aspectos da vivência cristã que podem aparecer naturalmente durante o processo terapêutico.",
          "Minha atuação profissional, entretanto, é fundamentada na Psicologia e conduzida de acordo com seus princípios técnicos e éticos. A psicoterapia não tem como objetivo direcionar crenças ou convicções religiosas.",
          "A fé, quando importante para o paciente, pode ser acolhida como parte de sua história e de seus valores, sempre com respeito à sua autonomia.",
          "Atendo pessoas cristãs, de outras crenças e também agnósticas, sempre com respeito e atenção às particularidades de cada pessoa."
        ]
      },
      {
        question: "Qual a duração das sessões?",
        answers: [
          "As sessões têm duração média de 50 minutos e, geralmente, acontecem uma vez por semana. A frequência é definida de acordo com a necessidade de cada caso."
        ]
      },
      {
        question: "Você atende convênios?",
        answers: [
          "Atualmente, os atendimentos são particulares. Caso seu convênio ofereça reembolso para consultas psicológicas, posso fornecer a documentação necessária para solicitação junto ao plano."
        ]
      },
      {
        question: "Preciso estar em Dourados para fazer terapia?",
        answers: [
          "Não. A terapia é online e atende pessoas de qualquer cidade do Brasil e do exterior. Estar em Dourados/MS só é necessário para a avaliação de TDAH, que é presencial."
        ]
      },
      {
        question: "Como funciona terapia para brasileiros no exterior?",
        answers: [
          "As sessões acontecem por videochamada, em português, com o horário combinado conforme o seu fuso. O cuidado considera os desafios de adaptação, pertencimento e distância de morar fora."
        ]
      },
      {
        question: "Qual a diferença entre terapia online e avaliação presencial de TDAH?",
        answers: [
          "A terapia online é um processo contínuo de acompanhamento por videochamada. A avaliação de TDAH é um processo específico, com etapas e instrumentos próprios, realizada presencialmente em Dourados/MS."
        ]
      },
      {
        question: "Posso fazer terapia em inglês?",
        answers: [
          "Sim. As sessões podem ser realizadas em inglês quando essa for a melhor forma de comunicação, e o idioma pode ser combinado ou alternado ao longo do processo."
        ]
      }
    ]
  },
  start: {
    id: "como-comecar",
    kicker: "Como começar",
    title: "Três passos simples para a primeira conversa",
    subtitle:
      "Sem formulário e sem burocracia. O contato inicial é direto pelo WhatsApp, no seu tempo.",
    steps: [
      {
        num: "1",
        title: "Chame no WhatsApp",
        description:
          "Envie uma mensagem contando, em poucas linhas, o que motivou a busca por terapia."
      },
      {
        num: "2",
        title: "Veja disponibilidade e formato",
        description:
          "Conversamos sobre horários, fuso quando necessário e se será terapia online ou avaliação presencial."
      },
      {
        num: "3",
        title: "Combine a primeira sessão",
        description:
          "Agendamos a primeira sessão ou avaliação conforme o seu caso, com combinados claros."
      }
    ],
    ctaLabel: "Começar pelo WhatsApp"
  },
  contact: {
    id: "contato",
    kicker: "Contato",
    title: "Vamos conversar?",
    locationNote: "Atendimento em Dourados/MS e online",
    socialAria: "Redes sociais",
    whatsappTitle: "Atendimento pelo WhatsApp",
    whatsappLead: "Me chame aqui no WhatsApp, respondo em breve. Ou, se preferir, envie um e-mail.",
    whatsappCta: "Conversar no WhatsApp"
  },
  footer: {
    roleLine: "Carla Suzana Marinho - Psicóloga clínica",
    quoteLine:
      "Tudo o que é verdadeiro, respeitável, justo, puro, amável e de boa fama ocupe o pensamento.",
    linksAria: "Links de contato",
    emailLabel: "E-mail"
  }
};

export const homeEn: HomeContent = {
  lang: "en",
  mainId: "content",
  whatsappHref: CONTACT.whatsappEn,
  meta: {
    title: "Carla Suzana Marinho | Psychologist online and in Dourados/MS",
    description:
      "Online therapy in English and Portuguese with Carla Suzana Marinho, clinical psychologist in Dourados/MS. Support for anxiety, ADHD, depression and burnout.",
    keywords:
      "online therapy, English-speaking psychologist, Brazilian psychologist online, Portuguese-speaking therapist, therapy for anxiety, ADHD in adults, therapy for depression, burnout therapy, therapy for Brazilians abroad, psychologist Dourados MS, CBT, Carla Suzana Marinho",
    canonical: `${SITE_URL}/en/`,
    ogLocale: "en_US",
    ogLocaleAlternate: "pt_BR",
    ogSiteName: "CSM Psychology",
    ogDescription:
      "Online therapy for teenagers and adults in English and Portuguese, in Brazil and abroad."
  },
  skipLabel: "Skip to content",
  brandSubtitle: "Clinical psychologist and neuropsychologist",
  mobileHeaderTitle: "CSM Psychology",
  mobileHeaderSubtitle: "Online and Dourados/MS",
  nav: {
    ariaMain: "Main navigation",
    ariaSections: "Page sections",
    items: [
      { label: "About", href: "#about" },
      { label: "Care", href: "#care" },
      { label: "Office", href: "#office" },
      { label: "Blog", href: "#blog" },
      { label: "FAQ", href: "#faq" }
    ],
    langSwitch: {
      label: "PT-BR",
      href: "/",
      hreflang: "pt-BR",
      ariaLabel: "Ver esta página em português do Brasil"
    },
    ctaLabel: "Book",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu"
  },
  hero: {
    id: "home",
    badge: "Online psychological care",
    firstName: "Carla\u00A0Suzana",
    lastName: "Marinho",
    lead: "Clinical psychologist and neuropsychologist in Dourados/MS. Online therapy for teenagers and adults, in Portuguese and English, for Brazilians in Brazil and abroad.",
    factsAria: "Care highlights",
    facts: [
      "Anxiety, ADHD and emotional overload",
      "Relationships and family",
      "12+ years of clinical experience"
    ],
    actionsAria: "Primary actions",
    primaryCta: "Book on WhatsApp",
    secondaryCta: "Explore my approach",
    secondaryHref: "#about",
    mediaAria: "Psychology office",
    mainPhotoAlt: "Carla Suzana Marinho, clinical psychologist",
    logoAlt: "CSM Psicologia logo - Carla Suzana Marinho",
    noteLabel: "Online therapy",
    noteText: "Video sessions with confidentiality and clear agreements."
  },
  care: {
    id: "care",
    kicker: "Who I can help",
    title: "Find care that speaks to your current season",
    subtitle: "Each topic opens an introductory page with initial guidance and paths for care.",
    focusAria: "Quick information",
    focus: [
      {
        tag: "Format",
        value: "Online",
        note: "Confidential sessions with clear agreements.",
        href: "/en/topics/online-therapy.html"
      },
      {
        tag: "Languages",
        value: "PT / EN",
        note: "For people who need to move between Portuguese and English.",
        href: "/en/topics/portuguese-english.html"
      }
    ],
    gridId: "topics-care",
    moreLabel: "Learn more",
    services: [
      {
        tag: "ADHD",
        title: "Attention, organization and self-criticism",
        description:
          "ADHD is not lack of effort. It is living with a mind that often works at a different pace.",
        href: "/en/topics/adhd.html"
      },
      {
        tag: "Anxiety",
        title: "Worry, fear and a body on alert",
        description:
          "Not all anxiety is visible. Sometimes it appears as constant worry or a mind that cannot switch off.",
        href: "/en/topics/anxiety.html"
      },
      {
        tag: "Depression",
        title: "Low mood, isolation and loss of energy",
        description:
          "Depression goes far beyond sadness. It may appear as constant fatigue, guilt or difficulty feeling pleasure.",
        href: "/en/topics/depression.html"
      },
      {
        tag: "Burnout",
        title: "Emotional overload and burnout",
        description: "Do you feel like you are always handling everything... until you cannot anymore?",
        href: "/en/topics/burnout.html"
      },
      {
        tag: "Relationships",
        title: "Relationships and family",
        description:
          "Healthy relationships are also built. Conflicts, limits and guilt can create suffering.",
        href: "/en/topics/relationships.html"
      },
      {
        tag: "Teenagers",
        title: "Therapy for teenagers",
        description:
          "Adolescence is a time of many changes and challenges. A listening space can help them go through it.",
        href: "/en/topics/teenagers.html"
      },
      {
        tag: "Abroad",
        title: "Brazilians abroad",
        description:
          "Living abroad transforms life - and awakens emotional challenges that are not always visible.",
        href: "/en/topics/brazilians-abroad.html"
      }
    ]
  },
  stripAria: "Office visual preview",
  stripAlts: [
    "Carla Suzana Marinho standing in the office",
    "Carla Suzana Marinho in online therapy",
    "Carla Suzana Marinho seated in the office armchair",
    "Carla Suzana Marinho, clinical psychologist",
    "Carla Suzana Marinho studying with a notebook",
    "Portrait of Carla Suzana Marinho",
    "Carla Suzana Marinho in an outdoor portrait",
    "Carla Suzana Marinho smiling in the office",
    "Carla Suzana Marinho smiling in the armchair",
    "Carla Suzana Marinho in the office wearing a blue dress",
    "Carla Suzana Marinho in the office",
    "Carla Suzana Marinho studying"
  ],
  about: {
    id: "about",
    kicker: "About the professional",
    title: "Nice to meet you. I am Carla Suzana Marinho.",
    lead: "Clinical psychologist, neuropsychologist and cognitive behavioral therapist.",
    paragraphs: [
      "I hold a Psychology degree from UFGD, a Neuropsychology specialization from IBNeuro and training in Cognitive Behavioral Therapy from PUC-PR. For more than 12 years, I have supported teenagers, adults and families in mental health care.",
      "My background also includes Human Development and Learning training at Unesp - Bauru and many years of work with children, teenagers, families and school contexts. This experience broadened my understanding of human development, family relationships, behavior, learning and emotional health across different stages of life.",
      "Over the years, I have accompanied people at different moments of their stories, both in Brazil and abroad, working with Brazilians and foreigners in different cultural contexts. This experience broadened my perspective on adaptation, belonging, identity and the construction of new paths.",
      "Beyond psychology, I am a wife, mother, Christian and someone who deeply believes in people's potential for growth, maturity and transformation."
    ]
  },
  profile: {
    aria: "Professional profile",
    photoAlt: "Carla Suzana Marinho, clinical psychologist",
    eyebrow: "Approach",
    title: "Therapy as a safe space for listening, self-knowledge and meaningful change.",
    lead: "I see therapy as more than symptom relief. It can help each person live with more clarity, balance and purpose.",
    bullets: [
      "Online care.",
      "Portuguese and English.",
      "More than 12 years of clinical experience.",
      "Neuropsychology.",
      "Experience with teenagers and adults.",
      "Care for Brazilians living abroad."
    ],
    note: "Online care and in-person ADHD assessment in Dourados/MS."
  },
  quickAnswers: {
    id: "quick-answers",
    kicker: "Quick answers",
    title: "Common questions in one line",
    items: [
      {
        question: "Do you offer online sessions?",
        answer:
          "Yes. Care is online, by video call, for teenagers and adults anywhere in Brazil or abroad."
      },
      {
        question: "Do you work in English?",
        answer:
          "Yes. Sessions can be in Portuguese or English, in the language in which you feel more comfortable."
      },
      {
        question: "Do you work with Brazilians abroad?",
        answer:
          "Yes. I work with Brazilians living in other countries, with online therapy in Portuguese and attention to the challenges of living abroad."
      },
      {
        question: "Do you do ADHD assessment?",
        answer:
          "Yes. Therapy is online; the ADHD assessment is done in person in Dourados/MS. Details are arranged on WhatsApp."
      }
    ]
  },
  credibility: {
    id: "credibility",
    kicker: "Why you can trust this care",
    title: "Transparency about training and how I work",
    subtitle:
      "No patient testimonials, out of respect for confidentiality. Here you find the information that helps you decide with confidence.",
    items: [
      {
        tag: "Training",
        title: "Clinical psychologist and neuropsychologist",
        description:
          "Psychology degree from UFGD, neuropsychology from IBNeuro and cognitive behavioral therapy from PUC-PR."
      },
      {
        tag: "Approach",
        title: "Cognitive behavioral therapy (CBT)",
        description:
          "Warm, evidence-based listening focused on thoughts, emotions and everyday patterns."
      },
      {
        tag: "Experience",
        title: "More than 12 years in clinical practice",
        description: "Support for teenagers, adults and families, in Brazil and abroad."
      },
      {
        tag: "Languages",
        title: "Portuguese and English",
        description: "Sessions in the language in which you feel more comfortable expressing yourself."
      },
      {
        tag: "City and format",
        title: "Online and Dourados/MS",
        description:
          "Online therapy for anywhere; in-person ADHD assessment in Dourados/MS, Brazil."
      },
      {
        tag: "Limits and first talk",
        title: "Ethical and clear care",
        description:
          "It does not replace urgent or emergency care. In the first talk, your concern is welcomed and next steps are agreed calmly."
      }
    ]
  },
  session: {
    kicker: "First session",
    title: "How does the therapeutic process begin?",
    photoAlt: "Carla Suzana Marinho in an online therapy environment",
    steps: [
      {
        num: "1",
        title: "Welcoming",
        description:
          "You talk about your current moment, your questions and what led you to seek therapy."
      },
      {
        num: "2",
        title: "Understanding the concern",
        description:
          "We observe patterns of thoughts, emotions, routine and relationships that appear in suffering."
      },
      {
        num: "3",
        title: "Care plan",
        description:
          "We discuss possible next steps, always respecting your pace and your story."
      }
    ]
  },
  payments: {
    kicker: "Payments",
    title: "Options for Brazil and abroad",
    subtitle:
      "After the appointment time is confirmed, payment details are sent privately, with clear guidance about deadline, receipt and currency.",
    cards: [
      {
        tag: "Brazil",
        title: "Payment by Pix",
        description:
          "For patients in Brazil, payment can be made by Pix. The Pix key and required details are shared by WhatsApp when scheduling.",
        bullets: [
          "Appointment confirmation",
          "Pix key sent privately",
          "Receipt shared in the conversation"
        ]
      },
      {
        tag: "Abroad",
        title: "International payment",
        description:
          "For Brazilians living abroad, payment can be arranged with international instructions according to country, currency and available platform.",
        bullets: [
          "Details sent privately",
          "Currency and deadline agreed before the session",
          "Fees may vary by bank or platform"
        ],
        featured: true
      }
    ]
  },
  quote: {
    aria: "CSM Psychology message",
    ctaLabel: "Talk about therapy",
    ctaHref: "#contact",
    isPortugueseHighlight: false,
    textEn: "It is good to be at peace with yourself. It is good to be in psychotherapy."
  },
  office: {
    id: "office",
    kicker: "Office",
    title: "An environment designed to welcome",
    description:
      "A reserved space for listening, reflection and care, with online sessions and attentive support.",
    photoAlt: "Carla Suzana Marinho writing in a book at the office"
  },
  local: {
    id: "dourados",
    kicker: "Dourados and region",
    title: "Psychologist in Dourados/MS and online therapy",
    description:
      "Based in Dourados/MS, Brazil, I work online with people anywhere in Brazil and with Brazilians abroad. For those in the region, ADHD assessment also happens in person in the city.",
    facts: [
      "Psychologist in Dourados/MS",
      "Online therapy across Brazil and abroad",
      "In-person ADHD assessment in Dourados"
    ]
  },
  blog: {
    id: "blog",
    kicker: "Blog",
    title: "Texts to begin understanding emotional care",
    subtitle:
      "Introductory content about therapy, CBT, anxiety, ADHD, depression and online therapy.",
    allLabel: "View all articles",
    allHref: "/en/blog/",
    posts: [
      {
        tag: "Therapy",
        title: "Why consider therapy even when life seems to go on?",
        description: "Therapy as ongoing care, not only as a last resort.",
        href: "/en/blog/why-therapy-matters.html"
      },
      {
        tag: "CBT",
        title: "How does cognitive behavioral therapy work?",
        description: "An introduction to the link between thoughts, emotions and behavior.",
        href: "/en/blog/how-cognitive-behavioral-therapy-works.html"
      },
      {
        tag: "Anxiety",
        title: "When does anxiety begin to ask for care?",
        description: "Common signs that worry has become heavy in daily life.",
        href: "/en/blog/anxiety-when-to-seek-therapy.html"
      },
      {
        tag: "ADHD",
        title: "ADHD in adults: how can therapy help?",
        description: "Organization, attention and self-criticism with care and strategy.",
        href: "/en/blog/adhd-in-adults-and-therapy.html"
      },
      {
        tag: "Depression",
        title: "Depression is not weakness. It is a call for care.",
        description: "A conversation about emotional pain, low energy and professional support.",
        href: "/en/blog/depression-and-emotional-care.html"
      },
      {
        tag: "Online",
        title: "Online therapy for Brazilians living abroad",
        description: "How being heard in Portuguese can support adaptation and distance.",
        href: "/en/blog/online-therapy-for-brazilians-abroad.html"
      }
    ]
  },
  faq: {
    id: "faq",
    kicker: "Before scheduling",
    title: "Frequently asked questions",
    items: [
      {
        question: "How does online therapy work?",
        answers: [
          "Sessions are held by video call, with the same care, warmth and confidentiality as in-person therapy. You only need a private setting and a good internet connection (and headphones if you prefer)."
        ]
      },
      {
        question: "How do I schedule a session?",
        answers: [
          "Just get in touch through WhatsApp. I will be glad to talk with you, answer your questions and check available appointment times."
        ]
      },
      {
        question: "Do you work with teenagers?",
        answers: [
          "Yes. Care is adapted to the teenager's stage of development and carried out in partnership with the family whenever necessary, while preserving confidentiality and the therapeutic bond."
        ]
      },
      {
        question: "Do you work with Brazilians living outside Brazil?",
        answers: [
          "Yes. I work with Brazilians living in different countries, offering online therapy in Portuguese and respecting the emotional and cultural challenges that are part of this experience."
        ]
      },
      {
        question: "Can sessions be held in English?",
        answers: [
          "Yes. I also offer sessions in English when that is the best form of communication for the patient."
        ]
      },
      {
        question: "How long are sessions?",
        answers: [
          "Sessions last about 50 minutes and usually take place once a week. Frequency is defined according to each case's needs."
        ]
      },
      {
        question: "Do you accept health insurance?",
        answers: [
          "Currently, sessions are private. If your health insurance offers reimbursement for psychological consultations, I can provide the required documentation for your request to the plan."
        ]
      },
      {
        question: "Do I need to be in Dourados to do therapy?",
        answers: [
          "No. Therapy is online and available for people anywhere in Brazil and abroad. Being in Dourados/MS is only needed for the ADHD assessment, which is in person."
        ]
      },
      {
        question: "How does therapy for Brazilians abroad work?",
        answers: [
          "Sessions take place by video call, in Portuguese, at a time arranged for your time zone. Care considers the challenges of adaptation, belonging and distance that come with living abroad."
        ]
      },
      {
        question: "What is the difference between online therapy and in-person ADHD assessment?",
        answers: [
          "Online therapy is an ongoing process of support by video call. The ADHD assessment is a specific process, with its own steps and instruments, carried out in person in Dourados/MS."
        ]
      },
      {
        question: "Can I do therapy in English?",
        answers: [
          "Yes. Sessions can be held in English when that is the best form of communication, and the language can be agreed on or alternated throughout the process."
        ]
      }
    ]
  },
  start: {
    id: "how-to-start",
    kicker: "How to start",
    title: "Three simple steps to the first talk",
    subtitle:
      "No forms and no bureaucracy. The first contact is straight through WhatsApp, at your own pace.",
    steps: [
      {
        num: "1",
        title: "Message on WhatsApp",
        description: "Send a message with a few lines about what led you to look for therapy."
      },
      {
        num: "2",
        title: "Check availability and format",
        description:
          "We talk about times, time zone when needed, and whether it will be online therapy or an in-person assessment."
      },
      {
        num: "3",
        title: "Arrange the first session",
        description:
          "We schedule the first session or assessment according to your case, with clear agreements."
      }
    ],
    ctaLabel: "Start on WhatsApp"
  },
  contact: {
    id: "contact",
    kicker: "Contact",
    title: "Let's talk?",
    locationNote: "Care in Dourados/MS and online",
    socialAria: "Social links",
    whatsappTitle: "Book through WhatsApp",
    whatsappLead: "Message me on WhatsApp and I'll reply soon. Or send an e-mail if you prefer.",
    whatsappCta: "Message on WhatsApp"
  },
  footer: {
    roleLine: "Carla Suzana Marinho - Clinical psychologist",
    quoteLine:
      "Whatever is true, honorable, just, pure, lovely and commendable, think about these things. Philippians 4:8",
    linksAria: "Contact links",
    emailLabel: "E-mail"
  }
};

export function buildHomeJsonLd(content: HomeContent) {
  const isPt = content.lang === "pt-BR";
  const ogImg = OG_IMAGES[content.lang].url;
  const pageUrl = content.meta.canonical;
  const websiteId = isPt ? `${SITE_URL}/#website` : `${SITE_URL}/en/#website`;
  const webpageId = isPt ? `${SITE_URL}/#webpage` : `${SITE_URL}/en/#webpage`;
  const faqId = isPt ? `${SITE_URL}/#faq` : `${SITE_URL}/en/#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: pageUrl,
        name: content.meta.ogSiteName,
        inLanguage: content.lang,
        description: isPt
          ? "Site da psicóloga clínica Carla Suzana Marinho."
          : "Website of clinical psychologist Carla Suzana Marinho.",
        publisher: { "@id": `${SITE_URL}/#psychologist` }
      },
      {
        "@type": ["Person", "Psychologist"],
        "@id": `${SITE_URL}/#psychologist`,
        name: CONTACT.name,
        alternateName: CONTACT.handle,
        jobTitle: isPt
          ? "Psicóloga clínica e Neuropsicóloga"
          : "Clinical Psychologist and Neuropsychologist",
        description: isPt
          ? "Psicóloga clínica, neuropsicóloga e terapeuta cognitivo-comportamental (TCC) com mais de 12 anos de experiência, com atendimento online em português e inglês."
          : "Clinical psychologist, neuropsychologist and cognitive behavioral therapist (CBT) with over 12 years of experience, offering online therapy in Portuguese and English.",
        url: pageUrl,
        image: `${SITE_URL}/assets/img/carla/carla-suzana-marinho-retrato.jpg`,
        telephone: CONTACT.phoneSchema,
        email: CONTACT.email,
        gender: "Female",
        knowsLanguage: ["pt-BR", "en"],
        knowsAbout: isPt
          ? [
              "TDAH",
              "Ansiedade",
              "Depressão",
              "Burnout",
              "Sobrecarga emocional",
              "Relacionamentos",
              "Adolescentes",
              "Neuropsicologia",
              "Terapia cognitivo-comportamental",
              "Terapia online"
            ]
          : [
              "ADHD",
              "Anxiety",
              "Depression",
              "Burnout",
              "Emotional overload",
              "Relationships",
              "Teenagers",
              "Neuropsychology",
              "Cognitive behavioral therapy",
              "Online therapy"
            ],
        alumniOf: SCHEMA_ALUMNI,
        worksFor: { "@id": `${SITE_URL}/#clinic` },
        areaServed: isPt
          ? [
              {
                "@type": "City",
                name: "Dourados",
                containedInPlace: { "@type": "AdministrativeArea", name: "Mato Grosso do Sul" }
              },
              { "@type": "Country", name: "Brasil" }
            ]
          : [
              { "@type": "City", name: "Dourados" },
              { "@type": "Country", name: "Brazil" }
            ],
        sameAs: SCHEMA_SAME_AS
      },
      {
        "@type": ["MedicalBusiness", "LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#clinic`,
        name: `${content.meta.ogSiteName} - ${CONTACT.name}`,
        url: pageUrl,
        image: ogImg,
        logo: `${SITE_URL}/assets/img/logo_psi_2.png`,
        telephone: CONTACT.phoneSchema,
        email: CONTACT.email,
        priceRange: "$$",
        currenciesAccepted: "BRL",
        paymentAccepted: isPt
          ? "Pix, transferência internacional"
          : "Pix, international transfer",
        medicalSpecialty: "Psychology",
        availableLanguage: ["Portuguese", "English"],
        address: {
          "@type": "PostalAddress",
          streetAddress: CONTACT.address.street,
          addressLocality: CONTACT.address.city,
          addressRegion: CONTACT.address.region,
          addressCountry: CONTACT.address.country
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: CONTACT.address.latitude,
          longitude: CONTACT.address.longitude
        },
        founder: { "@id": `${SITE_URL}/#psychologist` },
        areaServed: isPt
          ? [
              { "@type": "City", name: "Dourados" },
              { "@type": "AdministrativeArea", name: "Mato Grosso do Sul" },
              { "@type": "Country", name: "Brasil" },
              "Brasileiros no exterior",
              "Pessoas que falam inglês"
            ]
          : [
              { "@type": "City", name: "Dourados" },
              { "@type": "Country", name: "Brazil" },
              "Brazilians abroad",
              "English-speaking people"
            ],
        sameAs: SCHEMA_SAME_AS,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: isPt ? "Atendimentos em psicologia" : "Psychology services",
          itemListElement: [
            ...content.care.focus.map((f) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: f.tag === "Modalidade" || f.tag === "Format"
                  ? (isPt ? "Terapia online" : "Online therapy")
                  : (isPt ? "Atendimento em português e inglês" : "Care in Portuguese and English"),
                url: `${SITE_URL}${f.href}`
              }
            })),
            ...content.care.services.map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.title,
                url: `${SITE_URL}${s.href}`
              }
            }))
          ]
        }
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: content.meta.title,
        isPartOf: { "@id": websiteId },
        about: { "@id": `${SITE_URL}/#psychologist` },
        inLanguage: content.lang,
        primaryImageOfPage: ogImg,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#hero-title", ".hero-lead", "#faq-title"]
        }
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: content.faq.items.map((item) => ({
          "@type": "Question",
          name: item.schemaQuestion ?? item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answers.join(" ")
          }
        }))
      }
    ]
  };
}
