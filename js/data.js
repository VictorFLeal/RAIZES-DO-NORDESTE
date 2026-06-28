/* ===================================
   data.js
=================================== */

const produtos = [
  /* PRATOS */

  {
    id: 1,
    categoria: "Pratos",
    nome: "Cuscuz Nordestino Completo",
    descricao: "Cuscuz com carne de sol, queijo coalho e manteiga da terra.",
    preco: 29.9,
    imagem: "./assets/img/Produto_Cuscuz_Nordestino_Completo.png",
    destaque: true,
  },

  {
    id: 2,
    categoria: "Pratos",
    nome: "Baião de Dois",
    descricao: "Arroz, feijão verde, queijo coalho e carne seca.",
    preco: 34.9,
    imagem: "./assets/img/Produto_Baiao_de_Dois.png",
    destaque: true,
  },

  {
    id: 3,
    categoria: "Pratos",
    nome: "Carne de Sol com Macaxeira",
    descricao: "Carne de sol acebolada com macaxeira frita.",
    preco: 39.9,
    imagem: "./assets/img/Produto_Carne_de_Sol_com_Macaxeira.png",
    destaque: true,
  },

  {
    id: 4,
    categoria: "Pratos",
    nome: "Escondidinho",
    descricao: "Purê de macaxeira recheado com carne seca.",
    preco: 27.9,
    imagem: "./assets/img/Produto_Escondidinho.png",
  },

  {
    id: 5,
    categoria: "Pratos",
    nome: "Galinhada Nordestina",
    descricao: "Galinha caipira com arroz temperado.",
    preco: 31.9,
    imagem: "./assets/img/Produto_Galinhada_Nordestina.png",
  },

  {
    id: 6,
    categoria: "Pratos",
    nome: "Prato Regional",
    descricao: "Mix de sabores típicos do Nordeste.",
    preco: 42.9,
    imagem: "./assets/img/Produto_Prato_Regional.png",
  },

  /* SALGADOS */

  {
    id: 7,
    categoria: "Salgados",
    nome: "Tapioca de Carne Seca",
    descricao: "Tapioca recheada com carne seca.",
    preco: 15.9,
    imagem: "./assets/img/Produto_Tapioca_de_Carne_Seca.png",
    destaque: true,
  },

  {
    id: 8,
    categoria: "Salgados",
    nome: "Tapioca de Frango",
    descricao: "Frango cremoso e queijo.",
    preco: 14.9,
    imagem: "./assets/img/Produto_Tapioca_de_Frango.png",
  },

  {
    id: 9,
    categoria: "Salgados",
    nome: "Pastel Nordestino",
    descricao: "Pastel artesanal regional.",
    preco: 12.9,
    imagem: "./assets/img/Produto_Pastel_Nordestino.png",
  },

  {
    id: 10,
    categoria: "Salgados",
    nome: "Empada de Carne de Sol",
    descricao: "Empada regional especial.",
    preco: 10.9,
    imagem: "./assets/img/Produto_Empada_de_Carne_de_Sol.png",
  },

  {
    id: 11,
    categoria: "Salgados",
    nome: "Coxinha Sertaneja",
    descricao: "Frango e requeijão.",
    preco: 9.9,
    imagem: "./assets/img/Produto_Coxinha_Sertaneja.png",
  },

  {
    id: 12,
    categoria: "Salgados",
    nome: "Bolinho de Macaxeira",
    descricao: "Porção artesanal.",
    preco: 13.9,
    imagem: "./assets/img/Produto_Bolinho_de_Macaxeira.png",
  },

  /* SOBREMESAS */

  {
    id: 13,
    categoria: "Sobremesas",
    nome: "Bolo de Macaxeira",
    descricao: "Receita tradicional nordestina.",
    preco: 11.9,
    imagem: "./assets/img/Produto_Bolo_de_Macaxeira.png",
    destaque: true,
  },

  {
    id: 14,
    categoria: "Sobremesas",
    nome: "Pudim Caseiro",
    descricao: "Pudim artesanal.",
    preco: 9.9,
    imagem: "./assets/img/Produto_Pudim_Caseiro.png",
  },

  {
    id: 15,
    categoria: "Sobremesas",
    nome: "Cartola",
    descricao: "Banana frita com queijo e canela.",
    preco: 14.9,
    imagem: "./assets/img/Produto_Cartola.png",
  },

  {
    id: 16,
    categoria: "Sobremesas",
    nome: "Cocada Cremosa",
    descricao: "Sobremesa típica.",
    preco: 8.9,
    imagem: "./assets/img/Produto_Cocada_Cremosa.png",
  },

  {
    id: 17,
    categoria: "Sobremesas",
    nome: "Canjica",
    descricao: "Canjica nordestina.",
    preco: 10.9,
    imagem: "./assets/img/Produto_Canjica.png",
  },

  {
    id: 18,
    categoria: "Sobremesas",
    nome: "Bolo de Milho",
    descricao: "Bolo artesanal.",
    preco: 12.9,
    imagem: "./assets/img/Produto_Bolo_de_Milho.png",
  },

  /* BEBIDAS */

  {
    id: 19,
    categoria: "Bebidas",
    nome: "Café Regional",
    descricao: "Café especial.",
    preco: 5.9,
    imagem: "./assets/img/Produto_Cafe_Regional.png",
    destaque: true,
  },

  {
    id: 20,
    categoria: "Bebidas",
    nome: "Suco de Caju",
    descricao: "Natural e gelado.",
    preco: 8.9,
    imagem: "./assets/img/Produto_Suco_de_Caju.png",
  },

  {
    id: 21,
    categoria: "Bebidas",
    nome: "Suco de Umbu",
    descricao: "Refrescante.",
    preco: 8.9,
    imagem: "./assets/img/Produto_Suco_de_Umbu.png",
  },

  {
    id: 22,
    categoria: "Bebidas",
    nome: "Suco de Acerola",
    descricao: "Natural.",
    preco: 8.9,
    imagem: "./assets/img/Produto_Suco_de_Acerola.png",
  },

  {
    id: 23,
    categoria: "Bebidas",
    nome: "Água Mineral",
    descricao: "500ml.",
    preco: 4.9,
    imagem: "./assets/img/Produto_Agua_Mineral.png",
  },

  {
    id: 24,
    categoria: "Bebidas",
    nome: "Refrigerante",
    descricao: "Lata 350ml.",
    preco: 7.9,
    imagem: "./assets/img/Produto_Refrigerante.png",
  },
];

/* ===================================
   PROGRAMA DE FIDELIDADE
=================================== */

const fidelidade = {
  pontos: 450,

  recompensas: [
    {
      id: 1,
      nome: "Café Grátis",
      pontos: 100,
    },

    {
      id: 2,
      nome: "Suco Regional",
      pontos: 150,
    },

    {
      id: 3,
      nome: "Tapioca Especial",
      pontos: 300,
    },

    {
      id: 4,
      nome: "Combo Nordeste",
      pontos: 500,
    },
  ],
};

/* ===================================
   CONFIGURAÇÕES MOCK
=================================== */

const configuracoes = {
  notificacoes: true,

  fidelidade: true,

  lgpd: true,
};

/* ===================================
   PEDIDOS MOCK
=================================== */

const statusPedido = [
  "Recebido",

  "Pagamento Confirmado",

  "Em Preparo",

  "Pronto para Retirada",
];

/* ===================================
   USUÁRIO
=================================== */

let usuario = {
  nome: "João",

  email: "joao@email.com",

  telefone: "(81) 99999-9999",
};
