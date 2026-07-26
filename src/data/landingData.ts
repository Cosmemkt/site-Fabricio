import { ProblemCard, ServiceCategory, ProcessStep, FAQItem, TrackingConfig } from '../types';

export const INITIAL_TRACKING_CONFIG: TrackingConfig = {
  whatsappNumber: '5548991774043', // Editable via UI or code
  defaultMessage: 'Olá, Dr. Fabrício. Vim pelo site e gostaria de uma orientação jurídica sobre o meu caso.',
  gtmId: 'GTM-JRNHH2X3',
  googleAdsId: 'AW-123456789',
  googleAdsLabel: 'AbCdEfGhIjK',
  ga4Id: 'G-XXXXXXXXXX',
  metaPixelId: '1234567890',
};

export const PROBLEM_CARDS: ProblemCard[] = [
  {
    id: 'pensao-atrasada',
    title: 'Pensão alimentícia está atrasada ou em falta?',
    subtitle: 'Cobrança e Execução de Alimentos',
    description: 'Quando as parcelas da pensão não são pagas no prazo correto, o filho tem o direito garantido por lei de exigir o pagamento imediato das parcelas vencidas.',
    iconName: 'AlertCircle',
    badge: 'Urgência Frequente',
    ctaText: 'Cobrar Pensão Atrasada',
    prefilledMsg: 'Olá, Dr. Fabrício. Preciso de ajuda para cobrar parcelas atrasadas de pensão alimentícia.',
  },
  {
    id: 'solicitar-pensao',
    title: 'Precisa fixar ou aumentar a pensão alimentícia?',
    subtitle: 'Fixação e Revisional de Alimentos',
    description: 'O valor da pensão deve cobrir moradia, alimentação, saúde, educação e lazer, de acordo com as necessidades da criança e a capacidade de quem paga.',
    iconName: 'TrendingUp',
    badge: 'Direito do Filho',
    ctaText: 'Solicitar ou Revisar Valor',
    prefilledMsg: 'Olá, Dr. Fabrício. Gostaria de entender como fixar ou pedir a revisão do valor da pensão alimentícia.',
  },
  {
    id: 'disputa-guarda',
    title: 'Enfrentando dificuldades na guarda dos filhos?',
    subtitle: 'Guarda Compartilhada e Unilateral',
    description: 'A definição da guarda deve priorizar o melhor interesse da criança, garantindo proteção, estabilidade emocional e convivência saudável com os pais.',
    iconName: 'Users',
    badge: 'Proteção Infantil',
    ctaText: 'Regularizar a Guarda',
    prefilledMsg: 'Olá, Dr. Fabrício. Preciso de orientação sobre a guarda dos meus filhos.',
  },
  {
    id: 'regulamentacao-visitas',
    title: 'Impedimento ou conflito no direito de convivência / visitas?',
    subtitle: 'Regulamentação e Cumprimento de Convivência',
    description: 'Se a convivência com os filhos está sendo dificultada ou descumprida, é essencial regulamentar juridicamente os horários, datas e períodos de férias.',
    iconName: 'CalendarCheck',
    badge: 'Convivência Familiar',
    ctaText: 'Regulamentar Visitas',
    prefilledMsg: 'Olá, Dr. Fabrício. Gostaria de orientação para regulamentar as visitas e datas de convivência com meus filhos.',
  },
  {
    id: 'inventario-extrajudicial',
    title: 'Precisa fazer Inventário Extrajudicial ou Partilha de Bens?',
    subtitle: 'Inventário em Cartório e Sucessões',
    description: 'O inventário extrajudicial em cartório é a via mais rápida e econômica de regularizar a transmissão de bens e heranças entre herdeiros concordantes.',
    iconName: 'FileText',
    badge: 'Rápido em Cartório',
    ctaText: 'Consultar Inventário',
    prefilledMsg: 'Olá, Dr. Fabrício. Gostaria de informações sobre inventário extrajudicial em cartório e partilha de bens.',
  },
  {
    id: 'revisao-reducao',
    title: 'A pensão ficou pesada demais ou sua renda mudou?',
    subtitle: 'Ação Revisional de Redução de Alimentos',
    description: 'Alterações no desemprego, nascimento de novos filhos ou diminuição comprovada da capacidade financeira permitem solicitar adequação do valor pago.',
    iconName: 'Scale',
    badge: 'Adequação Legal',
    ctaText: 'Analisar Revisional',
    prefilledMsg: 'Olá, Dr. Fabrício. Minha situação financeira mudou e preciso entender como funciona a revisão de pensão alimentícia.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'pensao-alimenticia',
    title: 'Pensão Alimentícia',
    subtitle: 'Proteção ao sustento e desenvolvimento integral dos seus filhos',
    iconName: 'DollarSign',
    shortDesc: 'Orientação completa para solicitação, cobrança de atrasados, revisão para aumento ou adequação legítima do valor.',
    details: [
      {
        title: 'Ação de Fixação de Pensão Alimentícia',
        description: 'Pedido judicial para definir o valor formal da pensão com base no binômio necessidade do filho x possibilidade do alimentante.',
        situations: [
          'Fixação inicial após término de união ou nascimento',
          'Inclusão de gastos com escola, plano de saúde, moradia e vestuário',
          'Pensão para grávidas (Alimentos Gravídicos)',
        ],
      },
      {
        title: 'Cobrança e Execução de Pensão Atrasada',
        description: 'Atuação célere para exigir o pagamento imediato de parcelas não quitadas, sob pena de penhora de bens ou decretação de prisão civil.',
        situations: [
          'Execução sob rito de prisão (débitos recentes de até 3 meses)',
          'Execução sob rito de penhora de bens/contas (débitos antigos)',
          'Bloqueio de valores e desconto direto em folha de pagamento',
        ],
      },
      {
        title: 'Revisão de Pensão (Aumento ou Redução)',
        description: 'Ajuste do valor fixado anteriormente quando ocorrem mudanças significativas na necessidade de quem recebe ou na capacidade de quem paga.',
        situations: [
          'Crescimento das despesas do filho (escola, cursos, tratamentos)',
          'Aumento da renda ou capacidade financeira de quem paga',
          'Mudança substancial na condição financeira (desemprego, doença, novos dependentes)',
        ],
      },
    ],
  },
  {
    id: 'guarda-filhos',
    title: 'Guarda dos Filhos',
    subtitle: 'Definição do modelo de guarda focado no bem-estar e desenvolvimento saudável',
    iconName: 'ShieldCheck',
    shortDesc: 'Assistência jurídica na definição da Guarda Compartilhada ou Unilateral, garantindo decisões equilibradas para o menor.',
    details: [
      {
        title: 'Guarda Compartilhada',
        description: 'Modelo regra do direito brasileiro onde ambos os pais compartilham responsabilidades e decisões sobre a vida e futuro da criança.',
        situations: [
          'Tomada de decisões conjuntas sobre educação, saúde e religião',
          'Fixação de residência de referência para o filho',
          'Divisão harmoniosa de tarefas e acompanhamento do desenvolvimento',
        ],
      },
      {
        title: 'Guarda Unilateral',
        description: 'Atribuída a apenas um dos genitores quando comprovado que o compartilhamento inviabiliza o bem-estar da criança ou em situações de risco.',
        situations: [
          'Casos de distanciamento excessivo ou abandono afetivo/material',
          'Conflitos graves recorrentes que prejudicam o desenvolvimento da criança',
          'Garantia do direito de supervisão e acompanhamento pelo outro genitor',
        ],
      },
      {
        title: 'Alteração e Regulamentação de Guarda',
        description: 'Processo judicial para adequar a modalidade de guarda quando há mudanças de residência, trabalho ou novas necessidades da família.',
        situations: [
          'Alteração de guarda unilateral para compartilhada (ou vice-versa)',
          'Mudança de cidade ou estado por um dos genitores',
          'Adequação à rotina escolar e fases de crescimento dos filhos',
        ],
      },
    ],
  },
  {
    id: 'alimentos-convivencia',
    title: 'Regulamentação de Convivência e Alimentos',
    subtitle: 'Garantia de laços afetivos e segurança jurídica nas relações familiares',
    iconName: 'HeartHandshake',
    shortDesc: 'Regulamentação clara de horários de visitas, datas comemorativas, férias e obrigações alimentares extraordinárias.',
    details: [
      {
        title: 'Regulamentação de Visitas e Convivência',
        description: 'Estruturação jurídica do plano de convivência para evitar atritos e garantir que o filho mantenha contato frequente com ambos os genitores.',
        situations: [
          'Organização de finais de semana alternados e dias úteis',
          'Divisão equilibrada de férias escolares, Natal, Ano Novo e aniversários',
          'Medidas em caso de alienação parental ou impedimento injustificado de visitas',
        ],
      },
      {
        title: 'Despesas Extraordinárias e Provisórias',
        description: 'Regulamentação e cobrança de gastos esporádicos que ultrapassam a pensão mensal ordinária.',
        situations: [
          'Material escolar, uniformes e matrícula anual',
          'Despesas médicas, odontológicas e medicamentos não cobertos',
          'Atividades extracurriculares (esportes, idiomas, reforço)',
        ],
      },
      {
        title: 'Acordos Jurídicos Extrajudiciais e Homologação',
        description: 'Formulação de acordos amigáveis e transparentes para homologação na Justiça, evitando desgastes desnecessários.',
        situations: [
          'Acordos consensuais de pensão, guarda e visitas',
          'Mediação de conflitos prévios para evitar processos longos',
          'Homologação judicial rápida de pactos familiares',
        ],
      },
    ],
  },
  {
    id: 'inventario-sucessoes',
    title: 'Inventário Extrajudicial',
    subtitle: 'Regularização ágil e segura da transmissão de bens e heranças em cartório',
    iconName: 'FileText',
    shortDesc: 'Processamento rápido de inventários em cartório de notas, com segurança jurídica e economia para os herdeiros.',
    details: [
      {
        title: 'Inventário Extrajudicial em Cartório',
        description: 'Procedimento realizado por escritura pública em poucas semanas, evitando processos judiciais demorados quando há concordância entre herdeiros capazes.',
        situations: [
          'Partilha amigável de imóveis, veículos, contas bancárias e cotas sociais',
          'Conclusão ágil em semanas, sem a morosidade do Judiciário',
          'Orientação completa quanto ao cálculo e recolhimento de impostos (ITCMD)',
        ],
      },
      {
        title: 'Planejamento Sucessório e Partilha Amigável',
        description: 'Estruturação preventiva da divisão de bens e acordos familiares para evitar litígios futuros entre os envolvidos.',
        situations: [
          'Elaboração de minuta de partilha equilibrada entre herdeiros e meeiro(a)',
          'Economia de custos tributários e emolumentos cartorários',
          'Regularização de documentos de propriedade e adjudicação de bens',
        ],
      },
      {
        title: 'Sobrepartilha e Retificação de Escritura',
        description: 'Complementação de inventário anterior para inclusão de bens omitidos ou correção de dados registrados.',
        situations: [
          'Descoberta de bens ou valores posteriores ao inventário inicial',
          'Ajuste de qualificações ou dados cadastrais de imóveis e partes',
          'Levantamento de valores retidos ou saldos bancários remanescentes',
        ],
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Contato Inicial Sigiloso',
    description: 'Você entra em contato via WhatsApp ou formulário e nos conta brevemente qual é a sua dúvida ou necessidade atual.',
  },
  {
    number: '02',
    title: 'Análise do seu Caso',
    description: 'Analisamos detalhadamente os documentos, fatos e o histórico familiar com foco nas leis vigentes e nos direitos dos envolvidos.',
  },
  {
    number: '03',
    title: 'Orientação Estratégica',
    description: 'Explicamos de forma clara, sem juridiquês, quais são os caminhos possíveis, riscos, prazos e os passos recomendados.',
  },
  {
    number: '04',
    title: 'Atuação Dedicada',
    description: 'Buscamos a solução mais célere e segura, priorizando acordos amigáveis e atuando com firmeza quando a via judicial for necessária.',
  },
];

export const FAQS: FAQItem[] = [
  {
    category: 'pensao',
    question: 'O que fazer quando a pensão alimentícia está atrasada?',
    answer: 'Quando há descumprimento do pagamento estipulado por decisão judicial ou acordo homologado, é possível ingressar com uma Ação de Execução de Alimentos. Dependendo do número de parcelas atrasadas, o pedido pode exigir a cobrança sob pena de penhora de bens/contas bancárias ou sob pena de decretação de prisão civil do devedor (para até as últimas 3 parcelas vencidas).',
  },
  {
    category: 'pensao',
    question: 'Como é calculado o valor da pensão alimentícia?',
    answer: 'Não existe uma porcentagem fixa obrigatória (como 30% do salário) em lei. O valor é fixado pelo juiz com base no "Binômio Necessidade-Possibilidade": analisa-se a necessidade do filho (alimentação, escola, moradia, vestuário, lazer) e a capacidade financeira do genitor obrigado a pagar, respeitando a proporcionalidade.',
  },
  {
    category: 'pensao',
    question: 'Se quem paga a pensão perder o emprego, o valor cai automaticamente?',
    answer: 'Não. O valor fixado em decisão judicial continua valendo até que seja ajuizada uma Ação Revisional de Alimentos e o juiz conceda a alteração. O desemprego não cancela a obrigação e nem autoriza o não pagamento por conta própria.',
  },
  {
    category: 'guarda',
    question: 'Como funciona a Guarda Compartilhada na prática?',
    answer: 'A Guarda Compartilhada é o modelo padrão na lei brasileira. Ela significa que ambos os pais tomam juntos as decisões importantes sobre a vida do filho (escola, saúde, viagens, cursos). Ela não implica necessariamente divisão 50/50 de tempo físico, existindo uma residência principal de referência para o menor.',
  },
  {
    category: 'guarda',
    question: 'O genitor que detém a guarda pode proibir a visita se a pensão estiver atrasada?',
    answer: 'Não. O direito de convivência e visitas é um direito do filho de manter laços com ambos os genitores e não pode ser condicionado ao pagamento da pensão. O atraso na pensão deve ser cobrado por meio da Ação de Execução de Alimentos adequada.',
  },
  {
    category: 'geral',
    question: 'Quanto tempo demora uma ação de alimentos ou regulamentação de guarda?',
    answer: 'O tempo varia conforme a comarca e se o processo é consensual (com acordo) ou litigioso (com disputa). Em casos urgentes, o advogado pode solicitar pedidos de tutela provisória (alimentos provisórios ou guarda provisória) para que haja uma decisão rápida logo no início do processo.',
  },
  {
    category: 'geral',
    question: 'Como funciona o Inventário Extrajudicial em Cartório?',
    answer: 'O Inventário Extrajudicial é realizado diretamente em Cartório de Notas por escritura pública, sem necessidade de processo judicial demorado. Para ser realizado, exige que todos os herdeiros sejam maiores de idade, capazes e estejam em total acordo sobre a partilha de bens, sendo obrigatória a assistência de um advogado.',
  },
  {
    category: 'geral',
    question: 'Quais as vantagens do inventário em cartório em relação à Justiça?',
    answer: 'A principal vantagem é a rapidez extraordinária (concluído em poucas semanas, contra anos na Justiça), além de menor burocracia, custos mais previsíveis e a facilidade de transferir e regularizar imóveis, contas e veículos de forma consensual entre a família.',
  },
  {
    category: 'geral',
    question: 'O atendimento pode ser feito 100% online?',
    answer: 'Sim! Atualmente a Justiça brasileira é amplamente digitalizada. É possível realizar reuniões por vídeo, envio seguro de documentos via WhatsApp ou e-mail, e interposições de ações judiciais de forma 100% digital com total segurança e comodidade.',
  },
];

export const AUTHOR_INFO = {
  name: 'Dr. Fabrício Bittencourt',
  title: 'Advogado Especialista em Direito de Família e Sucessões',
  instagram: '@fabriciobittadv',
  instagramUrl: 'https://www.instagram.com/fabriciobittadv/',
  highlights: [
    'Atuação focada e humanizada em Direito de Família',
    'Foco no bem-estar das crianças e proteção dos direitos dos filhos',
    'Comunicação transparente, sem juridiquês inacessível',
    'Atendimento ágil presencial e 100% online em todo o Brasil',
  ],
  bio: 'O escritório Fabrício Bittencourt Advocacia dedica-se a guiar famílias em momentos delicados com serenidade, técnica e rigor jurídico. Acreditamos que questões de pensão alimentícia, guarda e convivência exigem um olhar atento, ético e empático, buscando sempre proteger o futuro e os direitos fundamentais das crianças e dependentes.',
};
