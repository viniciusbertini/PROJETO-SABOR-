const SABORE = window.SABORE ||= {};

window.SABORE = window.SABORE || {};

SABORE.CULINARIAS = [
  { chave: "japonesa",   nome: "Japonesa",   icone: "peixe" },
  { chave: "italiana",   nome: "Italiana",   icone: "pizza" },
  { chave: "brasileira", nome: "Brasileira", icone: "panela" },
  { chave: "hamburguer", nome: "Hambúrguer", icone: "burger" },
  { chave: "mexicana",   nome: "Mexicana",   icone: "pimenta" },
  { chave: "chinesa",    nome: "Chinesa",    icone: "tigela" },
  { chave: "saudavel",   nome: "Saudável",   icone: "folha" },
  { chave: "cafes",      nome: "Cafés e doces", icone: "cafe" }
];

SABORE.FAIXAS_PRECO = [
  { valor: 1, rotulo: "$",    descricao: "até R$ 50 por pessoa" },
  { valor: 2, rotulo: "$$",   descricao: "R$ 50 a 100" },
  { valor: 3, rotulo: "$$$",  descricao: "R$ 100 a 200" },
  { valor: 4, rotulo: "$$$$", descricao: "acima de R$ 200" }
];

SABORE.restaurantes = [
  {
    id: 1, nome: "Sushi House", culinaria: "japonesa", preco: 2,
    nota: 4.7, numAvaliacoes: 1200, distanciaKm: 0.8, tempoAPeMin: 10,
    endereco: "Rua das Flores, 123 — Centro", abre: "11:30", fecha: "23:00",
    telefone: "(11) 4000-0001", pagamentos: ["Pix", "Crédito", "Débito", "Vale-refeição"],
    comodidades: ["Wi-Fi", "Ar-condicionado", "Delivery"],
    acessibilidade: { entrada: true, banheiro: true, cardapio: true, vaga: false,
      observacao: "Entrada sem degraus; cardápio com QR code compatível com leitor de tela." },
    descricao: "O melhor da culinária japonesa com ingredientes frescos e um ambiente aconchegante.",
    foto: null,
    cardapio: [
      { secao: "Entradas", itens: [
        { nome: "Shimeji", descricao: "Cogumelos refogados com molho especial", preco: 28 },
        { nome: "Sunomono", descricao: "Salada de pepino agridoce", preco: 18 } ] },
      { secao: "Pratos principais", itens: [
        { nome: "Combinado 20 peças", descricao: "Sashimis, niguiris e uramakis", preco: 79 },
        { nome: "Hot roll", descricao: "Salmão, cream cheese e cebolinha (8 un.)", preco: 33 } ] },
      { secao: "Bebidas", itens: [
        { nome: "Chá verde gelado", descricao: "500 ml", preco: 12 } ] },
      { secao: "Sobremesas", itens: [
        { nome: "Harumaki de banana", descricao: "Com sorvete de creme", preco: 22 } ] }
    ],
    avaliacoes: [
      { autor: "Mariana", nota: 5, texto: "Peixe fresquinho e atendimento rápido.", data: "2026-10-20" },
      { autor: "Paulo", nota: 4, texto: "Muito bom, mas fica cheio no fim de semana.", data: "2026-10-12" }
    ]
  },
  {
    id: 2, nome: "Temaki Express", culinaria: "japonesa", preco: 1,
    nota: 4.5, numAvaliacoes: 856, distanciaKm: 1.2, tempoAPeMin: 15,
    endereco: "Av. Central, 450 — Centro", abre: "11:00", fecha: "22:00",
    telefone: "(11) 4000-0002", pagamentos: ["Pix", "Crédito", "Débito"],
    comodidades: ["Delivery", "Para levar"],
    acessibilidade: { entrada: true, banheiro: false, cardapio: false, vaga: false,
      observacao: "Entrada sem degraus; banheiro no andar de cima." },
    descricao: "Temakis feitos na hora, rápidos e com preço justo.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 3, nome: "Yume Sushi", culinaria: "japonesa", preco: 3,
    nota: 4.3, numAvaliacoes: 642, distanciaKm: 2.1, tempoAPeMin: 26,
    endereco: "Rua do Sol, 89 — Jardim", abre: "18:00", fecha: "23:30",
    telefone: "(11) 4000-0003", pagamentos: ["Crédito", "Débito"],
    comodidades: ["Reserva", "Estacionamento"],
    acessibilidade: { entrada: false, banheiro: false, cardapio: false, vaga: true,
      observacao: "Dois degraus na entrada; vaga reservada no estacionamento." },
    descricao: "Rodízio japonês com ambiente tradicional.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 4, nome: "Sakura Garden", culinaria: "japonesa", preco: 4,
    nota: 4.8, numAvaliacoes: 1100, distanciaKm: 2.8, tempoAPeMin: 35,
    endereco: "Alameda das Cerejeiras, 12 — Vila Nova", abre: "19:00", fecha: "00:00",
    telefone: "(11) 4000-0004", pagamentos: ["Crédito", "Débito", "Pix"],
    comodidades: ["Reserva", "Manobrista", "Ar-condicionado"],
    acessibilidade: { entrada: true, banheiro: true, cardapio: true, vaga: true,
      observacao: "Totalmente acessível; equipe treinada em Libras básica." },
    descricao: "Alta gastronomia japonesa com menu degustação.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 5, nome: "La Bella Vita", culinaria: "italiana", preco: 2,
    nota: 4.6, numAvaliacoes: 1200, distanciaKm: 1.0, tempoAPeMin: 12,
    endereco: "Rua Itália, 300 — Centro", abre: "11:30", fecha: "23:00",
    telefone: "(11) 4000-0005", pagamentos: ["Pix", "Crédito", "Débito", "Vale-refeição"],
    comodidades: ["Wi-Fi", "Área kids"],
    acessibilidade: { entrada: true, banheiro: true, cardapio: false, vaga: false, observacao: "" },
    descricao: "Massas artesanais e pizzas de forno a lenha.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 6, nome: "Nonna Maria", culinaria: "italiana", preco: 3,
    nota: 4.4, numAvaliacoes: 732, distanciaKm: 1.5, tempoAPeMin: 19,
    endereco: "Rua Toscana, 77 — Bela Vista", abre: "12:00", fecha: "22:30",
    telefone: "(11) 4000-0006", pagamentos: ["Crédito", "Débito"],
    comodidades: ["Reserva"],
    acessibilidade: { entrada: false, banheiro: false, cardapio: false, vaga: false,
      observacao: "Casa antiga com escada na entrada." },
    descricao: "Receitas de família em ambiente acolhedor.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 7, nome: "Tia Nega", culinaria: "brasileira", preco: 1,
    nota: 4.7, numAvaliacoes: 1300, distanciaKm: 0.9, tempoAPeMin: 11,
    endereco: "Rua da Feira, 15 — Centro", abre: "11:00", fecha: "16:00",
    telefone: "(11) 4000-0007", pagamentos: ["Pix", "Dinheiro", "Débito", "Vale-refeição"],
    comodidades: ["Para levar"],
    acessibilidade: { entrada: true, banheiro: false, cardapio: false, vaga: false, observacao: "" },
    descricao: "Comida caseira, prato feito e feijoada às quartas e sábados.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 8, nome: "Casa Mineira", culinaria: "brasileira", preco: 2,
    nota: 4.3, numAvaliacoes: 642, distanciaKm: 2.2, tempoAPeMin: 27,
    endereco: "Rua Minas Gerais, 400 — Jardim", abre: "11:00", fecha: "22:00",
    telefone: "(11) 4000-0008", pagamentos: ["Pix", "Crédito", "Débito"],
    comodidades: ["Estacionamento", "Área kids"],
    acessibilidade: { entrada: true, banheiro: true, cardapio: false, vaga: true, observacao: "" },
    descricao: "Fogão a lenha, tutu, torresmo e doce de leite.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 9, nome: "El Patrón", culinaria: "mexicana", preco: 2,
    nota: 4.6, numAvaliacoes: 982, distanciaKm: 1.2, tempoAPeMin: 15,
    endereco: "Rua Jalisco, 50 — Centro", abre: "17:00", fecha: "00:00",
    telefone: "(11) 4000-0009", pagamentos: ["Pix", "Crédito", "Débito"],
    comodidades: ["Música ao vivo", "Bar"],
    acessibilidade: { entrada: true, banheiro: false, cardapio: false, vaga: false, observacao: "" },
    descricao: "Tacos, burritos e drinks mexicanos.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 10, nome: "Dragão Chinês", culinaria: "chinesa", preco: 2,
    nota: 4.5, numAvaliacoes: 821, distanciaKm: 1.0, tempoAPeMin: 12,
    endereco: "Rua Oriente, 210 — Liberdade", abre: "11:30", fecha: "22:30",
    telefone: "(11) 4000-0010", pagamentos: ["Pix", "Crédito", "Débito"],
    comodidades: ["Delivery"],
    acessibilidade: { entrada: true, banheiro: true, cardapio: false, vaga: false, observacao: "" },
    descricao: "Yakisoba, frango xadrez e rolinhos primavera.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 11, nome: "Verde Vida", culinaria: "saudavel", preco: 2,
    nota: 4.4, numAvaliacoes: 410, distanciaKm: 0.6, tempoAPeMin: 8,
    endereco: "Rua das Palmeiras, 33 — Centro", abre: "08:00", fecha: "20:00",
    telefone: "(11) 4000-0011", pagamentos: ["Pix", "Crédito", "Débito", "Vale-refeição"],
    comodidades: ["Opções veganas", "Sem glúten"],
    acessibilidade: { entrada: true, banheiro: true, cardapio: true, vaga: false, observacao: "" },
    descricao: "Bowls, saladas e sucos naturais.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 13, nome: "Brasa Burger", culinaria: "hamburguer", preco: 2,
    nota: 4.5, numAvaliacoes: 890, distanciaKm: 1.4, tempoAPeMin: 18,
    endereco: "Rua Augusta Nova, 210 — Bela Vista", abre: "18:00", fecha: "00:00",
    telefone: "(11) 4000-0013", pagamentos: ["Pix", "Crédito", "Débito"],
    comodidades: ["Delivery", "Opções veganas"],
    acessibilidade: { entrada: true, banheiro: true, cardapio: false, vaga: false, observacao: "" },
    descricao: "Hambúrgueres artesanais na brasa com pão de fermentação natural.",
    foto: null, cardapio: [], avaliacoes: []
  },
  {
    id: 12, nome: "Café Aroma", culinaria: "cafes", preco: 1,
    nota: 4.6, numAvaliacoes: 530, distanciaKm: 0.4, tempoAPeMin: 5,
    endereco: "Praça da Matriz, 5 — Centro", abre: "07:00", fecha: "19:00",
    telefone: "(11) 4000-0012", pagamentos: ["Pix", "Crédito", "Débito"],
    comodidades: ["Wi-Fi", "Tomadas"],
    acessibilidade: { entrada: true, banheiro: false, cardapio: false, vaga: false, observacao: "" },
    descricao: "Cafés especiais, bolos e pão de queijo.",
    foto: null, cardapio: [], avaliacoes: []
  }
];

