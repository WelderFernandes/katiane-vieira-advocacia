export interface ContentData {
  lawyer: {
    name: string;
    oab: string;
    headline: string;
    shortBio: string;
    fullBio: string[];
    differentials: string[];
  };
  metrics: {
    value: string;
    label: string;
    detail: string;
  }[];
  practiceAreas: {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    icon: string;
    highlights: string[];
  }[];
  steps: {
    number: string;
    title: string;
    description: string;
  }[];
  testimonials: {
    quote: string;
    author: string;
    role: string;
    context: string;
  }[];
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    officeHours: string;
    social: {
      linkedin: string;
      instagram: string;
    };
  };
}

export const siteContent: ContentData = {
  lawyer: {
    name: "Dra. Katiane Vieira Da Silva",
    oab: "OAB/SP 000.000 (Fictício)",
    headline: "Advocacia de Excelência e Soluções Jurídicas Estratégicas",
    shortBio: "Atuação jurídica de alta performance pautada pelo rigor técnico, discrição absoluta e atendimento personalizado para pessoas e empresas.",
    fullBio: [
      "Com sólida formação acadêmica e trajetória construída na condução de matérias complexas, a Dra. Katiane Vieira Da Silva lidera uma advocacia contemporânea inspirada nos mais renomados escritórios internacionais.",
      "O compromisso com cada cliente vai além do processo: construímos teses sob medida, aliando segurança jurídica preventiva com combatividade estratégica no contencioso de alta complexidade."
    ],
    differentials: [
      "Atendimento estritamente personalizado e sigiloso",
      "Elaboração de estratégias preventivas e de mitigação de riscos",
      "Acompanhamento direto e relatórios de status em tempo real",
      "Foco em soluções céleres e proteção patrimonial"
    ]
  },
  metrics: [
    { value: "+12", label: "Anos de Experiência", detail: "Dedicados ao contencioso e consultivo" },
    { value: "98%", label: "Taxa de Satisfação", detail: "Avaliações excelentes de clientes atendidos" },
    { value: "+1.500", label: "Demandas Conduzidas", detail: "Com foco em negociações e desfechos favoráveis" },
    { value: "100%", label: "Sigilo & Conformidade", detail: "Alinhado aos mais altos padrões de compliance" }
  ],
  practiceAreas: [
    {
      id: "empresarial",
      title: "Direito Corporativo & Contratos",
      subtitle: "Governança e Solidez Empresarial",
      description: "Blindagem jurídica, estruturação societária, elaboração de contratos sofisticados e assessoria contínua para negócios que prezam por perenidade.",
      icon: "Building2",
      highlights: ["Estruturação e Acordos Societários", "Auditoria Legal e Contratual (Due Diligence)", "Gestão Preventiva de Litígios"]
    },
    {
      id: "familia",
      title: "Direito de Família & Sucessões",
      subtitle: "Proteção Patrimonial & Relações Humanas",
      description: "Planejamento sucessório, inventários complexos e litígios de família conduzidos com a máxima discrição, empatia e segurança patrimonial.",
      icon: "ShieldAlert",
      highlights: ["Planejamento Sucessório & Holdings Familiares", "Inventários e Partilhas de Bens de Alto Valor", "Divórcios Consensuais e Litigiosos Estratégicos"]
    },
    {
      id: "civil",
      title: "Direito Civil & Contencioso Estratégico",
      subtitle: "Defesa Enérgica e Soluções de Alto Impacto",
      description: "Atuação perante tribunais estaduais e superiores em disputas contratuais, responsabilidade civil e recuperação de ativos expressivos.",
      icon: "Scale",
      highlights: ["Contencioso Cível Estratégico", "Defesa Patrimonial e Execuções Complexas", "Negociações e Mediações Extrajudiciais"]
    },
    {
      id: "trabalhista",
      title: "Direito Trabalhista Preventivo & Executivo",
      subtitle: "Mitigação de Passivos e Relações de Trabalho",
      description: "Consultoria preventiva para empresas e defesa especializada de executivos e lideranças em rescisões contratuais complexas.",
      icon: "Briefcase",
      highlights: ["Adequação de Políticas e Prevenção de Passivos", "Defesa de Executivos e Contratos de Alta Direção", "Negociações Coletivas e Sindicais"]
    }
  ],
  steps: [
    {
      number: "01",
      title: "Diagnóstico Jurídico Inicial",
      description: "Análise aprofundada dos fatos e documentos em consulta preliminar e estritamente confidencial."
    },
    {
      number: "02",
      title: "Estratégia Sob Medida",
      description: "Desenvolvimento de tese técnica individualizada, ponderando riscos, prazos e viabilidade econômica."
    },
    {
      number: "03",
      title: "Execução & Acompanhamento Próximo",
      description: "Atuação enérgica nos órgãos competentes com reporte contínuo e transparente do andamento ao cliente."
    },
    {
      number: "04",
      title: "Conclusão & Segurança Jurídica",
      description: "Finalização do litígio ou consolidação do negócio, com entrega formal e orientações preventivas futuras."
    }
  ],
  testimonials: [
    {
      quote: "A Dra. Katiane conduziu nosso planejamento sucessório com rara sensibilidade e maestria técnica. A tranquilidade que ela transmitiu para nossa família foi inestimável.",
      author: "H. M. Albuquerque",
      role: "Empresário do Setor Imobiliário",
      context: "Planejamento Sucessório & Governança"
    },
    {
      quote: "Em um litígio comercial de grande porte, sua estratégia preventiva e postura firme em mesa de negociação pouparam nossa empresa de anos de processo.",
      author: "C. R. Mendonça",
      role: "Diretora Jurídica Corporativa",
      context: "Contencioso Estratégico"
    },
    {
      quote: "Atendimento de altíssimo padrão, sem juridiquês inútil. Ela vai direto ao ponto com soluções práticas que realmente protegem o patrimônio.",
      author: "Dr. L. F. Siqueira",
      role: "Investidor e Médico",
      context: "Assessoria Contratual Privada"
    }
  ],
  contact: {
    phone: "(11) 3456-7890",
    whatsapp: "+55 (11) 98765-4321",
    email: "contato@katianevieira.adv.br",
    address: "Av. Brigadeiro Faria Lima, 3477 - 14º Andar - Itaim Bibi, São Paulo - SP",
    officeHours: "Segunda a Sexta: 09h às 18h (Atendimento mediante agendamento prévio)",
    social: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com"
    }
  }
};
