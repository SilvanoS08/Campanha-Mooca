export const INTEREST_FORM_URL = 'https://forms.gle/5dxCXirGoMd92B8v6';

export interface UnitTypology {
  id: '2-suites' | '3-suites' | 'duplex';
  tabLabel: string;
  title: string;
  area: string;
  suites: string;
  parking: string;
  orientation: string;
  priceFrom: string;
  summary: string;
  environments: string[];
}

export const UNIT_TYPOLOGIES: UnitTypology[] = [
  {
    id: '2-suites',
    tabLabel: '2 Suítes · 84 m²',
    title: 'Apartamento Tipo — 2 Suítes',
    area: '84 m² privativos',
    suites: '2 suítes + lavabo',
    parking: '2 vagas cobertas',
    orientation: 'Face Norte · Sol da manhã',
    priceFrom: 'A partir de R$ 1.290.000',
    summary:
      'Planta fluida com integração total entre cozinha, sala de estar e terraço gourmet com guarda-corpo em vidro laminado.',
    environments: [
      'Living amplo com pé-direito de 2,85 m',
      'Terraço gourmet com ponto para churrasqueira a gás',
      'Suíte principal com espaço para closet',
      'Área de serviço reservada com ventilação natural',
    ],
  },
  {
    id: '3-suites',
    tabLabel: '3 Suítes · 118 m²',
    title: 'Apartamento Tipo — 3 Suítes',
    area: '118 m² privativos',
    suites: '3 suítes + escritório',
    parking: '2 vagas + depósito',
    orientation: 'Face Leste / Norte · Vista parque',
    priceFrom: 'A partir de R$ 1.840.000',
    summary:
      'Desenhado para famílias que buscam amplitude social, privacidade na ala íntima e hall privativo com biometria.',
    environments: [
      'Hall social privativo com elevador dedicado',
      'Sala para dois ambientes conectada à varanda de 18 m²',
      'Cozinha em ilha preparada para coifa e adega',
      'Banho máster com cuba dupla e iluminação zenital',
    ],
  },
  {
    id: 'duplex',
    tabLabel: 'Cobertura · 148 m²',
    title: 'Cobertura Duplex — 3 Suítes',
    area: '148 m² privativos',
    suites: '3 suítes + terraço descoberto',
    parking: '3 vagas + carregador EV',
    orientation: 'Vista panorâmica 270°',
    priceFrom: 'A partir de R$ 2.580.000',
    summary:
      'Unidades exclusivas nos dois últimos pavimentos, com terraço descoberto preparado para spa privativo e estar ao ar livre.',
    environments: [
      'Pavimento inferior íntimo com 3 suítes independentes',
      'Pavimento superior com living envidraçado e gourmet',
      'Deck externo com previsão estrutural para ofurô',
      '3 vagas determinadas com ponto de recarga elétrica',
    ],
  },
];

export const ARCHITECTURAL_HIGHLIGHTS = [
  {
    index: '01.',
    title: 'Terraço gourmet nivelado ao living',
    description:
      'Caixilhos de piso ao teto com recolhimento total das folhas de vidro, criando continuidade visual entre a sala de estar e a varanda arborizada.',
  },
  {
    index: '02.',
    title: 'Conforto termoacústico certificado',
    description:
      'Manta acústica sob o contrapiso, esquadrias com vidro duplo nas suítes e lajes com espessura reforçada para silêncio absoluto.',
  },
  {
    index: '03.',
    title: 'Arquitetura de baixo adensamento',
    description:
      'Torre única com apenas 2 unidades por andar, garantindo ventilação cruzada, privacidade e menor fluxo nas áreas comuns.',
  },
  {
    index: '04.',
    title: 'Infraestrutura preparada para o futuro',
    description:
      'Ponto individual para carregamento de carro elétrico por apartamento, automação de persianas e previsão para ar-condicionado VRF.',
  },
];

export const NEIGHBORHOOD_DISTANCES = [
  { place: 'Parque Ibirapuera (Portão 7)', distance: '4 min de bicicleta' },
  { place: 'Gastronomia na Rua Haddock Lobo', distance: '3 min a pé' },
  { place: 'Estação Oscar Freire (Linha 4-Amarela)', distance: '6 min a pé' },
  { place: 'Hospital Sírio-Libanês', distance: '9 min de carro' },
];

export const LEISURE_AMENITIES = [
  'Piscina com raia de 25 m e borda infinita na cobertura',
  'Academia equipada com vista aberta para a copa das árvores',
  'Salão gourmet reservado para até 24 convidados',
  'Sauna seca, sala de massagem e jardim de leitura',
  'Bicicletário com oficina e portaria blindada 24 horas',
];