SABORE.dados = {
  todos() { return SABORE.restaurantes.slice(); },

  porId(id) { return SABORE.restaurantes.find(r => r.id === Number(id)) || null; },

  culinaria(chave) { return SABORE.CULINARIAS.find(c => c.chave === chave) || { chave, nome: chave }; },

  estaAberto(r, agora = new Date()) {
    const min = h => { const [hh, mm] = h.split(":").map(Number); return hh * 60 + mm; };
    const atual = agora.getHours() * 60 + agora.getMinutes();
    const abre = min(r.abre), fecha = min(r.fecha);
    return fecha > abre ? atual >= abre && atual < fecha : atual >= abre || atual < fecha;
  },

  buscar(filtros = {}, ordem = "relevancia") {
    const txt = (filtros.texto || "").trim().toLowerCase();
    let lista = SABORE.restaurantes.filter(r => {
      if (txt) {
        const alvo = (r.nome + " " + SABORE.dados.culinaria(r.culinaria).nome).toLowerCase();
        if (!alvo.includes(txt)) return false;
      }
      if (filtros.culinarias && filtros.culinarias.length && !filtros.culinarias.includes(r.culinaria)) return false;
      if (filtros.precoMax && r.preco > filtros.precoMax) return false;
      if (filtros.distanciaMax && r.distanciaKm > filtros.distanciaMax) return false;
      if (filtros.notaMin && r.nota < filtros.notaMin) return false;
      if (filtros.abertoAgora && !SABORE.dados.estaAberto(r)) return false;
      if (filtros.acessivel && !(r.acessibilidade.entrada && r.acessibilidade.banheiro)) return false;
      return true;
    });
    const ordens = {
      relevancia: (a, b) => (b.nota * 2 - b.distanciaKm) - (a.nota * 2 - a.distanciaKm),
      nota: (a, b) => b.nota - a.nota,
      distancia: (a, b) => a.distanciaKm - b.distanciaKm,
      preco: (a, b) => a.preco - b.preco,
      populares: (a, b) => b.numAvaliacoes - a.numAvaliacoes
    };
    return lista.sort(ordens[ordem] || ordens.relevancia);
  }
};

