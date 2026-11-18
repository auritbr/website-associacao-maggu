import alexPhoto from "@/assets/equipe/equipe-alex.png";
import alexandrePhoto from "@/assets/equipe/equipe-alexandre.png";
import homeTerritoryHero from "@/assets/index/hero-territorio.png";
import homeArtHero from "@/assets/index/hero-arte.png";
import homeInitiativesHero from "@/assets/index/hero-frentes.png";
import radioMagguImage from "@/assets/radio-maggu/projeto.png";
import laboratorioImage from "@/assets/laboratorio/hero-projeto.png";
import memoriaImage from "@/assets/memoria/projeto.png";
import esporteImage from "@/assets/esporte/projeto.png";
import infanciarImage from "@/assets/infanciar/projeto.png";
import jardimLiterarioImage from "@/assets/jardim-literario/projeto.png";
import cineclubeImage from "@/assets/cineclube/projeto.png";
import boraFazerTeatroImage from "@/assets/bora-fazer-teatro/projeto.png";
import teatroEscolaImage from "@/assets/teatro-escola-maggu/projeto.png";
import cristianoPhoto from "@/assets/equipe/equipe-cristiano.png";
import rafaelaPhoto from "@/assets/equipe/equipe-rafaela.png";
import givaldoPhoto from "@/assets/equipe/equipe-givaldo.png";
import pedroPhoto from "@/assets/equipe/equipe-pedro.png";
import diogoPhoto from "@/assets/equipe/equipe-diogo.png";
import jorgePhoto from "@/assets/equipe/equipe-jorge.png";

// Centralized demo content. Easy to edit.
export const site = {
  name: "Associação Sócio Cultural Maggu",
  short: "Associação Maggu",
  tagline: "Cultura, formação e território",
  phone: "(11) 4002-8922",
  whatsapp: "https://wa.me/message/RGXHAG6IXRUYD1",
  whatsappMsg: "Olá! Acessei o site da Associação Maggu e gostaria de mais informações.",
  email: "comunicacaomktmaggu@gmail.com",
  address: "Rua Em Projeto A, 33 — Benedito Bentes, Maceió - AL, 57084-411",
  hours: "Seg a Sex, 9h às 18h",
  social: {
    linkedin: "https://www.linkedin.com/in/associacao-maggu-4516a8403/",
    youtube: "https://www.youtube.com/@TeatroEscolaMaggu",
    facebook: "https://www.facebook.com/profile.php?id=61593631440664",
    instagram: "https://www.instagram.com/associacaomaggu",
    whatsapp: "https://wa.me/message/RGXHAG6IXRUYD1",
  },
};

export const slides = [
  {
    title: "Cultura que nasce no território e transforma pessoas.",
    text: "No Benedito Bentes, em Maceió, a Associação Maggu conecta arte, educação, memória, cinema, leitura, comunicação, esporte, sustentabilidade e cidadania para ampliar direitos, fortalecer vínculos e criar novas possibilidades.",
    image: homeTerritoryHero,
    buttons: [
      { label: "Conheça a Maggu", to: "/quem-somos" },
      { label: "Conheça o Ecossistema", to: "/ecossistema" },
    ],
  },
  {
    title: "Muitas frentes. Um mesmo compromisso com o território.",
    text: "Arte, audiovisual, leitura, infância, esporte e sustentabilidade se organizam em eixos que se conectam no Ecossistema Maggu.",
    image: homeArtHero,
    buttons: [{ label: "Explorar o Ecossistema", to: "/ecossistema" }],
  },
  {
    title: "A arte como instrumento de transformação social.",
    text: "Formação, criação, convivência, memória e participação cultural construídas com a comunidade do Benedito Bentes.",
    image: homeInitiativesHero,
    buttons: [{ label: "Conheça os projetos", to: "/projetos" }],
  },
];

