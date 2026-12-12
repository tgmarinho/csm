export interface TopicFaq {
  question: string;
  answer: string;
  schemaAnswer: string;
}

export interface TopicPageData {
  slug: string;
  lang: "pt-BR" | "en";
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  hreflangPt: string;
  hreflangEn: string;
  ogTitle: string;
  ogDescription: string;
  twitterDescription: string;
  breadcrumbLabel: string;
  articleMeta: string;
  headline: string;
  lead: string;
  bodyHtml: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  faqHeadingId: string;
  faqHeading: string;
  faqs: TopicFaq[];
  schemaAbout: { "@type": string; name: string };
  schemaDescription: string;
  schemaName: string;
  lastReviewed: string;
}

export const ptTopics: TopicPageData[] = [
  {
    "slug": "adolescentes",
    "lang": "pt-BR",
    "title": "Terapia online para adolescentes | Carla Suzana Marinho",
    "description": "Terapia online para adolescentes com Carla Suzana Marinho, psicóloga em Dourados/MS. Apoio para ansiedade, autoestima e conflitos, em português e inglês.",
    "keywords": "terapia para adolescentes, psicóloga para adolescentes, terapia online adolescentes, saúde mental na adolescência, ansiedade na adolescência, autoestima adolescente, psicóloga Dourados MS",
    "canonical": "https://csmpsicologia.com/temas/adolescentes.html",
    "hreflangPt": "https://csmpsicologia.com/temas/adolescentes.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/teenagers.html",
    "ogTitle": "Terapia online para adolescentes | Carla Suzana Marinho",
    "ogDescription": "Atendimento psicológico online para adolescentes, em português e inglês, com psicóloga clínica e neuropsicóloga.",
    "twitterDescription": "Atendimento psicológico online para adolescentes, em português e inglês.",
    "breadcrumbLabel": "Adolescentes",
    "articleMeta": "Adolescentes",
    "headline": "Terapia online para adolescentes",
    "lead": "A adolescência é uma fase de muitas mudanças e desafios.",
    "bodyHtml": "<p>Questões emocionais, ansiedade, autoestima, dificuldades escolares, conflitos familiares ou sociais podem impactar esse período. O atendimento oferece um espaço de escuta, acolhimento e desenvolvimento de recursos para enfrentar essa fase com mais segurança.</p>\n        <h2>Como a terapia ajuda o adolescente</h2>\n        <p>No atendimento online, o adolescente encontra um espaço de escuta, acolhimento e desenvolvimento de recursos para enfrentar essa fase. Trabalhamos a compreensão das emoções, o fortalecimento da autoestima, o manejo da ansiedade e a construção de formas mais saudáveis de lidar com pressões escolares, sociais e familiares.</p>\n        <h2>Sinais de que o adolescente pode precisar de apoio</h2>\n        <ul>\n          <li>Ansiedade, tristeza ou irritabilidade frequentes.</li>\n          <li>Isolamento social e afastamento da família.</li>\n          <li>Queda no rendimento e desmotivação escolar.</li>\n          <li>Autoestima baixa e autocrítica intensa.</li>\n          <li>Conflitos frequentes em casa ou com amigos.</li>\n        </ul>\n        <p>O processo respeita o ritmo de cada adolescente e envolve os responsáveis no combinado inicial, preservando o sigilo das sessões. Não substitui avaliação individual.</p>",
    "ctaTitle": "Quer saber mais sobre atendimento para adolescentes?",
    "ctaText": "Envie uma mensagem para agendar uma conversa. Atendimento online, em português e inglês.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-adolescentes",
    "faqHeading": "Dúvidas frequentes sobre terapia para adolescentes",
    "faqs": [
      {
        "question": "Terapia online funciona para adolescentes?",
        "answer": "Sim. A terapia online funciona bem para adolescentes, que costumam se sentir à vontade no formato por videochamada, com o mesmo sigilo do atendimento presencial. O espaço acolhe questões emocionais, ansiedade, autoestima e conflitos.",
        "schemaAnswer": "Sim. A terapia online funciona bem para adolescentes, que costumam se sentir à vontade no formato por videochamada, com o mesmo sigilo do atendimento presencial. O espaço acolhe questões emocionais, ansiedade, autoestima e conflitos, ajudando a atravessar essa fase com mais segurança. O agendamento é feito pelo WhatsApp em wa.me/5567996882030."
      },
      {
        "question": "A partir de que idade o adolescente pode fazer terapia?",
        "answer": "O atendimento é voltado para adolescentes e adultos. Para menores de idade, é necessário o consentimento dos responsáveis, que participam do combinado inicial. O conteúdo das sessões é preservado, respeitando o sigilo e a confiança do adolescente.",
        "schemaAnswer": "O atendimento é voltado para adolescentes e adultos. Para menores de idade, é necessário o consentimento dos responsáveis, que participam do combinado inicial. O conteúdo das sessões é preservado, respeitando o sigilo e a confiança do adolescente."
      },
      {
        "question": "Como agendar um atendimento para adolescentes?",
        "answer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos.",
        "schemaAnswer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos."
      }
    ],
    "schemaAbout": {
      "@type": "Thing",
      "name": "Saúde mental na adolescência"
    },
    "schemaDescription": "Atendimento psicológico online para adolescentes com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga.",
    "schemaName": "Terapia online para adolescentes",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "ansiedade",
    "lang": "pt-BR",
    "title": "Terapia online para ansiedade | Carla Suzana Marinho",
    "description": "Terapia online para ansiedade com Carla Suzana Marinho, psicóloga em Dourados/MS. Cuidado para preocupação, medo e corpo em alerta, em português e inglês.",
    "keywords": "terapia para ansiedade, psicóloga para ansiedade, terapia online ansiedade, tratamento para ansiedade, ansiedade generalizada, TCC para ansiedade, psicóloga Dourados MS",
    "canonical": "https://csmpsicologia.com/temas/ansiedade.html",
    "hreflangPt": "https://csmpsicologia.com/temas/ansiedade.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/anxiety.html",
    "ogTitle": "Terapia online para ansiedade | Carla Suzana Marinho",
    "ogDescription": "Atendimento psicológico online para ansiedade, em português e inglês, com psicóloga clínica e neuropsicóloga.",
    "twitterDescription": "Atendimento psicológico online para ansiedade, em português e inglês.",
    "breadcrumbLabel": "Ansiedade",
    "articleMeta": "Ansiedade",
    "headline": "Terapia online para ansiedade",
    "lead": "Nem toda ansiedade é visível.",
    "bodyHtml": "<p>Às vezes ela aparece como preocupação constante, dificuldade para relaxar, medo de errar, excesso de responsabilidade ou uma mente que simplesmente não consegue desligar. A terapia ajuda a compreender esses padrões e construir uma vida com mais leveza e equilíbrio.</p>\n        <h2>Como a terapia ajuda com a ansiedade</h2>\n        <p>No atendimento online, com base na terapia cognitivo-comportamental (TCC), observamos o que aumenta a ansiedade, o que a mantém ativa e quais respostas podem apoiar a regulação no dia a dia. O objetivo não é eliminar toda preocupação, e sim ampliar recursos para atravessar situações difíceis com mais consciência e calma.</p>\n        <h2>Sinais de que a ansiedade pede cuidado</h2>\n        <ul>\n          <li>Preocupação que não desliga, mesmo sem um motivo claro.</li>\n          <li>Dificuldade para dormir, relaxar ou se concentrar.</li>\n          <li>Sintomas físicos frequentes, como taquicardia e tensão.</li>\n          <li>Evitação de situações, pessoas ou compromissos por medo.</li>\n          <li>Cansaço emocional que o descanso não recupera.</li>\n        </ul>\n        <p>O processo respeita o ritmo de cada pessoa e não substitui avaliação individual. Em situações de risco ou urgência, procure imediatamente os serviços de emergência da sua região (no Brasil, CVV 188).</p>",
    "ctaTitle": "Quer cuidar da ansiedade?",
    "ctaText": "Envie uma mensagem para agendar uma conversa. Atendimento online, em português e inglês.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-ansiedade",
    "faqHeading": "Dúvidas frequentes sobre terapia para ansiedade",
    "faqs": [
      {
        "question": "Terapia online funciona para ansiedade?",
        "answer": "Sim. A terapia online para ansiedade é eficaz e acontece por videochamada, com o mesmo sigilo do atendimento presencial. A TCC ajuda a identificar gatilhos, reduzir a preocupação excessiva e desenvolver formas mais saudáveis de lidar com o medo e a tensão.",
        "schemaAnswer": "Sim. A terapia online para ansiedade é eficaz e acontece por videochamada, com o mesmo sigilo do atendimento presencial. A abordagem cognitivo-comportamental (TCC) ajuda a identificar gatilhos, reduzir a preocupação excessiva e desenvolver formas mais saudáveis de lidar com o medo e a tensão."
      },
      {
        "question": "Quando a ansiedade precisa de acompanhamento psicológico?",
        "answer": "Quando a preocupação se torna constante, atrapalha o sono, o trabalho ou os relacionamentos, ou vem acompanhada de sintomas físicos como taquicardia, tensão e cansaço.",
        "schemaAnswer": "Quando a preocupação se torna constante, atrapalha o sono, o trabalho ou os relacionamentos, ou vem acompanhada de sintomas físicos como taquicardia, tensão e cansaço. Buscar terapia nesses momentos ajuda a recuperar equilíbrio antes que o sofrimento aumente."
      },
      {
        "question": "Como agendar uma consulta para ansiedade?",
        "answer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos.",
        "schemaAnswer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalCondition",
      "name": "Ansiedade"
    },
    "schemaDescription": "Atendimento psicológico online para ansiedade com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga.",
    "schemaName": "Terapia online para ansiedade",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "atendimento-em-portugues-e-ingles",
    "lang": "pt-BR",
    "title": "Atendimento em português e inglês | Carla Suzana Marinho",
    "description": "Atendimento psicológico em português e inglês com Carla Suzana Marinho. Sessões que respeitam a língua em que a pessoa se sente mais à vontade para se expressar.",
    "keywords": "terapia em português, terapia em inglês, psicóloga que atende em inglês, terapia online bilíngue",
    "canonical": "https://csmpsicologia.com/temas/atendimento-em-portugues-e-ingles.html",
    "hreflangPt": "https://csmpsicologia.com/temas/atendimento-em-portugues-e-ingles.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/portuguese-english.html",
    "ogTitle": "Atendimento em português e inglês | Carla Suzana Marinho",
    "ogDescription": "Terapia em português e inglês, respeitando a língua em que a pessoa se sente mais à vontade para se expressar.",
    "twitterDescription": "Terapia em português e inglês.",
    "breadcrumbLabel": "Português e inglês",
    "articleMeta": "Idiomas",
    "headline": "Atendimento em português e inglês",
    "lead": "O atendimento pode acontecer em português ou inglês, respeitando a língua em que você se sente mais à vontade para se expressar.",
    "bodyHtml": "<p>Algumas pessoas acessam melhor sua história, seus vínculos e sua linguagem emocional em português. Outras, por rotina, escola, trabalho ou contexto de vida, conseguem organizar melhor certas experiências em inglês. A escolha do idioma pode fazer parte do cuidado.</p>\n        <h2>Quando o idioma faz diferença</h2>\n        <p>O idioma não é apenas tradução. Ele influencia o modo como a pessoa nomeia emoções, relata situações, pensa, sente vergonha ou pede ajuda. Em terapia, poder escolher ou alternar entre português e inglês pode tornar a comunicação mais espontânea e precisa.</p>\n        <p>Minha trajetória também inclui experiência com crianças e adolescentes brasileiros que falam português, mas que, por viverem em outro contexto cultural ou escolar, se sentem mais à vontade para se expressar em inglês. Nesses casos, o diferencial de conseguir transitar entre os dois idiomas aparece com força: a escuta pode acompanhar a língua que a pessoa escolhe para nomear o que sente, sem perder de vista sua história, sua família e suas referências culturais.</p>\n        <h2>Para quem é indicado</h2>\n        <ul>\n          <li>Pessoas que desejam falar em português sobre sua história, família e vínculos.</li>\n          <li>Pessoas que se sentem mais à vontade para organizar experiências em inglês.</li>\n          <li>Famílias brasileiras em contexto bilíngue que percebem essa alternância de idioma.</li>\n        </ul>\n        <p>Se o seu foco principal é a experiência de morar fora, você também pode ler a página sobre <a href=\"/temas/brasileiros-no-exterior.html\">terapia online para brasileiros no exterior</a>.</p>",
    "ctaTitle": "Quer atendimento em português ou inglês?",
    "ctaText": "Envie uma mensagem para conversar sobre idioma de preferência e disponibilidade.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-idiomas",
    "faqHeading": "Dúvidas frequentes sobre idiomas",
    "faqs": [
      {
        "question": "As sessões podem ser realizadas em inglês?",
        "answer": "Sim. Também realizo atendimentos em inglês, quando essa for a melhor forma de comunicação para o paciente.",
        "schemaAnswer": "Sim. Também realizo atendimentos em inglês, quando essa for a melhor forma de comunicação para o paciente."
      },
      {
        "question": "Posso alternar entre português e inglês?",
        "answer": "Sim. Quando fizer sentido para o processo, o idioma pode ser combinado ou alternado de acordo com a forma como você se sente mais confortável para se expressar.",
        "schemaAnswer": "Sim. Quando fizer sentido para o processo, o idioma pode ser combinado ou alternado de acordo com a forma como você se sente mais confortável para se expressar."
      },
      {
        "question": "Esse atendimento ajuda quem vive em contexto bilíngue?",
        "answer": "Pode ajudar quando a pessoa transita entre português e inglês na escola, no trabalho, na família ou no convívio social, e precisa de uma escuta sensível a essa experiência.",
        "schemaAnswer": "Pode ajudar quando a pessoa transita entre português e inglês na escola, no trabalho, na família ou no convívio social, e precisa de uma escuta sensível a essa experiência."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalTherapy",
      "name": "Psicoterapia em português e inglês"
    },
    "schemaDescription": "Atendimento psicológico em português e inglês com Carla Suzana Marinho. Sessões que respeitam a língua em que a pessoa se sente mais à vontade para se expressar.",
    "schemaName": "Atendimento em português e inglês",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "brasileiros-no-exterior",
    "lang": "pt-BR",
    "title": "Terapia online para brasileiros no exterior | Carla Suzana Marinho",
    "description": "Terapia online para brasileiros no exterior com Carla Suzana Marinho, psicóloga em Dourados/MS. Apoio para saudade, adaptação e identidade.",
    "keywords": "terapia para brasileiros no exterior, psicóloga brasileira no exterior, saudade e adaptação cultural, pertencimento, expatriados, imigração e saúde mental, psicóloga Dourados MS",
    "canonical": "https://csmpsicologia.com/temas/brasileiros-no-exterior.html",
    "hreflangPt": "https://csmpsicologia.com/temas/brasileiros-no-exterior.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/brazilians-abroad.html",
    "ogTitle": "Terapia online para brasileiros no exterior | Carla Suzana Marinho",
    "ogDescription": "Atendimento psicológico online para brasileiros no exterior, com foco em saudade, adaptação, pertencimento e identidade.",
    "twitterDescription": "Atendimento psicológico online para brasileiros no exterior.",
    "breadcrumbLabel": "Brasileiros no exterior",
    "articleMeta": "Brasileiros no exterior",
    "headline": "Terapia online para brasileiros no exterior",
    "lead": "Morar fora transforma a vida - e também desperta desafios emocionais que nem sempre são visíveis.",
    "bodyHtml": "<p>Saudade, adaptação cultural, solidão, mudanças na identidade, relacionamentos e pressão para \"dar certo\" ou mesmo sentimentos de culpa ou inadequação quando tudo dá certo podem tornar esse processo mais difícil.</p>\n        <h2>Os desafios de viver longe do Brasil</h2>\n        <p>Longe da rede de apoio, é comum sentir que precisa segurar tudo sozinho. A distância da família, a barreira do idioma, o recomeço profissional e o choque cultural pesam mesmo em quem escolheu essa mudança. Falar sobre isso na sua própria língua faz diferença: algumas emoções só ganham nome no idioma em que fomos criados.</p>\n        <h2>Como a terapia online ajuda</h2>\n        <p>A terapia online oferece um espaço de acolhimento para elaborar saudade, luto migratório, pertencimento, identidade e rotina emocional no novo país. O cuidado respeita sua história e o momento que você está vivendo, sem minimizar as perdas e reinvenções que podem acompanhar a experiência de morar fora.</p>\n        <ul>\n          <li>Saudade e sensação de não pertencer a lugar nenhum.</li>\n          <li>Solidão e afastamento da rede de apoio.</li>\n          <li>Estresse de adaptação cultural e do idioma.</li>\n          <li>Culpa por estar longe da família.</li>\n          <li>Pressão para \"dar certo\" e medo de decepcionar.</li>\n        </ul>\n        <p>O atendimento é online, de qualquer país, com horários combinados conforme o seu fuso. O processo respeita o ritmo de cada pessoa e não substitui avaliação individual.</p>",
    "ctaTitle": "Vive fora do Brasil?",
    "ctaText": "Envie uma mensagem para agendar uma conversa. Atendimento online com horários combinados conforme seu fuso.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-brasileiros",
    "faqHeading": "Dúvidas frequentes sobre terapia para brasileiros no exterior",
    "faqs": [
      {
        "question": "Como funciona a terapia online para quem mora fora do Brasil?",
        "answer": "A terapia acontece por videochamada, de qualquer país, com o mesmo sigilo do atendimento presencial. O cuidado considera saudade, adaptação cultural, solidão, pertencimento e identidade.",
        "schemaAnswer": "A terapia acontece por videochamada, de qualquer país, com o mesmo sigilo do atendimento presencial. O cuidado considera saudade, adaptação cultural, solidão, pertencimento e identidade. O agendamento é feito pelo WhatsApp em wa.me/5567996882030."
      },
      {
        "question": "O atendimento respeita o fuso horário de outros países?",
        "answer": "Sim. Os horários são combinados considerando o fuso do país onde você mora, para que a sessão aconteça em um momento tranquilo da sua rotina. É possível ajustar a agenda conforme a sua realidade no exterior.",
        "schemaAnswer": "Sim. Os horários são combinados considerando o fuso do país onde você mora, para que a sessão aconteça em um momento tranquilo da sua rotina. É possível ajustar a agenda conforme a sua realidade no exterior."
      },
      {
        "question": "Como agendar terapia sendo brasileiro no exterior?",
        "answer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, para adolescentes e adultos, de qualquer país.",
        "schemaAnswer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, para adolescentes e adultos, de qualquer país."
      }
    ],
    "schemaAbout": {
      "@type": "Thing",
      "name": "Saúde emocional de brasileiros no exterior"
    },
    "schemaDescription": "Atendimento psicológico online para brasileiros no exterior com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga.",
    "schemaName": "Terapia online para brasileiros no exterior",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "burnout",
    "lang": "pt-BR",
    "title": "Terapia online para burnout | Carla Suzana Marinho",
    "description": "Terapia online para burnout e sobrecarga com Carla Suzana Marinho, psicóloga em Dourados/MS. Cuidado para exaustão, estresse e autocobrança.",
    "keywords": "terapia para burnout, psicóloga para burnout, terapia online burnout, esgotamento profissional, sobrecarga emocional, estresse no trabalho, psicóloga Dourados MS",
    "canonical": "https://csmpsicologia.com/temas/burnout.html",
    "hreflangPt": "https://csmpsicologia.com/temas/burnout.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/burnout.html",
    "ogTitle": "Terapia online para burnout | Carla Suzana Marinho",
    "ogDescription": "Atendimento psicológico online para burnout e esgotamento, em português e inglês, com psicóloga clínica e neuropsicóloga.",
    "twitterDescription": "Atendimento psicológico online para burnout e esgotamento, em português e inglês.",
    "breadcrumbLabel": "Burnout",
    "articleMeta": "Burnout",
    "headline": "Terapia online para burnout",
    "lead": "Você sente que está sempre dando conta de tudo... até não conseguir mais?",
    "bodyHtml": "<p>A sobrecarga emocional pode levar ao esgotamento físico e mental, afetando o trabalho, os relacionamentos e a qualidade de vida. Ela pode atingir qualquer pessoa, independente do ambiente ou fase da vida.</p>\n        <h2>O que é burnout</h2>\n        <p>Já o burnout está relacionado ao esgotamento decorrente do contexto de trabalho e pode ser percebido como exaustão extrema, baixa realização e distanciamento profissional. Diferente do cansaço comum, ele não passa apenas com uma folga: é um desgaste acumulado que exige olhar para a rotina, as exigências e a forma como você se cobra.</p>\n        <h2>Como a terapia ajuda com o burnout</h2>\n        <p>No atendimento online, buscamos compreender as causas desse desgaste e desenvolver formas mais saudáveis de viver. Trabalhamos o reconhecimento dos sinais de esgotamento, a construção de limites, o manejo do estresse e a retomada gradual de atividades que trazem sentido e descanso real.</p>\n        <ul>\n          <li>Exaustão que não melhora nem depois de descansar.</li>\n          <li>Irritabilidade, desânimo e sensação de sobrecarga constante.</li>\n          <li>Distanciamento ou cinismo em relação ao trabalho.</li>\n          <li>Queda de rendimento e sensação de baixa realização.</li>\n          <li>Sintomas físicos como insônia, dores e tensão.</li>\n        </ul>\n        <p>O processo respeita o ritmo de cada pessoa e não substitui avaliação individual. Em situações de risco ou urgência, procure imediatamente os serviços de emergência da sua região. No Brasil, o CVV atende gratuitamente pelo telefone 188, 24 horas por dia.</p>",
    "ctaTitle": "Sua rotina tem pesado demais?",
    "ctaText": "Envie uma mensagem para agendar uma conversa. Atendimento online, em português e inglês.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-burnout",
    "faqHeading": "Dúvidas frequentes sobre terapia para burnout",
    "faqs": [
      {
        "question": "Terapia online funciona para burnout?",
        "answer": "Sim. A terapia online para burnout acontece por videochamada, com o mesmo sigilo do atendimento presencial. O trabalho ajuda a compreender as causas do esgotamento, recuperar energia e reconstruir limites mais saudáveis entre vida e trabalho.",
        "schemaAnswer": "Sim. A terapia online para burnout acontece por videochamada, com o mesmo sigilo do atendimento presencial. O trabalho ajuda a compreender as causas do esgotamento, recuperar energia e reconstruir limites mais saudáveis entre vida e trabalho. O agendamento é feito pelo WhatsApp em wa.me/5567996882030."
      },
      {
        "question": "Qual a diferença entre burnout e cansaço comum?",
        "answer": "O cansaço comum melhora com descanso. O burnout é um esgotamento persistente, geralmente ligado ao contexto de trabalho, que se manifesta como exaustão extrema, distanciamento e queda no senso de realização, e não passa apenas com uma folga.",
        "schemaAnswer": "O cansaço comum melhora com descanso. O burnout é um esgotamento persistente, geralmente ligado ao contexto de trabalho, que se manifesta como exaustão extrema, distanciamento e queda no senso de realização, e não passa apenas com uma folga. Quando esse desgaste se mantém, a terapia ajuda a recuperar equilíbrio."
      },
      {
        "question": "Como agendar um atendimento para burnout?",
        "answer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês. Em situações de risco ou urgência, procure os serviços de emergência da sua região; no Brasil, o CVV atende pelo 188.",
        "schemaAnswer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos. Em situações de risco ou urgência, procure os serviços de emergência da sua região; no Brasil, o CVV atende pelo 188."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalCondition",
      "name": "Burnout / Esgotamento profissional"
    },
    "schemaDescription": "Atendimento psicológico online para burnout e esgotamento com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga.",
    "schemaName": "Terapia online para burnout",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "depressao",
    "lang": "pt-BR",
    "title": "Terapia online para depressão | Carla Suzana Marinho",
    "description": "Terapia online para depressão com Carla Suzana Marinho, psicóloga em Dourados/MS. Espaço de cuidado para desânimo, culpa e perda de prazer.",
    "keywords": "terapia para depressão, psicóloga para depressão, terapia online depressão, tratamento para depressão, tristeza persistente, desânimo e falta de prazer, psicóloga Dourados MS",
    "canonical": "https://csmpsicologia.com/temas/depressao.html",
    "hreflangPt": "https://csmpsicologia.com/temas/depressao.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/depression.html",
    "ogTitle": "Terapia online para depressão | Carla Suzana Marinho",
    "ogDescription": "Atendimento psicológico online para depressão, em português e inglês, com psicóloga clínica e neuropsicóloga.",
    "twitterDescription": "Atendimento psicológico online para depressão, em português e inglês.",
    "breadcrumbLabel": "Depressão",
    "articleMeta": "Depressão",
    "headline": "Terapia online para depressão",
    "lead": "A depressão vai muito além da tristeza.",
    "bodyHtml": "<p>Ela pode surgir como cansaço constante, perda de motivação, culpa, dificuldade para sentir prazer ou sensação de estar apenas sobrevivendo. A terapia oferece um espaço seguro para compreender esse sofrimento e construir caminhos para recuperar o bem-estar.</p>\n        <h2>Como a terapia ajuda com a depressão</h2>\n        <p>No atendimento online, a terapia oferece um espaço seguro para dar nome ao que dói, entender o que sustenta esse estado e reconstruir a rotina em passos possíveis. Não se trata de \"pensar positivo\", e sim de recuperar recursos internos, retomar atividades que fazem sentido e cuidar da relação consigo mesmo com mais gentileza.</p>\n        <h2>Sinais de que a depressão pede cuidado</h2>\n        <ul>\n          <li>Tristeza ou vazio que persistem por semanas.</li>\n          <li>Perda de interesse e prazer no que antes era importante.</li>\n          <li>Cansaço constante, mesmo após descanso.</li>\n          <li>Alterações de sono, apetite e concentração.</li>\n          <li>Culpa, autocrítica intensa ou sensação de incapacidade.</li>\n        </ul>\n        <p>O processo respeita o ritmo de cada pessoa e não substitui avaliação individual. Em situações de risco ou urgência, procure imediatamente os serviços de emergência da sua região. No Brasil, o CVV atende gratuitamente pelo telefone 188, 24 horas por dia.</p>",
    "ctaTitle": "Você não precisa passar por isso sozinho",
    "ctaText": "Envie uma mensagem para agendar uma conversa. Atendimento online, em português e inglês.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-depressao",
    "faqHeading": "Dúvidas frequentes sobre terapia para depressão",
    "faqs": [
      {
        "question": "Terapia online funciona para depressão?",
        "answer": "Sim. A terapia online para depressão é eficaz e acontece por videochamada, com o mesmo sigilo do atendimento presencial. O acompanhamento ajuda a compreender o sofrimento, retomar o cuidado consigo e reconstruir gradualmente a motivação e o prazer.",
        "schemaAnswer": "Sim. A terapia online para depressão é eficaz e acontece por videochamada, com o mesmo sigilo do atendimento presencial. O acompanhamento ajuda a compreender o sofrimento, retomar o cuidado consigo e reconstruir gradualmente a motivação e o prazer. O agendamento é feito pelo WhatsApp em wa.me/5567996882030."
      },
      {
        "question": "Qual a diferença entre tristeza e depressão?",
        "answer": "A tristeza é passageira e reativa a situações da vida. A depressão é mais duradoura e afeta o funcionamento: cansaço constante, perda de interesse, culpa, alterações de sono e apetite e dificuldade para sentir prazer por semanas.",
        "schemaAnswer": "A tristeza é passageira e reativa a situações da vida. A depressão é mais duradoura e afeta o funcionamento: cansaço constante, perda de interesse, culpa, alterações de sono e apetite e dificuldade para sentir prazer por semanas. Quando esses sinais persistem, buscar terapia faz diferença."
      },
      {
        "question": "Como agendar um atendimento para depressão?",
        "answer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês. Em situações de risco ou urgência, procure os serviços de emergência da sua região; no Brasil, o CVV atende pelo 188.",
        "schemaAnswer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos. Em situações de risco ou urgência, procure imediatamente os serviços de emergência da sua região; no Brasil, o CVV atende pelo 188."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalCondition",
      "name": "Depressão"
    },
    "schemaDescription": "Atendimento psicológico online para depressão com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga.",
    "schemaName": "Terapia online para depressão",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "relacionamentos",
    "lang": "pt-BR",
    "title": "Terapia online para relacionamentos e família | Carla Suzana Marinho",
    "description": "Terapia online para relacionamentos e família com Carla Suzana Marinho, psicóloga em Dourados/MS. Cuidado com limites, conflitos e vínculos.",
    "keywords": "terapia para relacionamentos, terapia online relacionamentos, conflitos familiares, dependência emocional, dificuldade de impor limites, comunicação no casal, psicóloga Dourados MS",
    "canonical": "https://csmpsicologia.com/temas/relacionamentos.html",
    "hreflangPt": "https://csmpsicologia.com/temas/relacionamentos.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/relationships.html",
    "ogTitle": "Terapia online para relacionamentos e família | Carla Suzana Marinho",
    "ogDescription": "Atendimento psicológico online para relacionamentos e família, em português e inglês, com psicóloga clínica e neuropsicóloga.",
    "twitterDescription": "Atendimento psicológico online para relacionamentos e família, em português e inglês.",
    "breadcrumbLabel": "Relacionamentos",
    "articleMeta": "Relacionamentos",
    "headline": "Terapia online para relacionamentos e família",
    "lead": "Relacionamentos saudáveis também se constroem.",
    "bodyHtml": "<p>A vontade de construir bons relacionamentos com as pessoas que fazem parte da nossa vida pode, muitas vezes, nos levar a um ponto em que não saibamos mais como agir, reagir ou compreender os comportamentos e falas à nossa volta.</p>\n        <h2>Quando os vínculos começam a pesar</h2>\n        <p>Conflitos, dificuldade em estabelecer limites, culpa, dependência emocional ou problemas familiares podem gerar muito sofrimento. Às vezes o desgaste aparece no casal, às vezes na relação com pais, filhos ou amigos - e é comum sentir que se dá muito e se recebe pouco, ou que a paz depende de sempre agradar o outro.</p>\n        <h2>Como a terapia ajuda com os relacionamentos</h2>\n        <p>A terapia ajuda a compreender essas dinâmicas e desenvolver relações mais conscientes, respeitosas e equilibradas. Mesmo sendo individual, o trabalho olha para os seus padrões de vínculo, a forma como você comunica necessidades e como pode estabelecer limites sem culpa.</p>\n        <ul>\n          <li>Conflitos frequentes e dificuldade de comunicação.</li>\n          <li>Dificuldade de dizer não e de impor limites.</li>\n          <li>Culpa constante e sensação de responsabilidade pelo outro.</li>\n          <li>Dependência emocional e medo de perder a relação.</li>\n          <li>Padrões que se repetem em diferentes vínculos.</li>\n        </ul>\n        <p>O processo respeita o ritmo de cada pessoa e não substitui avaliação individual.</p>",
    "ctaTitle": "Quer olhar para seus vínculos?",
    "ctaText": "Envie uma mensagem para agendar uma conversa. Atendimento online, em português e inglês.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-relacionamentos",
    "faqHeading": "Dúvidas frequentes sobre terapia para relacionamentos",
    "faqs": [
      {
        "question": "Terapia online ajuda em questões de relacionamento?",
        "answer": "Sim. A terapia online ajuda a compreender padrões de vínculo, melhorar a comunicação e estabelecer limites mais saudáveis, mesmo quando o atendimento é individual. Acontece por videochamada, com o mesmo sigilo do presencial.",
        "schemaAnswer": "Sim. A terapia online ajuda a compreender padrões de vínculo, melhorar a comunicação e estabelecer limites mais saudáveis, mesmo quando o atendimento é individual. Acontece por videochamada, com o mesmo sigilo do presencial. O agendamento é feito pelo WhatsApp em wa.me/5567996882030."
      },
      {
        "question": "Preciso ir acompanhado para tratar questões de relacionamento?",
        "answer": "Não. O atendimento é individual e ajuda você a entender a sua parte nas relações, lidar com conflitos, culpa e dependência emocional e desenvolver formas mais conscientes de se relacionar, mesmo sem a presença da outra pessoa.",
        "schemaAnswer": "Não. O atendimento é individual e ajuda você a entender a sua parte nas relações, lidar com conflitos, culpa e dependência emocional e desenvolver formas mais conscientes de se relacionar, mesmo sem a presença da outra pessoa."
      },
      {
        "question": "Como agendar um atendimento sobre relacionamentos?",
        "answer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos.",
        "schemaAnswer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos."
      }
    ],
    "schemaAbout": {
      "@type": "Thing",
      "name": "Relacionamentos e família"
    },
    "schemaDescription": "Atendimento psicológico online para relacionamentos e família com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga.",
    "schemaName": "Terapia online para relacionamentos e família",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "tdah",
    "lang": "pt-BR",
    "title": "Terapia online para TDAH | Carla Suzana Marinho",
    "description": "Terapia online para TDAH com Carla Suzana Marinho, psicóloga em Dourados/MS. Foco em organização e regulação; avaliação presencial.",
    "keywords": "terapia para TDAH, psicóloga para TDAH, terapia online TDAH, avaliação neuropsicológica TDAH, déficit de atenção, desatenção e hiperatividade, psicóloga Dourados MS",
    "canonical": "https://csmpsicologia.com/temas/tdah.html",
    "hreflangPt": "https://csmpsicologia.com/temas/tdah.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/adhd.html",
    "ogTitle": "Terapia online para TDAH | Carla Suzana Marinho",
    "ogDescription": "Atendimento psicológico online para TDAH, em português e inglês, com psicóloga clínica e neuropsicóloga.",
    "twitterDescription": "Atendimento psicológico online para TDAH, em português e inglês.",
    "breadcrumbLabel": "TDAH",
    "articleMeta": "TDAH",
    "headline": "Terapia online para TDAH",
    "lead": "TDAH não é falta de esforço. É viver com uma mente que muitas vezes funciona em um ritmo diferente.",
    "bodyHtml": "<p>Se você sente dificuldade para organizar a rotina, manter o foco, concluir tarefas ou lidar com a sensação constante de estar sobrecarregado, a terapia te ajuda a compreender seu funcionamento e desenvolver estratégias mais eficazes para o dia a dia.</p>\n        <h2>Como a terapia ajuda com o TDAH</h2>\n        <p>No atendimento online, o objetivo é entender como o seu funcionamento se manifesta no dia a dia e traduzir isso em estratégias práticas. Trabalhamos organização da rotina, quebra de tarefas grandes em passos possíveis, manejo da procrastinação e regulação emocional, sempre respeitando o seu jeito de pensar em vez de tentar encaixá-lo em um padrão que não é o seu.</p>\n        <h2>Sinais de que o TDAH pede cuidado</h2>\n        <ul>\n          <li>Dificuldade constante para organizar a rotina e manter o foco.</li>\n          <li>Tarefas iniciadas que raramente são concluídas.</li>\n          <li>Sensação de estar sempre sobrecarregado ou atrasado.</li>\n          <li>Impulsividade que afeta decisões, dinheiro ou relacionamentos.</li>\n          <li>Autocrítica e frustração por não render como gostaria.</li>\n        </ul>\n        <p>Também realizo avaliações para TDAH, atualmente disponíveis apenas na modalidade presencial. O processo respeita o ritmo de cada pessoa e não substitui avaliação individual.</p>",
    "ctaTitle": "Quer conversar sobre TDAH?",
    "ctaText": "Envie uma mensagem para agendar uma conversa. Atendimento online, em português e inglês.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-tdah",
    "faqHeading": "Dúvidas frequentes sobre terapia para TDAH",
    "faqs": [
      {
        "question": "Terapia online funciona para TDAH?",
        "answer": "Sim. A terapia online para TDAH acontece por videochamada, com o mesmo sigilo do atendimento presencial. O trabalho ajuda a criar estratégias de organização, foco e regulação emocional, ajustadas ao seu funcionamento, e a reduzir a autocrítica que costuma acompanhar o transtorno.",
        "schemaAnswer": "Sim. A terapia online para TDAH acontece por videochamada, com o mesmo sigilo do atendimento presencial. O trabalho ajuda a criar estratégias de organização, foco e regulação emocional, ajustadas ao seu funcionamento, e a reduzir a autocrítica que costuma acompanhar o transtorno. O agendamento é feito pelo WhatsApp em wa.me/5567996882030."
      },
      {
        "question": "A terapia substitui a avaliação neuropsicológica para TDAH?",
        "answer": "Não. A terapia cuida do dia a dia, das estratégias e do sofrimento emocional, enquanto a avaliação neuropsicológica investiga o diagnóstico de forma estruturada. As avaliações para TDAH estão disponíveis apenas na modalidade presencial.",
        "schemaAnswer": "Não. A terapia cuida do dia a dia, das estratégias e do sofrimento emocional, enquanto a avaliação neuropsicológica investiga o diagnóstico de forma estruturada. As avaliações para TDAH estão disponíveis apenas na modalidade presencial; a terapia de acompanhamento acontece online."
      },
      {
        "question": "Como agendar um atendimento para TDAH?",
        "answer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos.",
        "schemaAnswer": "O agendamento pode ser feito pelo WhatsApp em wa.me/5567996882030. O atendimento é online, em português e inglês, para adolescentes e adultos."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalCondition",
      "name": "Transtorno de Déficit de Atenção e Hiperatividade (TDAH)"
    },
    "schemaDescription": "Atendimento psicológico online para TDAH com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga.",
    "schemaName": "Terapia online para TDAH",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "terapia-online",
    "lang": "pt-BR",
    "title": "Terapia online | Carla Suzana Marinho",
    "description": "Terapia online com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga em Dourados/MS. Sessões por videochamada, com sigilo, privacidade e combinados claros.",
    "keywords": "terapia online, psicóloga online, atendimento psicológico online, psicoterapia por videochamada, psicóloga Dourados MS",
    "canonical": "https://csmpsicologia.com/temas/terapia-online.html",
    "hreflangPt": "https://csmpsicologia.com/temas/terapia-online.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/online-therapy.html",
    "ogTitle": "Terapia online | Carla Suzana Marinho",
    "ogDescription": "Sessões por videochamada, com cuidado, acolhimento e sigilo, para adolescentes e adultos.",
    "twitterDescription": "Atendimento psicológico online por videochamada.",
    "breadcrumbLabel": "Terapia online",
    "articleMeta": "Modalidade",
    "headline": "Terapia online",
    "lead": "As sessões são realizadas por videochamada, com o mesmo cuidado, acolhimento e sigilo do atendimento presencial.",
    "bodyHtml": "<p>A terapia online oferece um espaço reservado para falar sobre o que está difícil, compreender padrões emocionais e construir estratégias possíveis para o dia a dia. Com a internet, podemos nos aproximar mais ainda e cuidar do que realmente importa. Basta estar em um ambiente privado, com boa conexão de internet e, se preferir, usar fone de ouvido para mais privacidade.</p>\n        <h2>O que define a modalidade online</h2>\n        <p>O atendimento online é voltado para adolescentes e adultos que precisam de um formato flexível, sem abrir mão de privacidade, vínculo terapêutico e continuidade do cuidado. O foco desta modalidade é organizar ambiente, videochamada, horário, frequência e combinados para que a sessão aconteça com segurança.</p>\n        <p>Já atendi pessoas que vivem nos Estados Unidos, Alemanha, Espanha e Portugal. Podemos conciliar nossos horários com cuidado para encontrar um momento possível para as sessões, e será um prazer te atender também.</p>\n        <p>Quando a questão principal é viver fora do Brasil, a página sobre <a href=\"/temas/brasileiros-no-exterior.html\">brasileiros no exterior</a> aprofunda esse recorte. Quando o ponto central é escolher entre português e inglês, a página de <a href=\"/temas/atendimento-em-portugues-e-ingles.html\">atendimento em português e inglês</a> explica melhor esse diferencial.</p>\n        <h2>Como começa o processo</h2>\n        <ul>\n          <li>Você entra em contato pelo WhatsApp para verificar disponibilidade.</li>\n          <li>Combinamos horário, fuso quando necessário, formato da videochamada e orientações iniciais.</li>\n          <li>Na sessão, acolhemos sua demanda e construímos próximos passos com calma.</li>\n        </ul>\n        <p>O processo respeita o ritmo de cada pessoa e não substitui avaliação individual. Em situações de risco ou urgência, procure imediatamente os serviços de emergência da sua região.</p>",
    "ctaTitle": "Quer agendar uma sessão online?",
    "ctaText": "Envie uma mensagem para conversar sobre disponibilidade e formato da sessão online.",
    "ctaButton": "Agendar pelo WhatsApp",
    "faqHeadingId": "faq-terapia-online",
    "faqHeading": "Dúvidas frequentes sobre terapia online",
    "faqs": [
      {
        "question": "A terapia online tem sigilo?",
        "answer": "Sim. As sessões seguem os mesmos princípios de cuidado, acolhimento e sigilo do atendimento presencial.",
        "schemaAnswer": "Sim. As sessões seguem os mesmos princípios de cuidado, acolhimento e sigilo do atendimento presencial."
      },
      {
        "question": "O que preciso para a sessão?",
        "answer": "Um ambiente reservado, boa conexão com a internet e, se possível, fone de ouvido para maior privacidade.",
        "schemaAnswer": "Um ambiente reservado, boa conexão com a internet e, se possível, fone de ouvido para maior privacidade."
      },
      {
        "question": "Como faço para agendar?",
        "answer": "Basta entrar em contato pelo WhatsApp. A disponibilidade de horários, inclusive para quem vive em outro país, e os próximos passos são combinados em conversa privada.",
        "schemaAnswer": "Basta entrar em contato pelo WhatsApp em wa.me/5567996882030. A disponibilidade de horários, inclusive para quem vive em outro país, e os próximos passos são combinados em conversa privada."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalTherapy",
      "name": "Psicoterapia online"
    },
    "schemaDescription": "Terapia online com Carla Suzana Marinho, psicóloga clínica e neuropsicóloga em Dourados/MS. Sessões por videochamada, com sigilo, privacidade e combinados claros.",
    "schemaName": "Terapia online",
    "lastReviewed": "2026-08-07"
  }
];

export const enTopics: TopicPageData[] = [
  {
    "slug": "adhd",
    "lang": "en",
    "title": "Online therapy for ADHD | Carla Suzana Marinho",
    "description": "Online therapy for ADHD with Carla Suzana Marinho, psychologist in Dourados/MS. Support for focus, organization and emotional regulation.",
    "keywords": "online therapy for ADHD, ADHD psychologist, Brazilian psychologist, adult ADHD support, attention and focus therapy, online ADHD care, English and Portuguese therapy",
    "canonical": "https://csmpsicologia.com/en/topics/adhd.html",
    "hreflangPt": "https://csmpsicologia.com/temas/tdah.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/adhd.html",
    "ogTitle": "Online therapy for ADHD | Carla Suzana Marinho",
    "ogDescription": "Online therapy for ADHD in English and Portuguese, with a Brazilian clinical psychologist and neuropsychologist.",
    "twitterDescription": "Online therapy for ADHD in English and Portuguese, with a Brazilian clinical psychologist.",
    "breadcrumbLabel": "ADHD",
    "articleMeta": "ADHD",
    "headline": "Online therapy for ADHD",
    "lead": "Online therapy for ADHD helps teenagers and adults understand attention, organization, impulsivity and self-criticism - and build strategies that work in real life, in English or Portuguese.",
    "bodyHtml": "<p>ADHD often shows up in everyday life as difficulty starting tasks, staying focused, regulating emotions, organizing priorities or dealing with frustration. It can bring a heavy layer of self-criticism, as if effort were never enough. In therapy, these experiences are met with care, without reducing a person to a diagnosis.</p>\n        <h2>How therapy helps with ADHD</h2>\n        <p>In online sessions, we look at how attention, routine and emotion interact, and we build strategies that fit your context - not generic advice. The aim is to reduce overwhelm, support organization and ease the guilt that often surrounds ADHD. Therapy works alongside medical and neuropsychological evaluation, never in place of it. Sessions are available in English and Portuguese.</p>\n        <h2>Signs that ADHD may need support</h2>\n        <ul>\n          <li>Trouble starting or finishing tasks, even important ones.</li>\n          <li>Losing focus quickly or feeling scattered throughout the day.</li>\n          <li>Impulsivity in decisions, speech or spending.</li>\n          <li>Emotional swings and low tolerance for frustration.</li>\n          <li>Persistent self-criticism and a sense of underachieving.</li>\n        </ul>\n        <p>The process respects each person's rhythm and does not replace individual evaluation. Therapy can begin from the difficulties you notice, while a formal diagnosis is made by a qualified professional.</p>",
    "ctaTitle": "Would you like to talk about ADHD?",
    "ctaText": "Send a message to schedule a conversation. Care is online, in English and Portuguese.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-adhd",
    "faqHeading": "Frequently asked questions about therapy for ADHD",
    "faqs": [
      {
        "question": "Does online therapy help with ADHD?",
        "answer": "Yes. Online therapy helps teenagers and adults with ADHD build practical strategies for focus, organization, time and emotional regulation, by video call and with full confidentiality. Therapy does not replace medical evaluation, but works alongside it. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Yes. Online therapy helps teenagers and adults with ADHD build practical strategies for focus, organization, time and emotional regulation, by video call and with full confidentiality. Therapy does not replace medical evaluation, but works alongside it. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "Do I need a diagnosis before starting therapy for ADHD?",
        "answer": "No, you do not need a formal diagnosis to begin. Therapy can start from the difficulties you notice in daily life, such as trouble starting tasks or regulating emotions, while a full diagnosis is made by a qualified professional. Care is online, in English and Portuguese, and you can book on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "No, you do not need a formal diagnosis to begin. Therapy can start from the difficulties you notice in daily life, such as trouble starting tasks or regulating emotions, while a full diagnosis is made by a qualified professional. Care is online, in English and Portuguese, and you can book on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "How do I schedule a session for ADHD?",
        "answer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist.",
        "schemaAnswer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalCondition",
      "name": "Attention-Deficit/Hyperactivity Disorder (ADHD)"
    },
    "schemaDescription": "Online therapy for ADHD with Carla Suzana Marinho, a Brazilian clinical psychologist and neuropsychologist, in English and Portuguese.",
    "schemaName": "Online therapy for ADHD",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "anxiety",
    "lang": "en",
    "title": "Online therapy for anxiety | Carla Suzana Marinho",
    "description": "Online therapy for anxiety with Carla Suzana Marinho, psychologist in Dourados/MS. Support for worry, fear and a body on alert.",
    "keywords": "online therapy for anxiety, anxiety therapist, Brazilian psychologist, therapy for worry, panic and anxiety, online anxiety treatment, English and Portuguese therapy",
    "canonical": "https://csmpsicologia.com/en/topics/anxiety.html",
    "hreflangPt": "https://csmpsicologia.com/temas/ansiedade.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/anxiety.html",
    "ogTitle": "Online therapy for anxiety | Carla Suzana Marinho",
    "ogDescription": "Online therapy for anxiety in English and Portuguese, with a Brazilian clinical psychologist and neuropsychologist.",
    "twitterDescription": "Online therapy for anxiety in English and Portuguese, with a Brazilian clinical psychologist.",
    "breadcrumbLabel": "Anxiety",
    "articleMeta": "Anxiety",
    "headline": "Online therapy for anxiety",
    "lead": "Online therapy for anxiety helps you understand constant worry, fear and a body on alert - and build a calmer, more balanced daily routine, in English or Portuguese.",
    "bodyHtml": "<p>Not all anxiety is visible. Sometimes it shows up as constant worry, difficulty relaxing, fear of making mistakes, an excessive sense of responsibility or a mind that simply will not switch off. At other times it appears in the body: a racing heart, muscle tension, shallow breathing, insomnia and fatigue.</p>\n        <h2>How therapy helps with anxiety</h2>\n        <p>In online sessions, drawing on cognitive-behavioral therapy (CBT), we look at what increases anxiety, what keeps it active and which responses can support regulation in daily life. The goal is not to erase every worry, but to widen your resources so you can move through difficult situations with more awareness and calm. Sessions are available in English and Portuguese.</p>\n        <h2>Signs that anxiety needs care</h2>\n        <ul>\n          <li>Worry that will not switch off, even without a clear reason.</li>\n          <li>Difficulty sleeping, relaxing or concentrating.</li>\n          <li>Frequent physical symptoms, such as a racing heart and tension.</li>\n          <li>Avoiding situations, people or commitments out of fear.</li>\n          <li>Emotional exhaustion that rest does not restore.</li>\n        </ul>\n        <p>The process respects each person's rhythm and does not replace individual evaluation. In case of risk or emergency, contact your local emergency services immediately.</p>",
    "ctaTitle": "Would you like support for anxiety?",
    "ctaText": "Send a message to schedule a conversation. Care is online, in English and Portuguese.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-anxiety",
    "faqHeading": "Frequently asked questions about therapy for anxiety",
    "faqs": [
      {
        "question": "Does online therapy work for anxiety?",
        "answer": "Yes. Online therapy for anxiety is effective and takes place by video call, with the same confidentiality as in-person care. A cognitive-behavioral approach helps identify triggers, reduce excessive worry and build healthier ways to handle fear and tension. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Yes. Online therapy for anxiety is effective and takes place by video call, with the same confidentiality as in-person care. A cognitive-behavioral approach helps identify triggers, reduce excessive worry and build healthier ways to handle fear and tension. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "When does anxiety need psychological support?",
        "answer": "Seek support when worry becomes constant, disrupts sleep, work or relationships, or comes with physical symptoms such as a racing heart, tension and fatigue. Online therapy at that point helps you recover balance before the distress grows. You can book a session in English or Portuguese on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Seek support when worry becomes constant, disrupts sleep, work or relationships, or comes with physical symptoms such as a racing heart, tension and fatigue. Online therapy at that point helps you recover balance before the distress grows. You can book a session in English or Portuguese on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "How do I schedule a session for anxiety?",
        "answer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist.",
        "schemaAnswer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalCondition",
      "name": "Anxiety"
    },
    "schemaDescription": "Online therapy for anxiety with Carla Suzana Marinho, a Brazilian clinical psychologist and neuropsychologist, in English and Portuguese.",
    "schemaName": "Online therapy for anxiety",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "brazilians-abroad",
    "lang": "en",
    "title": "Online therapy for Brazilians abroad | Carla Suzana Marinho",
    "description": "Online therapy for Brazilians abroad with Carla Suzana Marinho, psychologist in Dourados/MS. Support for adaptation, homesickness and identity.",
    "keywords": "online therapy for Brazilians abroad, Brazilian psychologist online, cultural adaptation, belonging, expat mental health, immigration and emotional care",
    "canonical": "https://csmpsicologia.com/en/topics/brazilians-abroad.html",
    "hreflangPt": "https://csmpsicologia.com/temas/brasileiros-no-exterior.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/brazilians-abroad.html",
    "ogTitle": "Online therapy for Brazilians abroad | Carla Suzana Marinho",
    "ogDescription": "Online therapy for Brazilians abroad, focused on homesickness, adaptation, belonging and identity.",
    "twitterDescription": "Online therapy for Brazilians abroad.",
    "breadcrumbLabel": "Brazilians abroad",
    "articleMeta": "Brazilians abroad",
    "headline": "Online therapy for Brazilians abroad",
    "lead": "Online therapy offers Brazilians living abroad a confidential space in Portuguese or English to talk about homesickness, adaptation, identity and emotional life away from Brazil.",
    "bodyHtml": "<p>Living outside Brazil can be meaningful and also emotionally complex. Distance from family, language barriers, cultural adaptation, professional transitions and the pressure to make everything work may weigh heavily, even when the move was chosen and desired.</p>\n        <h2>Why language matters in therapy</h2>\n        <p>Being heard with attention to your cultural background can help access memories, emotions and nuances that are difficult to explain when life is divided between places, languages and references. Here, the focus is the emotional experience of migration and the sense of belonging.</p>\n        <h2>What we can work on together</h2>\n        <ul>\n          <li>Homesickness and feeling between cultures.</li>\n          <li>Loneliness and distance from your support network.</li>\n          <li>Stress related to adaptation, work or language.</li>\n          <li>Guilt about being away from family.</li>\n          <li>Identity, belonging and the pressure to succeed abroad.</li>\n        </ul>\n        <p>Sessions are online, from any country, with appointment times agreed according to your time zone whenever possible. The process respects each person's rhythm and does not replace individual evaluation.</p>",
    "ctaTitle": "Living outside Brazil?",
    "ctaText": "Send a message to ask about availability. Care is online, with times agreed according to your time zone whenever possible.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-brazilians",
    "faqHeading": "Frequently asked questions about therapy for Brazilians abroad",
    "faqs": [
      {
        "question": "How does online therapy work for Brazilians abroad?",
        "answer": "Therapy takes place by video call from any country, with confidentiality and clear agreements. Care considers homesickness, cultural adaptation, loneliness, belonging and identity.",
        "schemaAnswer": "Therapy takes place by video call from any country, with confidentiality and clear agreements. Care considers homesickness, cultural adaptation, loneliness, belonging and identity. Scheduling is available on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "Can sessions consider my time zone?",
        "answer": "Yes. Appointment times are agreed considering the country and time zone where you live, so the session can fit your routine abroad whenever possible.",
        "schemaAnswer": "Yes. Appointment times are agreed considering the country and time zone where you live, so the session can fit your routine abroad whenever possible."
      },
      {
        "question": "How do I schedule therapy while living abroad?",
        "answer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online for teenagers and adults, from any country.",
        "schemaAnswer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online for teenagers and adults, from any country."
      }
    ],
    "schemaAbout": {
      "@type": "Thing",
      "name": "Emotional health for Brazilians abroad"
    },
    "schemaDescription": "Online therapy for Brazilians abroad with Carla Suzana Marinho, a Brazilian clinical psychologist and neuropsychologist.",
    "schemaName": "Online therapy for Brazilians abroad",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "burnout",
    "lang": "en",
    "title": "Online therapy for burnout | Carla Suzana Marinho",
    "description": "Online therapy for burnout with Carla Suzana Marinho, psychologist in Dourados/MS. Support for exhaustion, overload and self-demand.",
    "keywords": "online therapy for burnout, burnout psychologist, Brazilian psychologist, work stress support, emotional exhaustion therapy, online burnout care, English and Portuguese therapy",
    "canonical": "https://csmpsicologia.com/en/topics/burnout.html",
    "hreflangPt": "https://csmpsicologia.com/temas/burnout.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/burnout.html",
    "ogTitle": "Online therapy for burnout | Carla Suzana Marinho",
    "ogDescription": "Online therapy for burnout and emotional overload in English and Portuguese, with a Brazilian clinical psychologist.",
    "twitterDescription": "Online therapy for burnout and emotional overload in English and Portuguese.",
    "breadcrumbLabel": "Burnout",
    "articleMeta": "Burnout",
    "headline": "Online therapy for burnout and emotional overload",
    "lead": "Online therapy for burnout supports people carrying the weight of routine, work, exhaustion and constant self-demand - helping you recover energy at a realistic pace, in English or Portuguese.",
    "bodyHtml": "<p>Burnout builds slowly. It can start as tiredness that no weekend seems to fix, then grow into irritability, difficulty concentrating, a sense of emptiness at work and the feeling of running on autopilot. Often it is fed by chronic overload and a demand to always do more, until the body and mind ask for a stop.</p>\n        <h2>How therapy helps with burnout</h2>\n        <p>In online sessions, we look at your boundaries, workload, emotional signals and the patterns that keep the overload going. Together we seek realistic changes that respect your life context, rather than adding one more impossible goal. The aim is to protect your energy, restore meaning and rebuild a sustainable relationship with work and rest. Sessions are available in English and Portuguese.</p>\n        <h2>Signs that burnout needs care</h2>\n        <ul>\n          <li>Exhaustion that rest and time off no longer restore.</li>\n          <li>Cynicism, detachment or loss of meaning at work.</li>\n          <li>Difficulty concentrating and a drop in performance.</li>\n          <li>Irritability, sleep problems or physical tension.</li>\n          <li>Guilt whenever you try to slow down or set limits.</li>\n        </ul>\n        <p>The process respects each person's rhythm and does not replace individual evaluation. In case of risk or emergency, contact your local emergency services immediately.</p>",
    "ctaTitle": "Would you like support?",
    "ctaText": "Send a message to ask about availability. Care is online, in English and Portuguese.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-burnout",
    "faqHeading": "Frequently asked questions about therapy for burnout",
    "faqs": [
      {
        "question": "Does online therapy help with burnout?",
        "answer": "Yes. Online therapy helps you recognize the signs of burnout, look at workload and boundaries, and build realistic changes to recover energy, by video call and with full confidentiality. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Yes. Online therapy helps you recognize the signs of burnout, look at workload and boundaries, and build realistic changes to recover energy, by video call and with full confidentiality. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "How do I know if it is burnout or just tiredness?",
        "answer": "Ordinary tiredness eases with rest, while burnout is a persistent exhaustion tied to chronic stress, often with cynicism, detachment and a drop in performance that rest alone does not fix. Therapy helps you tell the difference and act early. In case of risk or emergency, contact your local emergency services immediately. You can book in English or Portuguese on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Ordinary tiredness eases with rest, while burnout is a persistent exhaustion tied to chronic stress, often with cynicism, detachment and a drop in performance that rest alone does not fix. Therapy helps you tell the difference and act early. In case of risk or emergency, contact your local emergency services immediately. You can book in English or Portuguese on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "How do I schedule a session for burnout?",
        "answer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist.",
        "schemaAnswer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalCondition",
      "name": "Burnout"
    },
    "schemaDescription": "Online therapy for burnout and emotional overload with Carla Suzana Marinho, a Brazilian clinical psychologist, in English and Portuguese.",
    "schemaName": "Online therapy for burnout",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "depression",
    "lang": "en",
    "title": "Online therapy for depression | Carla Suzana Marinho",
    "description": "Online therapy for depression with Carla Suzana Marinho, psychologist in Dourados/MS. Support for low energy, isolation and emotional pain.",
    "keywords": "online therapy for depression, depression psychologist, Brazilian psychologist, help for low mood, emotional pain support, online depression care, English and Portuguese therapy",
    "canonical": "https://csmpsicologia.com/en/topics/depression.html",
    "hreflangPt": "https://csmpsicologia.com/temas/depressao.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/depression.html",
    "ogTitle": "Online therapy for depression | Carla Suzana Marinho",
    "ogDescription": "Online therapy for depression in English and Portuguese, with a Brazilian clinical psychologist and neuropsychologist.",
    "twitterDescription": "Online therapy for depression in English and Portuguese, with a Brazilian clinical psychologist.",
    "breadcrumbLabel": "Depression",
    "articleMeta": "Depression",
    "headline": "Online therapy for depression",
    "lead": "Online therapy for depression offers ethical, gentle care for low energy, isolation, emotional pain and persistent discouragement - in English or Portuguese.",
    "bodyHtml": "<p>Depression is not weakness or a lack of effort. It can appear as deep tiredness, loss of interest in things you once enjoyed, a heavy sense of emptiness, trouble sleeping or a quiet withdrawal from the people around you. Naming this pain out loud, with someone who listens carefully, is already a step.</p>\n        <h2>How therapy helps with depression</h2>\n        <p>In online sessions, we create a private space to understand what you are going through, give shape to the suffering and organize small, possible next steps. The work respects your pace and does not rush you toward feeling better on a schedule. Therapy can also work alongside medical care when needed. Sessions are available in English and Portuguese.</p>\n        <h2>Signs that depression needs care</h2>\n        <ul>\n          <li>Persistent sadness, emptiness or discouragement for weeks.</li>\n          <li>Loss of interest or pleasure in usual activities.</li>\n          <li>Low energy, changes in sleep or appetite.</li>\n          <li>Withdrawing from people and daily commitments.</li>\n          <li>Harsh self-criticism or a sense of hopelessness.</li>\n        </ul>\n        <p>The process respects each person's rhythm and does not replace individual evaluation. In case of risk or emergency, contact your local emergency services immediately.</p>",
    "ctaTitle": "Would you like to talk?",
    "ctaText": "Send a message to ask about online therapy. Care is online, in English and Portuguese.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-depression",
    "faqHeading": "Frequently asked questions about therapy for depression",
    "faqs": [
      {
        "question": "Does online therapy work for depression?",
        "answer": "Yes. Online therapy for depression is effective and takes place by video call, with the same confidentiality as in-person care. It offers a private space to understand your suffering, name what is happening and organize small, possible next steps. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Yes. Online therapy for depression is effective and takes place by video call, with the same confidentiality as in-person care. It offers a private space to understand your suffering, name what is happening and organize small, possible next steps. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "When should I seek help for depression?",
        "answer": "Seek help when low energy, loss of interest, sadness or discouragement persist for weeks and affect sleep, work or relationships. Depression is not weakness, and reaching out early makes a difference. In case of risk or emergency, contact your local emergency services immediately. You can book a session in English or Portuguese on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Seek help when low energy, loss of interest, sadness or discouragement persist for weeks and affect sleep, work or relationships. Depression is not weakness, and reaching out early makes a difference. In case of risk or emergency, contact your local emergency services immediately. You can book a session in English or Portuguese on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "How do I schedule a session for depression?",
        "answer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist.",
        "schemaAnswer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalCondition",
      "name": "Depression"
    },
    "schemaDescription": "Online therapy for depression with Carla Suzana Marinho, a Brazilian clinical psychologist and neuropsychologist, in English and Portuguese.",
    "schemaName": "Online therapy for depression",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "online-therapy",
    "lang": "en",
    "title": "Online therapy | Carla Suzana Marinho",
    "description": "Online therapy with Carla Suzana Marinho, clinical psychologist and neuropsychologist in Dourados/MS. Video sessions with confidentiality, privacy and clear agreements.",
    "keywords": "online therapy, online psychologist, video therapy, Brazilian psychologist",
    "canonical": "https://csmpsicologia.com/en/topics/online-therapy.html",
    "hreflangPt": "https://csmpsicologia.com/temas/terapia-online.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/online-therapy.html",
    "ogTitle": "Online therapy | Carla Suzana Marinho",
    "ogDescription": "Video sessions with care, confidentiality and clear agreements, for teenagers and adults.",
    "twitterDescription": "Online psychological care by video call.",
    "breadcrumbLabel": "Online therapy",
    "articleMeta": "Format",
    "headline": "Online therapy",
    "lead": "Sessions take place by video call, with the same care, welcoming attitude and confidentiality as in-person care.",
    "bodyHtml": "<p>Online therapy offers a private space to talk about what feels difficult, understand emotional patterns and build possible strategies for daily life. Through the internet, we can come closer and care for what truly matters. You only need a private environment, a stable internet connection and, if you prefer, headphones for more privacy.</p>\n        <h2>What defines the online format</h2>\n        <p>Online care is available for teenagers and adults who need a flexible format without giving up privacy, therapeutic connection and continuity of care. This format focuses on arranging the environment, video call, time, frequency and agreements so the session can happen safely.</p>\n        <p>I have worked with people living in the United States, Germany, Spain and Portugal. We can coordinate schedules carefully to find a possible time for sessions, and it will be a pleasure to support you as well.</p>\n        <p>When the main question is living outside Brazil, the page on <a href=\"/en/topics/brazilians-abroad.html\">Brazilians abroad</a> goes deeper into that experience. When the central point is choosing between Portuguese and English, the page on <a href=\"/en/topics/portuguese-english.html\">care in Portuguese and English</a> explains that difference more clearly.</p>\n        <h2>How the process begins</h2>\n        <ul>\n          <li>You contact Carla by WhatsApp to check availability.</li>\n          <li>Time, time zone when needed, video-call format and initial guidance are agreed privately.</li>\n          <li>In session, your concern is welcomed and next steps are built calmly.</li>\n        </ul>\n        <p>The process respects each person's pace and does not replace individual evaluation. In risk or emergency situations, contact local emergency services immediately.</p>",
    "ctaTitle": "Would you like to schedule online therapy?",
    "ctaText": "Send a message to ask about availability and the online session format.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-online-therapy",
    "faqHeading": "Frequently asked questions about online therapy",
    "faqs": [
      {
        "question": "Is online therapy confidential?",
        "answer": "Yes. Sessions follow the same principles of care, welcoming and confidentiality as in-person therapy.",
        "schemaAnswer": "Yes. Sessions follow the same principles of care, welcoming and confidentiality as in-person therapy."
      },
      {
        "question": "What do I need for a session?",
        "answer": "A private environment, a stable internet connection and, if possible, headphones for more privacy.",
        "schemaAnswer": "A private environment, a stable internet connection and, if possible, headphones for more privacy."
      },
      {
        "question": "How do I schedule?",
        "answer": "You can contact Carla by WhatsApp. Availability, including for people living in another country, and next steps are discussed privately.",
        "schemaAnswer": "You can contact Carla by WhatsApp at wa.me/5567996882030. Availability, including for people living in another country, and next steps are discussed privately."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalTherapy",
      "name": "Online psychotherapy"
    },
    "schemaDescription": "Online therapy with Carla Suzana Marinho, a Brazilian clinical psychologist and neuropsychologist in Dourados/MS. Video sessions with confidentiality, privacy and clear agreements, in English and Portuguese.",
    "schemaName": "Online therapy",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "portuguese-english",
    "lang": "en",
    "title": "Care in Portuguese and English | Carla Suzana Marinho",
    "description": "Psychological care in Portuguese and English with Carla Suzana Marinho. Sessions respect the language in which each person feels more comfortable expressing themselves.",
    "keywords": "Portuguese therapy, English therapy, bilingual online therapy, English-speaking Brazilian psychologist",
    "canonical": "https://csmpsicologia.com/en/topics/portuguese-english.html",
    "hreflangPt": "https://csmpsicologia.com/temas/atendimento-em-portugues-e-ingles.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/portuguese-english.html",
    "ogTitle": "Care in Portuguese and English | Carla Suzana Marinho",
    "ogDescription": "Therapy in Portuguese and English, respecting the language in which each person feels more comfortable expressing themselves.",
    "twitterDescription": "Therapy in Portuguese and English.",
    "breadcrumbLabel": "Portuguese and English",
    "articleMeta": "Languages",
    "headline": "Care in Portuguese and English",
    "lead": "Care can happen in Portuguese or English, respecting the language in which you feel more comfortable expressing yourself.",
    "bodyHtml": "<p>Some people access their history, bonds and emotional language more naturally in Portuguese. Others, because of routine, school, work or life context, can organize certain experiences more clearly in English. The choice of language can be part of care.</p>\n        <h2>When language matters</h2>\n        <p>Language is not only translation. It influences the way a person names emotions, describes situations, thinks, feels shame or asks for help. In therapy, being able to choose or move between Portuguese and English can make communication more spontaneous and precise.</p>\n        <p>My background also includes experience with Brazilian children and teenagers who speak Portuguese, but who, because they live in another cultural or school context, feel more comfortable expressing themselves in English. In these cases, being able to move between the two languages becomes an important difference: listening can follow the language the person chooses to name what they feel, while still respecting their history, family and cultural references.</p>\n        <h2>Who this is for</h2>\n        <ul>\n          <li>People who want to speak in Portuguese about history, family and bonds.</li>\n          <li>People who feel more comfortable organizing experiences in English.</li>\n          <li>Brazilian families in bilingual contexts who notice this movement between languages.</li>\n        </ul>\n        <p>If your main focus is the experience of living abroad, you can also read the page on <a href=\"/en/topics/brazilians-abroad.html\">online therapy for Brazilians abroad</a>.</p>",
    "ctaTitle": "Would you like care in Portuguese or English?",
    "ctaText": "Send a message to talk about preferred language and availability.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-languages",
    "faqHeading": "Frequently asked questions about languages",
    "faqs": [
      {
        "question": "Can sessions happen in English?",
        "answer": "Yes. Sessions can be held in English when that is the best form of communication for the patient.",
        "schemaAnswer": "Yes. Sessions can be held in English when that is the best form of communication for the patient."
      },
      {
        "question": "Can I move between Portuguese and English?",
        "answer": "Yes. When it makes sense for the process, the language can be agreed on or alternated according to how you feel more comfortable expressing yourself.",
        "schemaAnswer": "Yes. When it makes sense for the process, the language can be agreed on or alternated according to how you feel more comfortable expressing yourself."
      },
      {
        "question": "Can this support people in bilingual contexts?",
        "answer": "It may help when someone moves between Portuguese and English at school, work, with family or socially, and needs listening that is sensitive to that experience.",
        "schemaAnswer": "It may help when someone moves between Portuguese and English at school, work, with family or socially, and needs listening that is sensitive to that experience."
      }
    ],
    "schemaAbout": {
      "@type": "MedicalTherapy",
      "name": "Psychotherapy in Portuguese and English"
    },
    "schemaDescription": "Psychological care in Portuguese and English with Carla Suzana Marinho. Sessions respect the language in which each person feels more comfortable expressing themselves.",
    "schemaName": "Care in Portuguese and English",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "relationships",
    "lang": "en",
    "title": "Online therapy for relationships | Carla Suzana Marinho",
    "description": "Online therapy for relationships with Carla Suzana Marinho, psychologist in Dourados/MS. Support for boundaries, communication and family.",
    "keywords": "online therapy for relationships, relationship psychologist, Brazilian psychologist, family therapy support, couples and communication, online relationship care, English and Portuguese therapy",
    "canonical": "https://csmpsicologia.com/en/topics/relationships.html",
    "hreflangPt": "https://csmpsicologia.com/temas/relacionamentos.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/relationships.html",
    "ogTitle": "Online therapy for relationships | Carla Suzana Marinho",
    "ogDescription": "Online therapy for relationships and family in English and Portuguese, with a Brazilian clinical psychologist.",
    "twitterDescription": "Online therapy for relationships and family in English and Portuguese.",
    "breadcrumbLabel": "Relationships",
    "articleMeta": "Relationships",
    "headline": "Online therapy for relationships and family",
    "lead": "Online therapy for relationships is a space to reflect on boundaries, communication, attachment, family patterns and emotional responsibility - in English or Portuguese.",
    "bodyHtml": "<p>Relationships can be a source of support and also of pain. The same bonds that hold us can bring conflict, distance, resentment or a sense of repeating the same story with different people. Family ties, in particular, often carry old expectations and roles that are hard to name on your own.</p>\n        <h2>How therapy helps with relationships</h2>\n        <p>In online sessions, we look at the patterns that repeat, the way you communicate and set limits, and the attachment styles shaped by your history. The aim is not to assign blame, but to help you relate with more clarity, care and emotional responsibility. Individual therapy can do this valuable work even when the other person is not present. Sessions are available in English and Portuguese.</p>\n        <h2>What we can look at together</h2>\n        <ul>\n          <li>Difficulty setting or respecting boundaries.</li>\n          <li>Recurring conflict or communication that breaks down.</li>\n          <li>Patterns of distance, dependence or jealousy.</li>\n          <li>Family roles, expectations and old wounds.</li>\n          <li>Grief, separations and endings of important bonds.</li>\n        </ul>\n        <p>The process respects each person's rhythm and does not replace individual evaluation.</p>",
    "ctaTitle": "Would you like to talk about relationships?",
    "ctaText": "Send a message to schedule a conversation. Care is online, in English and Portuguese.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-relationships",
    "faqHeading": "Frequently asked questions about therapy for relationships",
    "faqs": [
      {
        "question": "Does online therapy help with relationship difficulties?",
        "answer": "Yes. Online therapy helps you understand repeated patterns, boundaries, communication and attachment, and build clearer, healthier ways of relating, by video call and with full confidentiality. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Yes. Online therapy helps you understand repeated patterns, boundaries, communication and attachment, and build clearer, healthier ways of relating, by video call and with full confidentiality. Sessions are available in English and Portuguese, and you can schedule on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "Can I come to therapy alone to work on my relationships?",
        "answer": "Yes. Individual therapy is a valuable space to look at your part in relationships, your emotional responsibility and the patterns you bring from your family history, even when the other person is not present. Care is online, in English and Portuguese, and you can book on WhatsApp at wa.me/5567996882030.",
        "schemaAnswer": "Yes. Individual therapy is a valuable space to look at your part in relationships, your emotional responsibility and the patterns you bring from your family history, even when the other person is not present. Care is online, in English and Portuguese, and you can book on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "How do I schedule a session about relationships?",
        "answer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist.",
        "schemaAnswer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults, with a Brazilian clinical psychologist and neuropsychologist."
      }
    ],
    "schemaAbout": {
      "@type": "Thing",
      "name": "Relationships and family"
    },
    "schemaDescription": "Online therapy for relationships and family with Carla Suzana Marinho, a Brazilian clinical psychologist, in English and Portuguese.",
    "schemaName": "Online therapy for relationships",
    "lastReviewed": "2026-08-07"
  },
  {
    "slug": "teenagers",
    "lang": "en",
    "title": "Online therapy for teenagers | Carla Suzana Marinho",
    "description": "Online therapy for teenagers with Carla Suzana Marinho, psychologist in Dourados/MS. Support for anxiety, self-esteem and conflicts in English or Portuguese.",
    "keywords": "online therapy for teenagers, teen psychologist online, Brazilian psychologist, therapy for adolescent anxiety, teen self-esteem support, English and Portuguese therapy",
    "canonical": "https://csmpsicologia.com/en/topics/teenagers.html",
    "hreflangPt": "https://csmpsicologia.com/temas/adolescentes.html",
    "hreflangEn": "https://csmpsicologia.com/en/topics/teenagers.html",
    "ogTitle": "Online therapy for teenagers | Carla Suzana Marinho",
    "ogDescription": "Online psychological care for teenagers in English and Portuguese, with a Brazilian clinical psychologist and neuropsychologist.",
    "twitterDescription": "Online psychological care for teenagers in English and Portuguese.",
    "breadcrumbLabel": "Teenagers",
    "articleMeta": "Teenagers",
    "headline": "Online therapy for teenagers",
    "lead": "Therapy offers teenagers a space to be heard and supported while dealing with emotions, self-esteem, conflicts, school pressure and identity - in English or Portuguese.",
    "bodyHtml": "<p>Adolescence brings fast changes in the body, emotions, friendships, family roles and school demands. Anxiety, low self-esteem, social difficulties or family conflict may appear as irritability, isolation, falling school performance or a feeling that everything is too much.</p>\n        <h2>How therapy helps teenagers</h2>\n        <p>In online sessions, the teenager has a careful space to understand emotions, build language for what feels confusing and develop healthier ways to face pressure. The process considers development, family context, ethical boundaries and the teenager's own rhythm.</p>\n        <h2>Signs that support may be useful</h2>\n        <ul>\n          <li>Frequent anxiety, sadness or irritability.</li>\n          <li>Social isolation or withdrawal from family.</li>\n          <li>Drop in school motivation or performance.</li>\n          <li>Low self-esteem and intense self-criticism.</li>\n          <li>Recurring conflict at home or with friends.</li>\n        </ul>\n        <p>For minors, therapy starts with responsible consent and clear agreements with the family. The process does not replace individual clinical evaluation.</p>",
    "ctaTitle": "Would you like to ask about teen therapy?",
    "ctaText": "Send a message to ask about availability. Care is online, in English and Portuguese.",
    "ctaButton": "Book on WhatsApp",
    "faqHeadingId": "faq-teenagers",
    "faqHeading": "Frequently asked questions about therapy for teenagers",
    "faqs": [
      {
        "question": "Does online therapy work for teenagers?",
        "answer": "Online therapy can be a good format for teenagers, especially when there is privacy, responsible agreements and family participation when needed. The work supports emotional organization, anxiety, self-esteem and conflicts by video call.",
        "schemaAnswer": "Online therapy can be a good format for teenagers, especially when there is privacy, responsible agreements and family participation when needed. The work supports emotional organization, anxiety, self-esteem and conflicts by video call. Scheduling is available on WhatsApp at wa.me/5567996882030."
      },
      {
        "question": "Do parents or guardians participate?",
        "answer": "For minors, a parent or guardian participates in the initial agreement and gives consent. The content of sessions is handled with confidentiality and care, respecting ethical limits and the teenager's trust.",
        "schemaAnswer": "For minors, a parent or guardian participates in the initial agreement and gives consent. The content of sessions is handled with confidentiality and care, respecting ethical limits and the teenager's trust."
      },
      {
        "question": "How do I schedule therapy for a teenager?",
        "answer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults.",
        "schemaAnswer": "You can schedule directly on WhatsApp at wa.me/5567996882030. Care is online, in English and Portuguese, for teenagers and adults."
      }
    ],
    "schemaAbout": {
      "@type": "Thing",
      "name": "Teen mental health"
    },
    "schemaDescription": "Online psychological care for teenagers with Carla Suzana Marinho, a Brazilian clinical psychologist and neuropsychologist, in English and Portuguese.",
    "schemaName": "Online therapy for teenagers",
    "lastReviewed": "2026-08-07"
  }
];