SABORE.CARDAPIO_PADRAO = {
  japonesa:   [["Entradas", [["Guioza", "Pastel japonês grelhado (6 un.)", 26], ["Sunomono", "Salada de pepino agridoce", 18]]],
               ["Pratos principais", [["Combinado 16 peças", "Sashimis, niguiris e uramakis", 69], ["Temaki salmão", "Salmão, arroz e cebolinha", 29]]],
               ["Bebidas", [["Chá verde", "Quente ou gelado", 10]]],
               ["Sobremesas", [["Mochi", "Doce de arroz com recheio de feijão doce", 16]]]],
  italiana:   [["Entradas", [["Bruschetta", "Tomate, manjericão e azeite (4 un.)", 28]]],
               ["Pratos principais", [["Spaghetti à bolonhesa", "Molho de carne cozido por 6 horas", 54], ["Pizza margherita", "Mussarela, tomate e manjericão", 62]]],
               ["Bebidas", [["Suco de uva", "Integral, 300 ml", 12]]],
               ["Sobremesas", [["Tiramisù", "Receita tradicional", 24]]]],
  brasileira: [["Entradas", [["Pastel de feira", "Carne ou queijo (2 un.)", 16]]],
               ["Pratos principais", [["Prato feito", "Arroz, feijão, bife, salada e batata", 32], ["Feijoada", "Acompanha couve, farofa e laranja", 49]]],
               ["Bebidas", [["Suco natural", "Laranja, limão ou maracujá", 9]]],
               ["Sobremesas", [["Pudim de leite", "Fatia", 12]]]],
  mexicana:   [["Entradas", [["Nachos", "Com guacamole e queijo", 32]]],
               ["Pratos principais", [["Tacos de carne (3 un.)", "Tortilha de milho, carne e pico de gallo", 42], ["Burrito de frango", "Arroz, feijão, frango e queijo", 39]]],
               ["Bebidas", [["Agua de jamaica", "Chá gelado de hibisco", 11]]],
               ["Sobremesas", [["Churros", "Com doce de leite", 18]]]],
  chinesa:    [["Entradas", [["Rolinho primavera", "Legumes (4 un.)", 19]]],
               ["Pratos principais", [["Yakisoba", "Macarrão, legumes e carne", 45], ["Frango xadrez", "Com arroz branco", 42]]],
               ["Bebidas", [["Chá de jasmim", "Bule", 12]]],
               ["Sobremesas", [["Banana caramelada", "Com gergelim", 16]]]],
  saudavel:   [["Pratos principais", [["Bowl de quinoa", "Quinoa, grão-de-bico, legumes e tahine", 38], ["Salada completa", "Folhas, frango grelhado e castanhas", 35]]],
               ["Bebidas", [["Suco verde", "Couve, limão e gengibre", 14]]],
               ["Sobremesas", [["Mousse de cacau", "Vegano, sem açúcar", 15]]]],
  hamburguer: [["Entradas", [["Batata rústica", "Com maionese da casa", 22]]],
               ["Pratos principais", [["Burger clássico", "180 g, queijo, alface e tomate", 36], ["Burger vegano", "Grão-de-bico e cogumelos", 34]]],
               ["Bebidas", [["Milkshake", "Chocolate ou morango", 19]]],
               ["Sobremesas", [["Brownie", "Com calda quente", 17]]]],
  cafes:      [["Salgados", [["Pão de queijo", "Porção com 6", 14], ["Misto quente", "Pão de forma, presunto e queijo", 16]]],
               ["Bebidas", [["Espresso", "Grãos especiais", 7], ["Cappuccino", "Com canela", 12]]],
               ["Sobremesas", [["Bolo do dia", "Fatia", 11]]]]
};