export const projects = [
  {
    slug: "teatro-escola-maggu",
    name: "Teatro Escola Maggu",
    title: "Teatro Escola Maggu — formação, criação e encontro.",
    category: "Arte, Cultura & Formação",
    short: "Espaço de formação, criação e produção cultural no Benedito Bentes.",
    description: "O Teatro Escola Maggu é um espaço de formação, criação e produção cultural no Benedito Bentes. A partir do teatro e do diálogo com outras linguagens artísticas, promove experiências que estimulam expressão, criatividade, autonomia, convivência e acesso à cultura. O espaço recebe cursos, oficinas, ensaios, produções, encontros e ações do Ecossistema Maggu, aproximando crianças, adolescentes, jovens e adultos da experiência artística.",
    color: "brand-red",
    image: teatroEscolaImage,
    ctas: [
      { label: "Conheça as formações", to: "/contato" },
      { label: "Ver agenda", to: "/agenda" },
    ],
  },
  {
    slug: "bora-fazer-teatro",
    name: "Bora Fazer Teatro?",
    title: "Bora Fazer Teatro?",
    category: "Arte, Cultura & Formação",
    short: "Percurso de formação teatral com turmas organizadas por nível de experiência.",
    description: "Um percurso de formação teatral para quem quer começar, aprofundar experiências ou avançar para processos de montagem. As turmas são organizadas por nível de experiência, com aprendizagem prática, jogos, expressão, improvisação, voz, cena e criação.",
    color: "brand-orange",
    image: boraFazerTeatroImage,
    ctas: [{ label: "Ver turmas e inscrições", to: "/contato" }],
  },
  {
    slug: "cineclube-teatro-maggu",
    name: "Cineclube Teatro Maggu",
    title: "Cinema para ver, conversar e transformar.",
    category: "Audiovisual & Comunicação",
    short: "Cinema como espaço de encontro, repertório, reflexão e formação de público.",
    description: "O Cineclube Teatro Maggu aproxima o público do cinema por meio de sessões, mostras, debates e ações formativas. Mais do que exibir filmes, cria espaços de encontro, repertório, reflexão e formação de público. A iniciativa participa de circuitos e mostras audiovisuais e amplia o acesso a produções nacionais e internacionais, valorizando também recursos de acessibilidade quando disponíveis.",
    color: "brand-cyan",
    image: cineclubeImage,
    ctas: [
      { label: "Ver próximas sessões", to: "/agenda" },
      { label: "Conheça nossa memória audiovisual", to: "/contato" },
    ],
  },
  {
    slug: "jardim-literario-maggu",
    name: "Jardim Literário Maggu",
    title: "Livros que circulam. Histórias que permanecem.",
    category: "Livro, Leitura & Memória",
    short: "Iniciativa de leitura, circulação de livros e construção de memória comunitária.",
    description: "O Jardim Literário Maggu é uma iniciativa de incentivo à leitura, circulação de livros e construção de memória comunitária. A biblioteca aproxima livros e pessoas, promove doações, ações de leitura e experiências que reconhecem cada obra como portadora de histórias. Na campanha de doação, o livro pode chegar acompanhado de uma carta contando o que aquela obra representa para quem a doa, transformando a doação também em gesto de memória.",
    color: "brand-gold",
    image: jardimLiterarioImage,
    ctas: [
      { label: "Doe livros", to: "/contato" },
      { label: "Conheça a biblioteca", to: "/contato" },
    ],
  },
  {
    slug: "infanciar",
    name: "INFANCIAR — Quando a Rua Volta a Sonhar",
    title: "Quando a rua volta a sonhar, a infância volta a ocupar seu lugar.",
    category: "Infância, Cidadania & Território",
    short: "Iniciativa que reconhece o brincar como direito e a rua como espaço de convivência.",
    description: "INFANCIAR é uma iniciativa que reconhece o brincar como direito e a rua como espaço possível de convivência, imaginação, cultura e pertencimento. Por meio de ocupações criativas, jogos, arte e experiências comunitárias, o projeto convida crianças, famílias e território a reconstruírem relações com o espaço público e com o direito de viver a infância.",
    color: "brand-orange",
    image: infanciarImage,
    ctas: [{ label: "Conheça o INFANCIAR", to: "/contato" }],
  },
  {
    slug: "esporte-na-comunidade",
    name: "Esporte na Comunidade",
    title: "Movimento que forma. Esporte que aproxima.",
    category: "Esporte, Bem-estar & Inclusão",
    short: "Práticas esportivas, formação cidadã e convivência como caminhos de desenvolvimento humano.",
    description: "O Esporte na Comunidade integra práticas esportivas, formação cidadã e convivência. A proposta utiliza esporte e lazer como instrumentos de desenvolvimento humano, inclusão, disciplina, saúde e fortalecimento comunitário. A Associação Maggu está inscrita no Cadastro Alagoano do Esporte — CAE, fortalecendo institucionalmente sua atuação nessa área.",
    color: "brand-petrol",
    image: esporteImage,
    ctas: [{ label: "Conheça as atividades esportivas", to: "/contato" }],
  },
  {
    slug: "em-memoria-de-mim",
    name: "Em Memória de Mim",
    title: "Uma obra que atravessa gerações.",
    category: "Arte, Cultura & Formação",
    short: "Produção construída ao longo dos anos que reúne teatro, memória, fé, território e criação coletiva.",
    description: "Nascida da trajetória da Paixão de Cristo iniciada em 2001, Em Memória de Mim reúne teatro, memória, fé, território e criação coletiva em uma produção construída ao longo dos anos com a participação de artistas e comunidade. A obra representa um dos principais fios da memória artística que antecede a atual Associação e ajuda a contar a relação histórica da Maggu com o teatro e com o Benedito Bentes.",
    color: "brand-red",
    image: memoriaImage,
    ctas: [{ label: "Conheça essa história", to: "/contato" }],
  },
  {
    slug: "educativa-radio-web-maggu",
    name: "Educativa Rádio Web Maggu",
    title: "Comunicação que aproxima.",
    category: "Audiovisual & Comunicação",
    short: "Frente de comunicação comunitária e produção de conteúdo que amplia vozes.",
    description: "A Educativa Rádio Web Maggu é uma frente de comunicação comunitária e produção de conteúdo que amplia vozes, divulga cultura, compartilha informação e cria novas formas de conexão entre iniciativas, artistas, comunidade e território.",
    color: "brand-cyan",
    image: radioMagguImage,
    ctas: [{ label: "Conheça a Educativa", to: "/contato" }],
  },
  {
    slug: "laboratorio-de-arte-sustentavel",
    name: "Laboratório de Arte Sustentável",
    title: "Materiais esquecidos. Novas possibilidades.",
    category: "Sustentabilidade & Desenvolvimento",
    short: "Materiais reaproveitáveis transformados em experiências de criação, aprendizagem e consciência ambiental.",
    description: "O Laboratório de Arte Sustentável transforma materiais reaproveitáveis em experiências de criação, aprendizagem e consciência ambiental. Papel, papelão, PET, tampinhas e outros materiais deixam de ser apenas descarte e passam a integrar processos artísticos e educativos.",
    color: "brand-lime",
    image: laboratorioImage,
    ctas: [{ label: "Conheça o Laboratório", to: "/contato" }],
  },
] as const;

