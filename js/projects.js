// Dados do portfólio — edite aqui para adicionar, remover ou corrigir projetos.
//
// FUNCOES: os filtros que aparecem no grid. Um filtro sem nenhum vídeo fica escondido.
// CLIENTES: aparecem na seção "quem já trabalhou com a jubu", nessa ordem.
//   - logo: imagem quadrada (logo ou foto da pessoa)
//   - credito (opcional): crédito da foto, quando a licença pede
//   - descricao (opcional): parágrafos de texto mostrados na página do cliente, abaixo do nome;
//     um cliente sem projetos mas com descricao também ganha página (só com o texto)
//   - inclui (opcional): chaves de outros clientes cujos projetos também aparecem na
//     página deste (ex.: trabalhos feitos via produtora); o grid principal não muda
// PROJETOS: cada vídeo do grid.
//   - platform: "youtube", "vimeo" ou "instagram"
//   - id: o código do vídeo (youtu.be/<id>, youtube.com/shorts/<id>, vimeo.com/<id> ou instagram.com/reel/<id>)
//   - cliente e ano (opcionais): sem eles o card mostra só o título
//   - funcoes: chaves de FUNCOES (pode ter mais de uma)
//   - thumb (opcional): imagem própria; sem ela usa a miniatura do YouTube
//     (reels do Instagram não têm miniatura pública: baixe a capa e passe aqui; sem thumb aparece um card neutro)
//   - formato (opcional): "vertical" para vídeos 9:16 (shorts/reels); ocupa 3 linhas no grid

const FUNCOES = {
  direcao: "direção",
  coordenacao: "coordenação de pós",
  edicao: "edição",
  producao: "produção",
  captacao: "captação",
  color: "color",
};