SABORE.AVALIACOES_PADRAO = [
  { autor: "Carla", nota: 5, texto: "Comida boa e atendimento atencioso.", data: "2026-10-28" },
  { autor: "João", nota: 4, texto: "Gostei bastante, só demorou um pouco para servir.", data: "2026-10-19" },
  { autor: "Bianca", nota: 4, texto: "Preço justo pelo que oferece.", data: "2026-10-05" }
];

Object.assign(SABORE.dados, {
  cardapioDe(r) {
    if (r.cardapio && r.cardapio.length) return r.cardapio;
    return (SABORE.CARDAPIO_PADRAO[r.culinaria] || []).map(([secao, itens]) => ({
      secao, itens: itens.map(([nome, descricao, preco]) => ({ nome, descricao, preco }))
    }));
  },
  avaliacoesDe(r) { return r.avaliacoes && r.avaliacoes.length ? r.avaliacoes : SABORE.AVALIACOES_PADRAO; },
  contarFiltros(f = {}) {
    return (f.culinarias ? f.culinarias.length : 0) + (f.precoMax ? 1 : 0) + (f.distanciaMax ? 1 : 0)
      + (f.notaMin ? 1 : 0) + (f.abertoAgora ? 1 : 0) + (f.acessivel ? 1 : 0);
  }
});

SABORE.ORDENS = [
  { valor: "relevancia", rotulo: "Mais relevantes", descricao: "Equilíbrio entre nota e distância" },
  { valor: "nota",       rotulo: "Melhor avaliação", descricao: "Notas mais altas primeiro" },
  { valor: "distancia",  rotulo: "Mais próximos", descricao: "Menor distância primeiro" },
  { valor: "preco",      rotulo: "Menor preço", descricao: "Mais baratos primeiro" },
  { valor: "populares",  rotulo: "Mais populares", descricao: "Mais avaliações primeiro" }
];

SABORE.REGIOES = ["Centro", "Jardim", "Liberdade", "Vila Nova", "Bela Vista"];
