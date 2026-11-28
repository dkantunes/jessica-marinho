export type Category = "trafego" | "social" | "seo" | "ecommerce";

export type ServicePackage = {
  id: string;
  name: string;
  tagline: string;
  description: string[];
  services: string[];
  categories: Category[];
};

export const categoryLabels: Record<Category, string> = {
  trafego: "Tráfego Pago",
  social: "Social Media",
  seo: "SEO",
  ecommerce: "E-commerce",
};

export const packages: ServicePackage[] = [
  {
    id: "trafego-pago-seo",
    name: "Tráfego Pago + SEO",
    tagline: "Mais visibilidade, tráfego e oportunidades de venda.",
    description: [
      "Projeto voltado ao aumento do tráfego para seu site, WhatsApp ou canal de vendas, trabalhando simultaneamente o tráfego orgânico para otimizar tempo, recursos e geração de leads.",
    ],
    services: [
      "Estratégias de tráfego pago",
      "Campanhas de aquisição de clientes",
      "Estratégias de SEO",
      "Otimização para mecanismos de busca",
      "Trabalho integrado entre tráfego pago e orgânico",
      "Foco em geração de oportunidades comerciais",
    ],
    categories: ["trafego", "seo"],
  },
  {
    id: "trafego-social-semanal",
    name: "Tráfego Pago + Social Media Semanal",
    tagline: "Marketing integrado com acompanhamento próximo.",
    description: [
      "Aumento do tráfego com leads qualificados para seu canal de vendas e gestão da rede social do seu negócio.",
      "Inclui reuniões presenciais semanais para alinhamento das propostas, apresentação de resultados, planejamento de objetivos e futuros projetos, além da criação de conteúdo, fotos e vídeos.",
    ],
    services: [
      "Gestão de tráfego pago",
      "Captação de leads qualificados",
      "Gestão de redes sociais",
      "Reuniões presenciais semanais",
      "Alinhamento estratégico",
      "Apresentação de resultados",
      "Planejamento de campanhas e projetos",
      "Criação de conteúdos, fotos e vídeos",
    ],
    categories: ["trafego", "social"],
  },
  {
    id: "trafego-social-quinzenal",
    name: "Tráfego Pago + Social Media Quinzenal",
    tagline: "Estratégia e acompanhamento a cada etapa.",
    description: [
      "Aumento do tráfego com leads qualificados para seu canal de vendas e gestão da rede social do seu negócio.",
      "Inclui reuniões presenciais quinzenais para alinhamento das propostas, apresentação de resultados, planejamento de objetivos e futuros projetos, além da criação de conteúdo, fotos e vídeos.",
    ],
    services: [
      "Gestão de tráfego pago",
      "Captação de leads qualificados",
      "Gestão de redes sociais",
      "Reuniões presenciais quinzenais",
      "Alinhamento estratégico",
      "Apresentação de resultados",
      "Planejamento de campanhas e projetos",
      "Criação de conteúdos, fotos e vídeos",
    ],
    categories: ["trafego", "social"],
  },
  {
    id: "trafego-social-mensal",
    name: "Tráfego Pago + Social Media Mensal",
    tagline: "Presença digital e anúncios trabalhando juntos.",
    description: [
      "Aumento do tráfego com leads qualificados para seu canal de vendas e gestão da rede social do seu negócio.",
      "Inclui reuniões presenciais mensais para alinhamento das propostas, apresentação de resultados, planejamento de objetivos e futuros projetos, além da criação de conteúdo, fotos e vídeos.",
    ],
    services: [
      "Gestão de tráfego pago",
      "Captação de leads qualificados",
      "Gestão de redes sociais",
      "Reuniões presenciais mensais",
      "Alinhamento estratégico",
      "Apresentação de resultados",
      "Planejamento de campanhas e projetos",
      "Criação de conteúdos, fotos e vídeos",
    ],
    categories: ["trafego", "social"],
  },
  {
    id: "gestao-ecommerce",
    name: "Gestão de E-commerce",
    tagline: "Sua loja virtual mais estratégica e eficiente.",
    description: [
      "Gerenciamento da sua loja virtual, anúncios pagos, descrições de produtos e otimização de custos, além da elaboração de promoções, campanhas e criação de criativos.",
    ],
    services: [
      "Gerenciamento da loja virtual",
      "Gestão de anúncios pagos",
      "Criação e otimização de descrições de produtos",
      "Otimização de custos",
      "Elaboração de promoções",
      "Planejamento de campanhas",
      "Criação de criativos comerciais",
    ],
    categories: ["ecommerce"],
  },
  {
    id: "gestao-ecommerce-ultra",
    name: "Gestão de E-commerce Ultra",
    tagline: "Uma gestão completa para destacar seus produtos.",
    description: [
      "Gerenciamento da sua loja virtual, anúncios pagos, descrições de produtos e otimização de custos, elaboração de promoções e campanhas, criação de criativos, fotos e vídeos dos produtos.",
    ],
    services: [
      "Gerenciamento da loja virtual",
      "Gestão de anúncios pagos",
      "Descrições e otimização de produtos",
      "Otimização de custos",
      "Planejamento de promoções",
      "Criação de campanhas",
      "Desenvolvimento de criativos",
      "Produção de fotos dos produtos",
      "Produção de vídeos dos produtos",
    ],
    categories: ["ecommerce"],
  },
  {
    id: "social-media",
    name: "Social Media",
    tagline: "Sua marca presente, profissional e estratégica.",
    description: [
      "Gerenciamento da rede social do seu negócio, criação de criativos, artes e posts para fortalecer a presença digital da marca e manter uma comunicação profissional com seu público.",
    ],
    services: [
      "Gerenciamento de redes sociais",
      "Planejamento de conteúdo",
      "Criação de criativos",
      "Desenvolvimento de artes",
      "Criação de posts",
      "Organização da presença digital",
    ],
    categories: ["social"],
  },
  {
    id: "social-media-ultra",
    name: "Social Media Ultra",
    tagline: "Conteúdo completo para sua marca se destacar.",
    description: [
      "Uma solução ampliada de Social Media, com criação de conteúdo, criativos, posts, fotos e vídeos para fortalecer a identidade da marca e gerar conexão com o público.",
    ],
    services: [
      "Planejamento de conteúdo",
      "Criação de conteúdo",
      "Desenvolvimento de criativos",
      "Criação de posts",
      "Produção de fotos",
      "Produção de vídeos",
      "Comunicação estratégica para redes sociais",
    ],
    categories: ["social"],
  },
  {
    id: "social-ecommerce",
    name: "Social E-commerce",
    tagline: "Transforme seus produtos em oportunidades de venda.",
    description: [
      "Gestão de conteúdo comercial para E-commerce, incluindo cadastro de produtos, criação de anúncios focados em retorno sobre investimento, produção de fotos, vídeos e lives dos produtos para a plataforma.",
    ],
    services: [
      "Cadastro de produtos",
      "Criação de anúncios comerciais",
      "Estratégias focadas em retorno sobre investimento",
      "Produção de fotos dos produtos",
      "Produção de vídeos",
      "Lives de apresentação de produtos",
      "Conteúdo estratégico para plataformas de venda",
    ],
    categories: ["ecommerce", "social"],
  },
  {
    id: "trafego-pago-basic",
    name: "Tráfego Pago Basic",
    tagline: "Mais pessoas certas conhecendo seu negócio.",
    description: [
      "Estratégias de tráfego pago para atrair leads qualificados e potenciais clientes para seu negócio físico ou online.",
    ],
    services: [
      "Planejamento de campanhas",
      "Gestão de anúncios pagos",
      "Segmentação de público",
      "Estratégias de aquisição de leads",
      "Direcionamento de potenciais clientes para os canais de venda",
    ],
    categories: ["trafego"],
  },
];