const CLIENTES = {
  christian: {
    nome: "Christian Dunker",
    logo: "img/clientes/christian.jpg",
    descricao: [
      "Por quase 10 anos, trabalhei dentro do canal Christian Dunker, começando como editora de vídeos e depois me envolvendo com a produção do canal.",
      "No projeto, o psicanalista Christian Dunker abriu um espaço democrático de debate e ensino sobre psicanálise e filosofia. Realizamos conversas com convidados como Rita Von Hunty, Jessé Souza, Vladimir Safatle e Guilherme Boulos.",
      "No quadro Desejo em Cena, sobre cinema e psicanálise, tive a oportunidade de expandir meu conhecimento de produção, experimentando com a direção de arte, construindo figurinos e cenários que conversam com os filmes comentados por Dunker.",
    ],
  },
  tati: {
    nome: "Tati Bernardi",
    logo: "img/clientes/tati.jpg",
    descricao: [
      "Fiz parte da equipe de produção do canal de YouTube da jornalista Tati Bernardi, que apresenta os programas Você Não Sabe O Que Sofri, Desculpa o Transtorno, com Christian Dunker e Reparação Histérica com Milly Lacombe e Manuela Cantuária.",
    ],
  },
  jogouonde: {
    nome: "Jogou Onde? com Milly Lacombe e Alicia Klein",
    logo: "img/clientes/jogouonde.jpg",
    descricao: [
      "Em parceria com a Duke Estúdio, fui responsável pela transmissão, edição, design e publishing de conteúdos nos primeiros dois meses de lançamento do canal Jogou Onde? com Milly e Alicia no YouTube.",
    ],
  },
  boulos: { nome: "Guilherme Boulos", logo: "img/clientes/boulos.jpg" },
  orlando: { nome: "Orlando Silva", logo: "img/clientes/orlando.jpg" },
  tvcultura: {
    nome: "TV Cultura",
    logo: "img/clientes/tvcultura.jpg",
    descricao: [
      "De 2021 a 2023 trabalhei na TV Cultura como estagiária e assistente de produção.",
      "Passei por programas como Metrópolis, Ismael Vivo, Exponencial, Quintal da Cultura e Último Pouso, além de ter feito parte de projetos educacionais em parceria com a Secretaria Municipal de Educação.",
    ],
  },
  baptixta: {
    nome: "Baptixta",
    logo: "img/clientes/baptixta.jpg",
    descricao: [
      "Com o game designer Baptixta, também criador de conteúdo, professor e top voice do Linkedin, realizei um trabalho de planejamento de redes sociais, captação e edição de vídeo.",
      "Trabalhamos juntos para encontrar um formato que fizesse sentido para suas redes e seus objetivos - pensando em linguagem, cenário, conteúdo - e conseguindo desestagnar seu número de seguidores e desenvolver uma comunidade dentro do seu nicho.",
      "Além disso, também me envolvi na captação, direção de arte e fotografia e criação de cenário para o curso Game Design Experience.",
    ],
  },
  palafita: {
    nome: "Palafita Filmes",
    logo: "img/clientes/palafita.jpg",
    descricao: [
      "Na produtora Palafita Filmes, fui estagiária, editora de vídeos, coordenadora de pós-produção, trabalhando tanto em conteúdos para as redes sociais da produtora, como teasers e making ofs, quanto para clientes como Instituto C&A, Instituto Alana, AMBEV, Sempre Engenharia e Contemporary Education.",
    ],
    // projetos desses clientes foram feitos junto com a Palafita
    inclui: ["alana", "cea", "contemporary"],
  },
  genialcare: {
    nome: "Genial Care",
    logo: "img/clientes/genialcare.jpg",
    descricao: [
      "Em 2021 e 2023 fui coordenadora de pós-produção de projetos da Genial Care, empresa de serviços focados em saúde mental de pessoas autistas.",
      "Durante esses processos, realizei um acompanhamento contínuo com o cliente, a fim de entender suas necessidades para o audiovisual tanto de videoaulas quanto para conteúdos de marketing nas redes sociais.",
      "Coordenei uma equipe composta por três editores, um colorista e um motion designer, para as entregas mensais que realizamos em diferentes frentes.",
    ],
  },
  cea: {
    nome: "Instituto C&A",
    logo: "img/clientes/cea.jpg",
    descricao: [
      "Em 2020 e 2021 trabalhei junto à Palafita Filmes, como coordenadora de pós-produção, em lives e conteúdos institucionais para o Instituto C&A.",
      "Entre os convidados das lives estavam Thelminha Assis, Ellen Oléria e Thiago Correia.",
    ],
  },
  alana: {
    nome: "Instituto Alana",
    logo: "img/clientes/alana.jpg",
    descricao: [
      "Junto à produtora Palafita Filmes, coordenei a pós-produção do anúncio do Criativos da Escola 2020 e o Manifesto do Instituto Alana de 2021.",
      "O projeto incentiva o protagonismo de jovens na solução de problemas socio-ambientais em suas escolas e comunidades, o desafio era fazer isso em pleno período de pandemia, com todos isolados.",
    ],
  },
  contemporary: {
    nome: "Contemporary Education",
    logo: "img/clientes/contemporary.svg",
    descricao: [
      "Entre 2019 e 2020, em parceria com a Palafita Filmes, editei os vídeos da Contemporary Education, empresa da educadora Sarah Weiler",
      "As produções foram realizadas a fim de divulgar o método de ensino que incentiva os alunos a serem mais criativos, encontrando novas formas de resolver problemas que enfrentamos como indivíduos e problemas comuns a toda humanidade.",
    ],
  },
};

const IMG = "img/project-images"

