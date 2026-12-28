export const CONTACT_EMAIL = 'contato@vmasys.com';

export function buildMailto(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) {
    params.set('body', body);
  }
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`;
}

export const NAV_LINKS = [
  { label: 'Vantagens', href: '#vantagens' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Diferencial', href: '#diferencial' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
];

export const PARTNER_LOGOS = [
  { name: 'Parceiro 1', src: '/assets/partners/partner-1.webp' },
  { name: 'Parceiro 2', src: '/assets/partners/partner-2.png' },
  { name: 'Parceiro 3', src: '/assets/partners/partner-3.svg' },
  { name: 'Parceiro 4', src: '/assets/partners/partner-4.png' },
  { name: 'Parceiro 5', src: '/assets/partners/partner-5.png' },
];

export interface BenefitItem {
  id: string;
  iconSrc: string;
  title: string;
  description: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    id: 'software',
    iconSrc: '/assets/icons/benefit-1.svg',
    title: 'Engenharia sob medida',
    description:
      'Construímos softwares e sistemas pensados exatamente para a regra de negócio da sua empresa, sem limitações de ferramentas genéricas.',
  },
  {
    id: 'ai',
    iconSrc: '/assets/icons/benefit-2.svg',
    title: 'Automações com IA',
    description:
      'Agentes inteligentes, fluxos automatizados e integrações com modelos de IA para eliminar tarefas repetitivas e acelerar sua operação.',
  },
  {
    id: 'web',
    iconSrc: '/assets/icons/benefit-3.svg',
    title: 'Sites e plataformas web',
    description:
      'Interfaces rápidas, responsivas e estruturadas para posicionamento de marca, portais corporativos e aplicações web complexas.',
  },
  {
    id: 'mobile',
    iconSrc: '/assets/icons/benefit-4.svg',
    title: 'Aplicativos iOS e Android',
    description:
      'Apps nativos e multiplataforma com experiência fluida, notificações, autenticação segura e integração em tempo real com seus sistemas.',
  },
  {
    id: 'games',
    iconSrc: '/assets/icons/benefit-5.svg',
    title: 'Jogos e experiências 2D/3D',
    description:
      'Desenvolvimento de jogos digitais, advergames, simuladores e experiências interativas para engajar usuários em múltiplas plataformas.',
  },
  {
    id: 'infra',
    iconSrc: '/assets/icons/benefit-6.svg',
    title: 'Infraestrutura e evolução contínua',
    description:
      'Da arquitetura em nuvem às integrações via API, cuidamos da segurança, performance e evolução técnica do seu produto digital.',
  },
];

export interface SolutionItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  mailSubject: string;
  mailBody: string;
  featured?: boolean;
  bullets: string[];
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'softwares',
    badge: 'Sob Medida',
    title: 'Softwares Personalizados',
    subtitle:
      'Sistemas internos, ERPs, CRMs, painéis administrativos e plataformas SaaS desenhadas para o seu fluxo operacional.',
    ctaLabel: 'Conversar por e-mail',
    mailSubject: 'Projeto de Software Personalizado - VMASYS',
    mailBody: 'Olá equipe VMASYS, gostaria de conversar sobre um software personalizado para a minha empresa.',
    bullets: [
      'Arquitetura escalável e modular',
      'Sistemas web e desktop corporativos',
      'Painéis de gestão e relatórios em tempo real',
      'Controle de permissões e segurança avançada',
      'Integrações com bancos de dados e APIs',
      'Documentação técnica completa',
      'Acompanhamento de deploy em nuvem',
      'Evolução contínua conforme a demanda',
    ],
  },
  {
    id: 'sites-apps',
    badge: 'Web & Mobile',
    title: 'Sites & Aplicativos',
    subtitle:
      'Presença digital de alta performance, portais institucionais, landing pages e aplicativos móveis para iOS e Android.',
    ctaLabel: 'Conversar por e-mail',
    mailSubject: 'Projeto de Site ou Aplicativo - VMASYS',
    mailBody: 'Olá equipe VMASYS, gostaria de conversar sobre o desenvolvimento de um site ou aplicativo.',
    featured: true,
    bullets: [
      'Sites institucionais e plataformas web modernas',
      'Aplicativos iOS e Android com foco em UX',
      'Design exclusivo alinhado à sua marca',
      'Performance otimizada e SEO técnico',
      'Painel administrativo para gestão de conteúdo',
      'Integração com analytics e ferramentas externas',
      'Publicação nas lojas App Store e Google Play',
      'Suporte técnico e manutenção dedicada',
    ],
  },
  {
    id: 'ia-jogos',
    badge: 'Inovação & IA',
    title: 'Automações de IA & Jogos',
    subtitle:
      'Agentes autônomos, automação inteligente de processos e desenvolvimento de jogos e experiências interativas.',
    ctaLabel: 'Conversar por e-mail',
    mailSubject: 'Projeto de IA ou Jogos Digitais - VMASYS',
    mailBody: 'Olá equipe VMASYS, gostaria de conversar sobre automações com IA ou desenvolvimento de jogos.',
    bullets: [
      'Agentes de IA para atendimento e operação',
      'Automação de fluxos entre CRMs, e-mails e APIs',
      'Processamento inteligente de documentos e dados',
      'Jogos 2D, 3D, WebGL e gamificação corporativa',
      'Simuladores interativos e advergames',
      'Integração com modelos de linguagem (LLMs)',
      'Monitoramento de estabilidade e performance',
      'Consultoria técnica ponta a ponta',
    ],
  },
];

export interface HowStep {
  number: string;
  title: string;
  description: string;
  tag: string;
  highlights: string[];
}

export const HOW_IT_WORKS_STEPS: HowStep[] = [
  {
    number: '01.',
    title: 'Conversa inicial por e-mail',
    description:
      'Você envia sua ideia, desafio ou necessidade técnica por e-mail. Entendemos o contexto do seu negócio para propor a melhor abordagem tecnológica.',
    tag: 'Alinhamento & Descoberta',
    highlights: ['Mapeamento de objetivos', 'Definição de plataforma (Web, App, IA, Jogo)', 'Levantamento de integrações'],
  },
  {
    number: '02.',
    title: 'Arquitetura e escopo técnico',
    description:
      'Desenhamos a arquitetura do sistema, escolhemos as tecnologias ideais e estruturamos as entregas em marcos claros e transparentes.',
    tag: 'Planejamento & Arquitetura',
    highlights: ['Stack moderna e escalável', 'Cronograma por etapas', 'Protótipo e fluxo de telas'],
  },
  {
    number: '03.',
    title: 'Design de interface e experiência',
    description:
      'Criamos o visual exclusivo do produto — seja um software, site, aplicativo ou jogo — com foco em usabilidade, clareza e identidade visual.',
    tag: 'UI/UX & Prototipação',
    highlights: ['Design system próprio', 'Experiência responsiva', 'Validação visual antes do código'],
  },
  {
    number: '04.',
    title: 'Desenvolvimento e automações',
    description:
      'Nossa equipe constrói o código, integra bancos de dados, APIs e agentes de IA com testes contínuos de qualidade e segurança.',
    tag: 'Engenharia & IA',
    highlights: ['Código limpo e versionado', 'Testes automatizados', 'Integrações de IA e APIs'],
  },
  {
    number: '05.',
    title: 'Publicação e parceria contínua',
    description:
      'Colocamos a solução no ar em produção, acompanhamos os primeiros resultados e seguimos ao seu lado para evoluções e novas funcionalidades.',
    tag: 'Deploy & Evolução',
    highlights: ['Infraestrutura em nuvem', 'Monitoramento de uptime', 'Suporte e novas versões'],
  },
];

export const VMASYS_ADVANTAGES = [
  'Soluções completas: software, site, app, jogo e IA no mesmo lugar',
  'Arquitetura moderna focada em velocidade, segurança e escala',
  'Comunicação direta com quem projeta e desenvolve a tecnologia',
  'Design de alto nível aliado à engenharia de software sólida',
  'Integrações inteligentes que conectam toda a operação da empresa',
  'Acompanhamento contínuo após a entrega para o produto evoluir',
];

export const TRADITIONAL_DRAWBACKS = [
  'Fornecedores fragmentados: um para site, outro para app e outro para IA',
  'Sistemas engessados que não conversam entre si e geram retrabalho',
  'Código legado difícil de manter, lento e vulnerável a falhas',
  'Comunicação lenta e burocrática longe da equipe técnica real',
  'Interfaces datadas que prejudicam a percepção de valor da marca',
  'Abandono após o lançamento sem suporte para novas necessidades',
];

export interface PillarItem {
  number: string;
  keyword: string;
  subtitle: string;
  description: string;
}

export const PILLARS: PillarItem[] = [
  {
    number: '1.',
    keyword: 'Diagnóstico',
    subtitle: 'Entendimento profundo do negócio',
    description:
      'Antes de escrever uma linha de código, analisamos seus gargalos operacionais, usuários e objetivos para construir o que realmente gera impacto.',
  },
  {
    number: '2.',
    keyword: 'Arquitetura',
    subtitle: 'Base sólida para crescer',
    description:
      'Projetamos sistemas, apps e bancos de dados preparados para escalar com segurança, estabilidade e baixa latência desde o primeiro dia.',
  },
  {
    number: '3.',
    keyword: 'Design',
    subtitle: 'Interfaces que encantam e convertem',
    description:
      'Unimos estética refinada e usabilidade intuitiva para transformar softwares complexos, sites e jogos em experiências memoráveis.',
  },
  {
    number: '4.',
    keyword: 'Inteligência',
    subtitle: 'IA aplicada à prática',
    description:
      'Implementamos automações com inteligência artificial que reduzem trabalho manual, qualificam atendimentos e aceleram decisões.',
  },
  {
    number: '5.',
    keyword: 'Integração',
    subtitle: 'Ecossistema conectado',
    description:
      'Conectamos seu software, site ou aplicativo a ERPs, CRMs, gateways, APIs externas e fluxos automatizados sem atrito.',
  },
  {
    number: '6.',
    keyword: 'Evolução',
    subtitle: 'Parceria tecnológica contínua',
    description:
      'Tecnologia é viva. Seguimos acompanhando, atualizando e expandindo seus produtos digitais conforme sua empresa avança.',
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  avatarSrc: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Tanto o meu projeto, quanto os projetos dos meus clientes têm dado muito resultado. Todo o suporte técnico e agilidade nos ajustes ao longo do processo são essenciais e fazem toda a diferença.',
    author: 'Giovana Schostak',
    role: 'Smartrafego',
    avatarSrc: '/assets/testimonials/giovana.webp',
  },
  {
    quote:
      'Trabalhar com o pessoal da VMASYS foi uma experiência acima das expectativas! O nível de atenção aos detalhes e o compromisso em ajustar tudo com perfeição antes da entrega final são diferenciados.',
    author: 'Rodrigo Neves',
    role: 'Gestor de Tráfego',
    avatarSrc: '/assets/testimonials/rodrigo.webp',
  },
  {
    quote:
      'Super recomendo os serviços, plataformas incríveis e muito rápidas. Agilidade na construção, no design e no desenvolvimento. A equipe entrega com um padrão técnico muito fora da curva.',
    author: 'Nycolas Silva',
    role: 'Marcio Medeiros e Praqt',
    avatarSrc: '/assets/testimonials/nycolas.webp',
  },
  {
    quote:
      'Gostaria de agradecer não só pelo atendimento, mas pela qualidade técnica da entrega! Os excelentes resultados que tivemos com nossa presença digital e sistemas se devem ao empenho de vocês.',
    author: 'Vanessa Valente',
    role: 'Achei na Suíça',
    avatarSrc: '/assets/testimonials/vanessa.webp',
  },
];

export type PortfolioCategory =
  | 'Todos'
  | 'Softwares & Sistemas'
  | 'Sites & Landing Pages'
  | 'Aplicativos'
  | 'Jogos & IA';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Todos',
  'Softwares & Sistemas',
  'Sites & Landing Pages',
  'Aplicativos',
  'Jogos & IA',
];

export interface PortfolioItem {
  title: string;
  tags: string;
  category: Exclude<PortfolioCategory, 'Todos'>;
  imageSrc: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { title: 'VMASYS Site', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/vmasys-site.png' },
  { title: 'Líder Pragas', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/lider-pragas.png' },
  { title: 'Empório da Arquitetura', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/emporio-arquitetura.png' },
  { title: 'Petlovers PT', tags: 'app, product design, ux', category: 'Aplicativos', imageSrc: '/assets/portfolio/petlovers.png' },
  { title: 'Cassiana Schiavinato', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/cassiana.png' },
  { title: 'EasyWebp Platform', tags: 'saas, automation, ui', category: 'Softwares & Sistemas', imageSrc: '/assets/portfolio/easywebp.png' },
  { title: 'Esfinge.io Game', tags: 'game dev, webgl, ui', category: 'Jogos & IA', imageSrc: '/assets/portfolio/esfinge.png' },
  { title: 'Brightmind AI', tags: 'ai agents, llm, ux', category: 'Jogos & IA', imageSrc: '/assets/portfolio/brightmind.png' },
  { title: 'RF Systems', tags: 'software, dashboard, ui', category: 'Softwares & Sistemas', imageSrc: '/assets/portfolio/rf-systems.png' },
  { title: 'Green Container', tags: 'web platform, system, ux', category: 'Softwares & Sistemas', imageSrc: '/assets/portfolio/green-container.png' },
  { title: 'Fithoutside', tags: 'mobile app, ui, ux', category: 'Aplicativos', imageSrc: '/assets/portfolio/fithoutside.png' },
  { title: 'Praqt', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/praqt.png' },
  { title: 'TFFJW Landing Page', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/tffjw.png' },
  { title: 'Beadventurer CH', tags: 'gamification, web, ux', category: 'Jogos & IA', imageSrc: '/assets/portfolio/beadventurer.png' },
  { title: 'Renata Riccetti', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/renata-riccetti.png' },
  { title: 'Officer Comex', tags: 'system, web platform, ui', category: 'Softwares & Sistemas', imageSrc: '/assets/portfolio/officer-comex.png' },
  { title: 'Coralon Website', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/coralon.png' },
  { title: 'Musymed Platform', tags: 'product design, software, ux', category: 'Softwares & Sistemas', imageSrc: '/assets/portfolio/musymed.png' },
  { title: 'Nexa AI', tags: 'ai automation, ui, ux', category: 'Jogos & IA', imageSrc: '/assets/portfolio/nexa.png' },
  { title: 'Streq', tags: 'mobile app, product design', category: 'Aplicativos', imageSrc: '/assets/portfolio/streq.png' },
  { title: 'Asa Anestesia', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/asa-anestesia.png' },
  { title: 'Sala 91', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/sala-91.png' },
  { title: 'Smartrafego', tags: 'web app, analytics, ui', category: 'Softwares & Sistemas', imageSrc: '/assets/portfolio/smartrafego.png' },
  { title: 'Marge Website', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/marge.png' },
  { title: 'Dr Lucas Paresoto', tags: 'webdesign, ui, ux', category: 'Sites & Landing Pages', imageSrc: '/assets/portfolio/dr-lucas.png' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quais tipos de soluções a VMASYS desenvolve?',
    answer:
      'Desenvolvemos softwares personalizados (sistemas web, painéis, ERPs, CRMs e SaaS), sites institucionais e plataformas web, aplicativos para iOS e Android, jogos digitais e experiências interativas, além de automações com inteligência artificial e integrações via API.',
  },
  {
    question: 'Como funciona para solicitar um projeto ou conversar sobre uma ideia?',
    answer:
      'Todo o atendimento inicial é feito diretamente por e-mail em contato@vmasys.com. Você nos conta o que precisa construir ou automatizar, e nossa equipe responde para entender os detalhes e propor a melhor arquitetura técnica.',
  },
  {
    question: 'Vocês divulgam tabela de preços pronta?',
    answer:
      'Não trabalhamos com tabelas genéricas no site, pois cada software, aplicativo, jogo ou automação de IA possui escopo e integrações próprias. Preferimos conversar por e-mail para entender sua necessidade real com precisão.',
  },
  {
    question: 'Vocês desenvolvem tanto o design quanto a programação?',
    answer:
      'Sim. Cuidamos do ciclo completo: arquitetura técnica, design de interface (UI/UX), desenvolvimento front-end e back-end, integrações com IA, testes, publicação e suporte contínuo.',
  },
  {
    question: 'Como as automações com IA podem ajudar minha empresa?',
    answer:
      'Criamos agentes inteligentes para atendimento, triagem de demandas, leitura e processamento de documentos, integração entre sistemas e automatização de tarefas repetitivas, conectando modelos de IA às ferramentas que sua equipe já usa.',
  },
  {
    question: 'Vocês criam jogos e projetos com gamificação?',
    answer:
      'Sim. Desenvolvemos jogos digitais 2D/3D, experiências interativas para navegador (WebGL), advergames para campanhas de marca e mecânicas de gamificação aplicadas a aplicativos e plataformas educacionais ou corporativas.',
  },
  {
    question: 'Os sites e aplicativos funcionam bem em qualquer dispositivo?',
    answer:
      'Sim. Todos os projetos web são responsivos para celulares, tablets e desktops, e os aplicativos são projetados seguindo as melhores práticas de usabilidade e performance para iOS e Android.',
  },
  {
    question: 'É possível integrar um novo sistema com ferramentas que já usamos?',
    answer:
      'Sim. Desenvolvemos integrações sob medida com ERPs, CRMs, gateways de pagamento, bancos de dados, webhooks e APIs de terceiros para centralizar sua operação.',
  },
  {
    question: 'Como funciona a propriedade intelectual do projeto?',
    answer:
      'A propriedade intelectual, código-fonte, marca e ativos definidos em contrato pertencem à sua empresa conforme o escopo acordado, com total transparência jurídica e técnica.',
  },
  {
    question: 'A VMASYS oferece suporte e evolução após o lançamento?',
    answer:
      'Sim. Após colocar o software, site, aplicativo ou automação em produção, continuamos disponíveis para manutenção, monitoramento, melhorias de performance e desenvolvimento de novas funcionalidades.',
  },
];
