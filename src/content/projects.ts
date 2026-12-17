// Portfólio do estúdio.
// Para adicionar um projeto: coloque as imagens em /public/projetos/<slug>/
// e acrescente um item nesta lista. A página /projetos/<slug> é gerada sozinha.

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "Identidade visual" | "Landing page" | "Site" | "Instagram" | "Sistema";
  year?: string; // só quando confirmado
  summary: string; // uma linha, aparece no card
  description: string[]; // parágrafos da página do projeto
  cover: string; // imagem do card
  coverBg?: string; // cor de fundo do card quando a capa é um logo
  unoptimized?: boolean; // serve as imagens da galeria direto, sem o otimizador da Vercel (já estão em WebP leve)
  coverInvert?: boolean; // inverte a capa (logo preto em fundo escuro)
  gallery: string[];
  services: string[];
  // Campos opcionais do case: só aparecem na página quando preenchidos, com informação real.
  problem?: string; // como era a situação do cliente antes
  result?: string; // o que mudou depois da entrega
  testimonial?: { quotes: string[]; author: string }; // só com autorização do cliente
  links?:{ behance?: string; live?: string; instagram?: string };
};

export const projects: Project[] = [
  {
    slug: "orka-studio",
    title: "Orka Studio",
    client: "Orka Studio",
    category: "Landing page",
    summary: "Página de um estúdio de tecnologia do Sertão.",
    description: [
      "Landing page da Orka Studio, estúdio que faz landing pages, sites, sistemas e automações sob medida.",
      "A página apresenta os serviços, os cases, a história do estúdio e as tecnologias usadas, com chamadas para conversar sobre o projeto.",
    ],
    cover: "/projetos/orka-studio/capa.webp",
    gallery: ["/projetos/orka-studio/computador.webp"],
    services: ["Landing page"],
    unoptimized: true,
    links: { live: "https://orkast-page.vercel.app/" },
  },
  {
    slug: "iris-comunicacao",
    title: "Iris Comunicação",
    client: "Iris Comunicação Integrada",
    category: "Landing page",
    summary: "Página de uma agência de comunicação integrada.",
    description: [
      "Landing page da Iris Comunicação Integrada, agência especializada em comunicação pública, organizacional e corporativa.",
      "A página reúne os casos da agência, as soluções, as etapas do processo e um formulário de contato.",
    ],
    cover: "/projetos/iris-comunicacao/capa.webp",
    gallery: ["/projetos/iris-comunicacao/computador.webp", "/projetos/iris-comunicacao/celular.webp"],
    services: ["Landing page", "Versão para celular"],
    unoptimized: true,
    links: { live: "https://iris-project-one.vercel.app/" },
  },
  {
    slug: "gleidson-design",
    title: "Gleidson Design",
    client: "Gleidson Rodrigo",
    category: "Landing page",
    summary: "Página pessoal de um designer de branding.",
    description: [
      "Landing page de Gleidson Rodrigo, profissional de branding e design digital.",
      "A página apresenta formações, habilidades, certificados e trabalhos, e termina em um formulário de contato.",
    ],
    cover: "/projetos/gleidson-design/capa.webp",
    gallery: ["/projetos/gleidson-design/computador.webp", "/projetos/gleidson-design/celular.webp"],
    services: ["Landing page", "Versão para celular"],
    unoptimized: true,
    links: { live: "https://gleidson-lp.vercel.app/" },
  },
  {
    slug: "imperio-das-oticas-site",
    title: "Império das Óticas: site",
    client: "Distribuidora Império das Óticas",
    category: "Landing page",
    summary: "Página de vendas de uma distribuidora de óticas.",
    description: [
      "Landing page da Distribuidora Império das Óticas, de Patos-PB, que vende armações e acessórios para o Brasil todo.",
      "A página explica como comprar e leva direto para o catálogo ou para o WhatsApp, com a identidade visual que criamos para a marca.",
    ],
    cover: "/projetos/imperio-das-oticas-site/capa.webp",
    gallery: [
      "/projetos/imperio-das-oticas-site/computador.webp",
      "/projetos/imperio-das-oticas-site/celular.webp",
    ],
    services: ["Landing page", "Versão para celular"],
    unoptimized: true,
    links: { live: "https://imperio-das-oticas.vercel.app/" },
  },
  {
    slug: "imperio-das-oticas-catalogo",
    title: "Império das Óticas: catálogo e estoque",
    client: "Distribuidora Império das Óticas",
    category: "Sistema",
    summary: "Catálogo online com pedido pelo WhatsApp e sistema de estoque.",
    description: [
      "Catálogo online da Distribuidora Império das Óticas: o cliente escolhe a armação, a cor e a quantidade, monta o pedido e envia tudo de uma vez pelo WhatsApp.",
      "Também desenvolvemos o sistema de estoque da distribuidora, de acesso restrito à equipe, que alimenta o catálogo.",
    ],
    cover: "/projetos/imperio-das-oticas-catalogo/capa.webp",
    gallery: [
      "/projetos/imperio-das-oticas-catalogo/computador.webp",
      "/projetos/imperio-das-oticas-catalogo/celular.webp",
    ],
    services: ["Catálogo online", "Pedido pelo WhatsApp", "Sistema de estoque"],
    unoptimized: true,
    links: { live: "https://imperio-catalogo.vercel.app/" },
  },
  {
    slug: "imperio-das-oticas",
    title: "Império das Óticas",
    client: "Distribuidora Império das Óticas",
    category: "Identidade visual",
    year: "2026",
    summary: "Marca de distribuidora de óticas: coroa, azul royal e dourado.",
    description: [
      "Identidade visual completa para a Distribuidora Império das Óticas. A coroa virou o símbolo da marca e traduz o nome “Império” de forma direta e memorável.",
      "O azul royal (#004AAD) é a cor principal e o dourado (#F1A530) aparece no símbolo e nos destaques. A tipografia combina Catchy Mager nos títulos com DM Sans nos textos.",
      "O projeto inclui versões da logomarca para fundos claros e escuros, reduções do símbolo, ícones e padrão de óculos, além das aplicações na fachada da loja e no vestuário.",
    ],
    cover: "/projetos/imperio-das-oticas/capa-case.webp",
    gallery: [
      "/projetos/imperio-das-oticas/01-capa.webp",
      "/projetos/imperio-das-oticas/03-logomarca.webp",
      "/projetos/imperio-das-oticas/04-versoes.webp",
      "/projetos/imperio-das-oticas/05-simbolo.webp",
      "/projetos/imperio-das-oticas/06-elementos.webp",
      "/projetos/imperio-das-oticas/07-paleta.webp",
      "/projetos/imperio-das-oticas/08-tipografia.webp",
      "/projetos/imperio-das-oticas/09-fachada.webp",
      "/projetos/imperio-das-oticas/10-camiseta.webp",
    ],
    services: ["Logomarca", "Paleta e tipografia", "Elementos gráficos", "Fachada", "Vestuário"],
    result:
      "Depois da nova identidade, a Império das Óticas passou a usar a marca de forma consistente em todos os lugares onde aparece: redes sociais, anúncios e materiais da loja, como a fachada e as caixas de entrega.",
    testimonial: {
      quotes: ["Perfeito! Você é top!", "Agora podemos ter uma comunicação mais assertiva com o nosso público."],
      author: "Cinthia, gerente da Império das Óticas",
    },
    links: {},
  },
  {
    slug: "easylens",
    title: "EasyLens",
    client: "EasyLens",
    category: "Identidade visual",
    year: "2026",
    summary: "Logo e rótulo para um limpa lentes.",
    problem: "A EasyLens ainda não tinha nada de marca. O pedido foi criar do zero a logo e o rótulo.",
    description: [
      "Criamos a logo e o rótulo da EasyLens, um limpa lentes. O símbolo é um óculos com uma gota em uma das lentes, então dá para entender o produto de cara. As cores são azul-marinho e turquesa.",
      "No rótulo de 30 ml, a marca fica na frente, com o modo de uso e os cuidados organizados ao lado.",
    ],
    cover: "/projetos/easylens/capa-case.webp",
    gallery: ["/projetos/easylens/capa-case.webp"],
    services: ["Logo", "Rótulo"],
    links: {},
  },
  {
    slug: "joao-paulo-engenharia-civil",
    title: "João Paulo Engenharia Civil",
    client: "João Paulo Engenharia Civil",
    category: "Identidade visual",
    year: "2026",
    summary: "Um J que vira construção.",
    problem: "A João Paulo Engenharia Civil ainda não tinha nada de marca. O pedido foi criar do zero a logo.",
    description: [
      "Criamos a logo da João Paulo Engenharia Civil. O J do nome ganha forma de prédio, com linhas que lembram uma estrutura em obra. A marca tem versões para fundo branco, azul e preto.",
    ],
    cover: "/projetos/joao-paulo-engenharia-civil/capa-case.webp",
    gallery: ["/projetos/joao-paulo-engenharia-civil/capa-case.webp"],
    services: ["Logo"],
    links: {},
  },
  {
    slug: "bewear-shop",
    title: "Bewear Shop",
    client: "Projeto próprio",
    category: "Sistema",
    year: "2025",
    summary: "SaaS de loja virtual: identidade visual e plataforma completa.",
    description: [
      "O Bewear Shop é uma plataforma de loja virtual para pequenos negócios, criada do zero: marca, interface e sistema.",
      "Foi o projeto que deu origem ao nome Bewear e à identidade que hoje assina o estúdio.",
    ],
    cover: "/logo-wordmark.svg",
    coverBg: "#18181b",
    coverInvert: true,
    unoptimized: true,
    gallery: [
      "/projetos/bewear-shop/vitrine-desktop.webp",
      "/projetos/bewear-shop/produto-desktop.webp",
      "/projetos/bewear-shop/dashboard-desktop.webp",
      "/projetos/bewear-shop/produtos-desktop.webp",
      "/projetos/bewear-shop/pedidos-desktop.webp",
      "/projetos/bewear-shop/vitrine-mobile.webp",
      "/projetos/bewear-shop/produto-mobile.webp",
    ],
    services: ["Identidade visual", "UI/UX", "Desenvolvimento"],
    links: {},
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