const PROJETOS = [
  // Orlando Silva — reels do Instagram (capas em img/project-images/orlando/<id>.jpg)
  { titulo: "Nenhum homem preto chega a lugar nenhum sozinho", cliente: "orlando", ano: 2026, platform: "instagram", id: "DeC0FtXjnX9", funcoes: ["direcao", "edicao", "producao", "captacao"], formato: "vertical", thumb: `${IMG}/orlando/DeC0FtXjnX9.jpg` },
  { titulo: "Sou candidato a deputado federal por São Paulo", cliente: "orlando", ano: 2026, platform: "instagram", id: "Dd3mplvFPHl", funcoes: ["direcao", "edicao", "producao"], formato: "vertical", thumb: `${IMG}/orlando/Dd3mplvFPHl.jpg` },
  { titulo: "Voto antirracista", cliente: "orlando", ano: 2026, platform: "instagram", id: "Dd4kZvSgSei", funcoes: ["direcao", "coordenacao", "producao"], formato: "vertical", thumb: `${IMG}/orlando/Dd4kZvSgSei.jpg` },
  { titulo: "Pega a visão, gen z!", cliente: "orlando", ano: 2026, platform: "instagram", id: "Ddtu2DBD5Qc", funcoes: ["direcao", "coordenacao", "producao"], formato: "vertical", thumb: `${IMG}/orlando/Ddtu2DBD5Qc.jpg` },
  { titulo: "Quantos Silva você acha que tem?", cliente: "orlando", ano: 2026, platform: "instagram", id: "DcJ5oI7jrdp", funcoes: ["direcao", "edicao", "producao"], formato: "vertical", thumb: `${IMG}/orlando/DcJ5oI7jrdp.jpg` },
  { titulo: "Quilombo nos Parlamentos — 2ª edição", cliente: "orlando", ano: 2026, platform: "instagram", id: "DbolkhagoQ7", funcoes: ["direcao", "coordenacao", "producao"], formato: "vertical", thumb: `${IMG}/orlando/DbolkhagoQ7.jpg` },
  { titulo: "Lançamento do Quilombo nos Parlamentos", cliente: "orlando", ano: 2026, platform: "instagram", id: "DbdfK_DjLd8", funcoes: ["direcao", "coordenacao", "producao"], formato: "vertical", thumb: `${IMG}/orlando/DbdfK_DjLd8.jpg` },
  { titulo: "Minha história com Orlando Silva", cliente: "orlando", ano: 2026, platform: "instagram", id: "DZczvvLDd9O", funcoes: ["direcao", "edicao", "producao", "captacao"], formato: "vertical", thumb: `${IMG}/orlando/DZczvvLDd9O.jpg` },
  { titulo: "Malcolm X", cliente: "orlando", ano: 2026, platform: "instagram", id: "DYhmZfQDSG3", funcoes: ["edicao"], formato: "vertical", thumb: `${IMG}/orlando/DYhmZfQDSG3.jpg` },
  { titulo: "13 de maio: nem mais um dia, reparação já!", cliente: "orlando", ano: 2026, platform: "instagram", id: "DYRxbvmE2Ux", funcoes: ["direcao", "edicao", "producao", "captacao"], formato: "vertical", thumb: `${IMG}/orlando/DYRxbvmE2Ux.jpg` },
  { titulo: "PEC da Reparação Histórica", cliente: "orlando", ano: 2026, platform: "instagram", id: "DXupA6EFUkB", funcoes: ["direcao", "edicao", "producao", "captacao"], formato: "vertical", thumb: `${IMG}/orlando/DXupA6EFUkB.jpg` },
  { titulo: "As laranjas de Flávio Bolsonaro", cliente: "orlando", ano: 2026, platform: "instagram", id: "DeCVTWSihDa", funcoes: ["direcao", "coordenacao", "producao"], formato: "vertical", thumb: `${IMG}/orlando/DeCVTWSihDa.jpg` },

  // Guilherme Boulos (capas dos reels em img/project-images/boulos/<id>.jpg)
  { titulo: "Casa cheia!", cliente: "boulos", ano: 2024, platform: "instagram", id: "C9vkILbOd0h", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C9vkILbOd0h.jpg` },
  { titulo: "Amor por São Paulo", cliente: "boulos", ano: 2024, platform: "instagram", id: "C9qiplCuJxD", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C9qiplCuJxD.jpg` },
  { titulo: "Mapa astral do Boulos", cliente: "boulos", ano: 2024, platform: "instagram", id: "C9Ik7hThLza", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C9Ik7hThLza.jpg` },
  { titulo: "Oportunidade para os jovens da zona leste", cliente: "boulos", ano: 2024, platform: "instagram", id: "C8__-QOJNk5", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C8__-QOJNk5.jpg` },
  { titulo: "Futebol pelas cozinhas solidárias", cliente: "boulos", ano: 2024, platform: "instagram", id: "C8AmW3ws8xZ", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C8AmW3ws8xZ.jpg` },
  { titulo: "São Paulo precisa se adaptar às crises climáticas", cliente: "boulos", ano: 2024, platform: "instagram", id: "C72Qy2lq-vw", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C72Qy2lq-vw.jpg` },
  { titulo: "Guilherme Boulos e Chico Pinheiro — entrevista completa", cliente: "boulos", ano: 2024, platform: "youtube", id: "1ejl700pdpM", funcoes: ["coordenacao"] },
  { titulo: "Perguntas do Google: nunca trabalhou?", cliente: "boulos", ano: 2024, platform: "instagram", id: "C5iqjiYM0pm", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C5iqjiYM0pm.jpg` },
  { titulo: "Os céus da Marta", cliente: "boulos", ano: 2024, platform: "instagram", id: "C5Wo9wGNKe9", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C5Wo9wGNKe9.jpg` },
  { titulo: "Pra Cuidar de São Paulo", cliente: "boulos", ano: 2024, platform: "instagram", id: "C5D_RrLswHw", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C5D_RrLswHw.jpg` },
  { titulo: "Plantando o futuro de São Paulo", cliente: "boulos", ano: 2024, platform: "instagram", id: "C3qw0LtBCLQ", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C3qw0LtBCLQ.jpg` },
  { titulo: "Boulos e MTST na luta contra a fome", cliente: "boulos", ano: 2024, platform: "youtube", id: "Wi7yPwGSyCM", funcoes: ["coordenacao"] },
  { titulo: "É folia, mas também é trabalho e renda", cliente: "boulos", ano: 2024, platform: "instagram", id: "C3gTmcAvQmu", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C3gTmcAvQmu.jpg` },
  { titulo: "Marta fechada com Boulos", cliente: "boulos", ano: 2024, platform: "instagram", id: "C3DTpLfMVMr", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C3DTpLfMVMr.jpg` },
  { titulo: "Com slogan, Boulos lança vídeo focado em problemas de São Paulo", cliente: "boulos", ano: 2024, platform: "youtube", id: "3leAyjoJNgo", funcoes: ["coordenacao"] },
  { titulo: "Ato 8 de janeiro de 2024", cliente: "boulos", ano: 2024, platform: "youtube", id: "OxLc1hj54hE", funcoes: ["coordenacao"] },
  { titulo: "Um cara de respeito", cliente: "boulos", ano: 2024, platform: "instagram", id: "C12UH1yt-XD", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C12UH1yt-XD.jpg` },
  { titulo: "O que você precisa saber sobre o MTST", cliente: "boulos", ano: 2023, platform: "instagram", id: "C0cTrS7Me6F", funcoes: ["coordenacao"], formato: "vertical", thumb: `${IMG}/boulos/C0cTrS7Me6F.jpg` },

  // Tati Bernardi
  { titulo: "Você não sabe o que eu sofri #05 — Elisama Santos", cliente: "tati", ano: 2025, platform: "youtube", id: "lAYOfMJLeSY", funcoes: ["producao"], thumb: `${IMG}/tati/project-image-2.jpg` },
  { titulo: "Desculpa o Transtorno #01 com Christian Dunker", cliente: "tati", ano: 2025, platform: "youtube", id: "f3ic3qw-96A", funcoes: ["producao"], thumb: `${IMG}/tati/project-image-1.jpg` },
  { titulo: "A gente acredita num mundo melhor — Reparação Histérica #19", cliente: "tati", ano: 2025, platform: "youtube", id: "gSP9Li8aUzw", funcoes: ["producao"] },
  { titulo: "Chama um guindaste que hoje tem festinha — Reparação Histérica #16", cliente: "tati", ano: 2025, platform: "youtube", id: "JFY82k5XAJs", funcoes: ["producao"] },
  { titulo: "Uma doença chamada “saúde a qualquer custo” — Reparação Histérica #15", cliente: "tati", ano: 2025, platform: "youtube", id: "Ye2OQBI1VpE", funcoes: ["producao"] },
  { titulo: "O direito ao luto pelo fim de uma amizade — Reparação Histérica #13", cliente: "tati", ano: 2025, platform: "youtube", id: "G6vAiV8hkBo", funcoes: ["producao"] },
  { titulo: "Tudo (ou quase) sobre nossas mães — Reparação Histérica #12", cliente: "tati", ano: 2025, platform: "youtube", id: "cUNUEJ1tgHQ", funcoes: ["producao"] },
  { titulo: "Lovebombing e o heteropessimismo — Reparação Histérica #08", cliente: "tati", ano: 2025, platform: "youtube", id: "OYxSj2217gI", funcoes: ["producao"], thumb: `${IMG}/tati/project-image-3.jpg` },
  { titulo: "A vida depois de assistir à Adolescência — Reparação Histérica #06", cliente: "tati", ano: 2025, platform: "youtube", id: "qOpr-Y7TA9w", funcoes: ["producao"] },

  // Jogou Onde? com Milly Lacombe e Alicia Klein
  { titulo: "Joanna Maranhão: Neymar acabou com a própria carreira", cliente: "jogouonde", ano: 2025, platform: "youtube", id: "dcvA8NlMHPc", funcoes: ["edicao"] },
  { titulo: "Elias Jabbour: \"Não me faça escolher entre você e o Corinthians\"", cliente: "jogouonde", ano: 2025, platform: "youtube", id: "nKeAuH6xRcU", funcoes: ["edicao"], thumb: `${IMG}/jogou-onde/project-image-2.jpg` },
  { titulo: "Entrevista com Miguel Nicolelis", cliente: "jogouonde", ano: 2025, platform: "youtube", id: "voSItZhmTl8", funcoes: ["edicao"], thumb: `${IMG}/jogou-onde/project-image-1.jpg` },
  { titulo: "Entrevista com Pastor Henrique Vieira", cliente: "jogouonde", ano: 2025, platform: "youtube", id: "9i2E9wepJbc", funcoes: ["edicao"], thumb: `${IMG}/jogou-onde/project-image-3.jpg` },

  // Baptixta
  { titulo: "Qual é o jogo com o melhor game juice?", cliente: "baptixta", ano: 2025, platform: "instagram", id: "DPFChFlD6DD", funcoes: ["direcao", "edicao", "captacao"], formato: "vertical", thumb: `${IMG}/baptixta/DPFChFlD6DD.jpg` },
  { titulo: "Jogos bons, baratos e brasileiros", cliente: "baptixta", ano: 2025, platform: "instagram", id: "DO4OyZ7D99P", funcoes: ["direcao", "edicao", "captacao"], formato: "vertical", thumb: `${IMG}/baptixta/DO4OyZ7D99P.jpg` },
  { titulo: "Você já ouviu falar em game feel?", cliente: "baptixta", ano: 2025, platform: "instagram", id: "DOb_YOpj_sV", funcoes: ["direcao", "edicao", "captacao"], formato: "vertical", thumb: `${IMG}/baptixta/DOb_YOpj_sV.jpg` },
  { titulo: "Como funciona a música do nosso jogo? — devlog #03", cliente: "baptixta", ano: 2025, platform: "youtube", id: "zAU_a0PtevM", funcoes: ["direcao", "edicao", "captacao"] },
  { titulo: "O que aprendi trabalhando 5 anos como game designer", cliente: "baptixta", ano: 2025, platform: "youtube", id: "mdE8KbYIy3s", funcoes: ["direcao", "edicao", "captacao"] },
  { titulo: "O que faz Balatro ser tão viciante?", cliente: "baptixta", ano: 2025, platform: "youtube", id: "yRo3yVZoLFo", formato: "vertical", funcoes: ["direcao", "edicao", "producao", "captacao"], thumb: `${IMG}/baptixta/project-image-3.jpg` },
  { titulo: "O que seu jogo favorito diz sobre você — parte 2", cliente: "baptixta", ano: 2025, platform: "youtube", id: "aVAAlIFOnCM", formato: "vertical", funcoes: ["direcao", "edicao", "producao", "captacao"], thumb: `${IMG}/baptixta/project-image-2.jpg` },
  { titulo: "Como eu criei um jogo em 48h — devlog #01", cliente: "baptixta", ano: 2025, platform: "youtube", id: "kDdeBVYeLOk", funcoes: ["direcao", "edicao", "producao", "captacao"], thumb: `${IMG}/baptixta/project-image-1.jpg` },
  { titulo: "Game Design Experience", cliente: "baptixta", ano: 2024, platform: "youtube", id: "sFBDXtinomg", funcoes: ["direcao", "edicao", "producao", "captacao"] },

  // Christian Dunker
  { titulo: "Dias Perfeitos — Desejo em Cena", cliente: "christian", ano: 2025, platform: "youtube", id: "7FF54tbsXLQ", funcoes: ["producao"] },
  { titulo: "A Substância — Desejo em Cena", cliente: "christian", ano: 2024, platform: "youtube", id: "yL0TuT8dlHU", funcoes: ["producao", "edicao"], thumb: `${IMG}/christian/project-3.png` },
  { titulo: "Pobres Criaturas — Desejo em Cena", cliente: "christian", ano: 2024, platform: "youtube", id: "oIFzi6Do9zs", funcoes: ["producao", "edicao"], thumb: `${IMG}/christian/project-2.png` },
  { titulo: "Psicanálise e Marxismo Queer com Rita von Hunty — Falando nIsso", cliente: "christian", ano: 2024, platform: "youtube", id: "YbVhtjLVX4M", funcoes: ["edicao"], thumb: `${IMG}/christian/project-7.png` },
  { titulo: "O que é neuropsicanálise? com Emanuel Aragão — Falando nIsso", cliente: "christian", ano: 2024, platform: "youtube", id: "OOGePSfEmeo", funcoes: ["producao"] },
  { titulo: "Barbie — Desejo em Cena", cliente: "christian", ano: 2023, platform: "youtube", id: "Ggkxiv2mn8c", funcoes: ["producao", "edicao"], thumb: `${IMG}/christian/project-6.png` },
  { titulo: "Ruptura — Desejo em Cena", cliente: "christian", ano: 2023, platform: "youtube", id: "8cCU_rLhNFM", funcoes: ["producao", "edicao"], thumb: `${IMG}/christian/project-4.png` },
  { titulo: "Como encarar sua família no Natal (sem enlouquecer) — Falando nIsso", cliente: "christian", ano: 2023, platform: "youtube", id: "ZFBwPnfc-YA", funcoes: ["producao"] },
  { titulo: "Mães e pais narcisistas — Falando nIsso", cliente: "christian", ano: 2023, platform: "youtube", id: "QTvLAjsqW3w", funcoes: ["producao"] },
  { titulo: "É possível manipular os outros com psicologia? — Falando nIsso", cliente: "christian", ano: 2023, platform: "youtube", id: "ElnaVePTNcg", funcoes: ["producao"] },
  { titulo: "Burnout — Falando nIsso 344", cliente: "christian", ano: 2022, platform: "youtube", id: "5PNmhEpJfx0", funcoes: ["edicao"], thumb: `${IMG}/christian/main-thumb.png` },
  { titulo: "Matrix — Desejo em Cena", cliente: "christian", ano: 2021, platform: "youtube", id: "h9dz8sxCv3Y", funcoes: ["producao", "edicao"], thumb: `${IMG}/christian/project-5.png` },
  { titulo: "Marighella — Desejo em Cena", cliente: "christian", ano: 2021, platform: "youtube", id: "LCF2lmF29Xs", funcoes: ["producao", "edicao"] },
  { titulo: "O Seminário 26 — Lacan entre Capas", cliente: "christian", ano: 2021, platform: "youtube", id: "c5hFYuA9WPs", funcoes: ["producao", "edicao"] },
  { titulo: "Música e psicanálise — Falando nIsso 318", cliente: "christian", ano: 2021, platform: "youtube", id: "HBETCYNKlZ0", funcoes: ["producao", "edicao"] },

  // Genial Care
  { titulo: "Como é ser Genial com Bruno Moreira", cliente: "genialcare", ano: 2023, platform: "youtube", id: "xLSDpmnGc2E", funcoes: ["coordenacao"] },
  { titulo: "Autismo não vocal", cliente: "genialcare", ano: 2023, platform: "youtube", id: "QNxztQSMgQw", funcoes: ["coordenacao"], thumb: `${IMG}/genial-care/project-image-1.jpg` },
  { titulo: "Teaser Genial Care — geral", cliente: "genialcare", ano: 2023, platform: "vimeo", id: "873175177", funcoes: ["coordenacao"], thumb: "https://i.vimeocdn.com/video/2210118205-6e24c300ca4963e8d5750f3cf42f6c740750c58d9d58330c29dc40255fd866cf-d_640x360" },
  { titulo: "Teaser Genial Care 2022", cliente: "genialcare", ano: 2021, platform: "vimeo", id: "540185378", funcoes: ["coordenacao"], thumb: "https://i.vimeocdn.com/video/2210122716-43544894ec96cb0f1a1402a811eec7bc9aca6cf078979f5a6f8935b154555773-d_640x360" },

  // TV Cultura
  { titulo: "Último Pouso — A História Vista de Cima", cliente: "tvcultura", ano: 2023, platform: "youtube", id: "MfXayeKNOvE", funcoes: ["producao"], thumb: `${IMG}/tvcultura/project-image-3.png` },
  { titulo: "Exponencial — Cidades Inteligentes", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "pqiPYKiV0N0", funcoes: ["producao"], thumb: `${IMG}/tvcultura/project-image-2.png` },
  { titulo: "Metrópolis — 50 Anos, com Júlia Lemmertz e Vladimir Brichta", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "SWt7l4SvR98", funcoes: ["producao"] },
  { titulo: "Metrópolis — 200 Anos, com Lilia Schwarcz", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "2OE0IudvdH8", funcoes: ["producao"] },
  { titulo: "Metrópolis — Ondas Latinas", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "TdFiVFfqa9E", funcoes: ["producao"] },
  { titulo: "Metrópolis — Brega Brasil, com Caio Blat", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "HpkTtBBFg7k", funcoes: ["producao"] },
  { titulo: "Metrópolis — Cinema Nacional", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "kDT5h_DMf2I", funcoes: ["producao"] },
  { titulo: "Metrópolis — Afrogames, com Guilherme Wisnik", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "CR6h2Quiog4", funcoes: ["producao"] },
  { titulo: "Metrópolis — Olhares de Edite, com Tom Zé", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "A1BLAYEFN7k", funcoes: ["producao"] },
  { titulo: "Metrópolis — Legado Futuro", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "QkvRtDaxCK8", funcoes: ["producao"] },
  { titulo: "Metrópolis — De Bar em Bar", cliente: "tvcultura", ano: 2022, platform: "youtube", id: "GbRNEAd6-RM", funcoes: ["producao"] },
  { titulo: "Documentário Ismael Vivo", cliente: "tvcultura", ano: 2021, platform: "youtube", id: "ou9Hlk4oJMM", funcoes: ["producao"] },

  // Instituto C&A
  { titulo: "Atuação do Instituto C&A durante a pandemia", cliente: "cea", ano: 2021, platform: "youtube", id: "z_c7dAlQ70Q", funcoes: ["coordenacao"], thumb: `${IMG}/instituto-cea/project-image-2.png` },
  { titulo: "#MuitoMaisJuntos há 30 anos", cliente: "cea", ano: 2021, platform: "youtube", id: "WDG7P69kcp4", funcoes: ["coordenacao"], thumb: `${IMG}/instituto-cea/project-image-1.png` },
  { titulo: "Instituto C&A — Filme Institucional", cliente: "cea", ano: 2021, platform: "vimeo", id: "522525010", funcoes: ["coordenacao"], thumb: `${IMG}/instituto-cea/project-image-3.png` },

  // Instituto Alana
  { titulo: "Desafio 2020: uma jornada criativa — Criativos da Escola", cliente: "alana", ano: 2020, platform: "youtube", id: "GhC38lf0qcg", funcoes: ["coordenacao"], thumb: `${IMG}/instituto-alana/project-image-2.png` },

  // Contemporary Education
  { titulo: "An Introduction to Contemporary Education", cliente: "contemporary", ano: 2020, platform: "youtube", id: "h-cGk6YX5PM", funcoes: ["edicao"], thumb: `${IMG}/contemporary-education/project-image-3.jpg` },
  { titulo: "The Contemporary Education Framework", cliente: "contemporary", ano: 2020, platform: "youtube", id: "THU3_j2TAdM", funcoes: ["edicao"], thumb: `${IMG}/contemporary-education/project-image-1.jpg` },
  { titulo: "Pedagogic Play", cliente: "contemporary", ano: 2020, platform: "youtube", id: "1Ep8KpY1mrU", funcoes: ["edicao"], thumb: `${IMG}/contemporary-education/project-image-2.jpg` },

  // Palafita Filmes
  { titulo: "Pizzaria Bráz — Stella Artois — Teaser", cliente: "palafita", ano: 2019, platform: "vimeo", id: "367901136", funcoes: ["edicao"], thumb: "https://i.vimeocdn.com/video/1043896209-417f10c9b00c9ecc453a8bc6c79da4a18deb851ecd7f3e126228c5494e7b0dc2-d_640x360" },
];