export const team = [
  { name: "Cristiano Alcides da Silva Paes", role: "Diretor Geral", image: cristianoPhoto },
  { name: "Rafaela da Silva Leite", role: "Diretora Administrativo-Financeira", image: rafaelaPhoto },
  { name: "Givaldo Ferreira da Silva", role: "Conselheiro Fiscal", image: givaldoPhoto },
  { name: "Pedro Rogério Lopes Vespasiano", role: "Designer", image: pedroPhoto },
  { name: "Diogo Philipe Ramos da Silva", role: "Conselheiro Fiscal", image: diogoPhoto },
  { name: "Jorge", role: "Produtor Cultural", image: jorgePhoto },
  { name: "Alexandre Silva", role: "Teatro e Audiovisual", image: alexandrePhoto },
  { name: "Alex Sandro de Oliveira Silva", role: "Conselheiro Fiscal", image: alexPhoto },
];

export const albums = [
  { year: 2026, slug: "oficinas-de-teatro-2026", title: "Oficinas de Teatro", count: 12, description: "Registros das oficinas regulares realizadas em 2026.",
    cover: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1523207911345-32501502db22?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1533158307587-828f0a76ef46?auto=format&fit=crop&w=1600&q=80",
    ]},
  { year: 2026, slug: "apresentacao-de-encerramento-2026", title: "Apresentação de Encerramento", count: 10, description: "Mostra final do primeiro semestre.",
    cover: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1600&q=80",
    ]},
  { year: 2026, slug: "encontro-com-a-comunidade-2026", title: "Encontro com a Comunidade", count: 8, description: "Rodas de conversa e apresentações abertas.",
    cover: "https://images.unsplash.com/photo-1519683384663-1de1a1e3f6a7?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1519683384663-1de1a1e3f6a7?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80",
    ]},
  { year: 2025, slug: "mostra-cultural-2025", title: "Mostra Cultural", count: 9, description: "Programação da mostra cultural anual.",
    cover: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1533158307587-828f0a76ef46?auto=format&fit=crop&w=1600&q=80",
    ]},
  { year: 2025, slug: "formacao-de-jovens-2025", title: "Formação de Jovens", count: 7, description: "Registros do programa de formação para jovens.",
    cover: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    photos: ["https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80"]},
  { year: 2024, slug: "circulacao-de-espetaculos-2024", title: "Circulação de Espetáculos", count: 11, description: "Registro das apresentações em diferentes bairros.",
    cover: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
    photos: ["https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1600&q=80"]},
  { year: 2023, slug: "temporada-teatral-2023", title: "Temporada Teatral", count: 6, description: "Temporada realizada em espaços parceiros.",
    cover: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80",
    photos: ["https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1600&q=80"]},
];

/**
 * TIPO 1 — DOCUMENTO INSTITUCIONAL (destino: Transparência).
 * Estatuto, atas, certidões, políticas e relatórios institucionais.
 * Somente documentos reais e validados. Nenhum item demonstrativo.
 */
export type InstitutionalDocument = {
  name: string;
  category: "Documentos" | "Relatórios" | "Integridade";
  year: number;
  format: string;
  url: string;
};

export const documents: InstitutionalDocument[] = [];

