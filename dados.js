const WORLD_DATA = {
  // Dimensões da sua imagem mapa.png (ajuste se mudar a resolução)
  mapConfig: {
    imageUrl: "mapa.png",
    width: 1408,
    height: 768
  },

  // Regiões clicáveis (polígonos no mapa)
  regioes: [
    {
      id: "frondavallis",
      nome: "Vale de Frondavallis",
      casaDominante: "Casa Vingnum",
      cor: "#4caf50",
      // Lista de pontos [Y, X] formando o contorno da região
      poligono: [, [310, 880], [210, 960], [150, 910], [180, 820]
      ],
      descricao: "Uma península fértil protegida por braços de água e florestas densas ao sul do continente."
    }
  ],

  // Pontos no mapa: 'cidade', 'vila', 'castelo', 'fortaleza', 'mar'
  locais: [
    {
      id: "arx-vingnum",
      nome: "Arx Vingnum",
      tipo: "Fortaleza",
      icone: "🏰",
      coords:,
      zoomMinimo: 0, // 0 = aparece sempre | 1 ou 2 = só aparece ao dar zoom
      regiao: "Frondavallis",
      governante: "Casa Vingnum",
      descricao: "A grande fortaleza que guarda o coração de Frondavallis e controla o acesso ao estreito sul."
    },
    {
      id: "farathien",
      nome: "Vila de Farathien",
      tipo: "Vilarejo",
      icone: "🏘️",
      coords:,
      zoomMinimo: 1, // Só aparece quando aproximar o mapa
      regiao: "Costa de Frondavallis",
      governante: "Conselho Local",
      descricao: "Vilarejo costeiro na fronteira oeste, ponto de partida de viajantes e pescadores."
    },
    {
      id: "aguas-traicoeiras",
      nome: "Águas Traiçoeiras",
      tipo: "Região Marítima",
      icone: "🌊",
      coords:,
      zoomMinimo: 0,
      regiao: "Mar Noroeste",
      governante: "Sem lei",
      descricao: "Arquipélago cercado por recifes ocultos, correntes violentas e nevoeiros constantes."
    }
  ],

  // Wiki: Casas Nobres
  casas: [
    {
      nome: "Casa Vingnum",
      lema: "Raízes Profundas, Muros Eternos",
      sede: "Arx Vingnum",
      localId: "arx-vingnum", // Link direto para pular para o mapa!
      descricao: "Antiga linhagem guardiã das terras verdes de Frondavallis."
    }
  ],

  // Wiki: Armas Lendárias e Relíquias
  armas: [
    {
      nome: "Lâmina das Marés",
      categoria: "Arma Lendária",
      portador: "Desconhecido (perdida nas Águas Traiçoeiras)",
      localId: "aguas-traicoeiras",
      descricao: "Espada forjada em metal meteórico capaz de cortar correntes marítimas e tempestades."
    }
  ],

  // Wiki: Sistema de Magia
  magias: [
    {
      nome: "Tecelagem de Seiva",
      categoria: "Magia Natural",
      origem: "Frondavallis",
      localId: "frondavallis",
      descricao: "Arte antiga que permite acelerar o crescimento de raízes e sentir vibrações através da terra."
    }
  ]
};
