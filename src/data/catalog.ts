import { CategoryInfo, Product } from '../types/store';

export const LOGO_IMAGE = '/assets/aistudio/1796932002318_6b43e765.png';
export const HERO_IMAGE =
  '/assets/aistudio/Screenshot_20261210-163335.Instagram_9275b4cc.png';

export const STORE_PHOTOS = {
  facade: '/assets/aistudio/IMG_2935b6a5-1ab1-4f4e-b207-98049c515678_c0e4e63f.webp',
  interiorRacks:
    '/assets/aistudio/IMG_87f50fc9-2100-48ca-b7f9-eca56dad42c4_376e83f0.jpg',
  interiorTextiles:
    '/assets/aistudio/IMG_071f5db2-ccfa-4177-b25b-ab25c2f1684f_3945ebeb.jpg',
};

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'Camisetas',
    title: 'Camisetas & Regatas',
    subtitle: 'Algodão macio e estampas atuais',
    image: '/assets/aistudio/Screenshot_20261210-155345.Instagram_2a196787.png',
    imagePosition: 'object-center',
  },
  {
    slug: 'Blusas',
    title: 'Blusas Femininas',
    subtitle: 'Estampas exclusivas e gola V',
    image: '/assets/aistudio/Screenshot_20261210-155245.Instagram_5a69d670.png',
    imagePosition: 'object-top',
  },
  {
    slug: 'Bermudas',
    title: 'Bermudas & Shorts',
    subtitle: 'Jeans ViaGrafit e tactel leve',
    image: '/assets/aistudio/Screenshot_20261210-155328.Instagram_f292b434.png',
    imagePosition: 'object-center',
  },
  {
    slug: 'Conjuntos',
    title: 'Conjuntos & Looks',
    subtitle: 'Curadoria Malwee na vitrine',
    image: '/assets/aistudio/Screenshot_20261210-163335.Instagram_9275b4cc.png',
    imagePosition: 'object-[50%_28%]',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'camisa-social-branca',
    name: 'Camisa Social Manga Longa',
    subtitle: 'Linha Masculina Clássica',
    category: 'Camisas',
    collections: ['Novidades', 'Masculino'],
    tag: 'Novidade',
    image: '/assets/aistudio/Screenshot_20261210-162452.Instagram_43bfb65d.png',
    imagePosition: 'object-[50%_20%]',
    description:
      'Camisa social masculina em tricoline de algodão penteado com toque suave, colarinho estruturado e acabamento discreto no peito.',
    composition: '100% Algodão tricoline fio 60',
    fit: 'Modelagem comfort slim com caimento alinhado.',
    colors: [
      { name: 'Branco Puro', hex: '#F3F2F0' },
      { name: 'Azul Celeste', hex: '#C7D6E4' },
    ],
    sizes: ['P', 'M', 'G', 'GG'],
  },
  {
    id: 'camiseta-saint-tropez',
    name: 'Camiseta Saint Tropez Marinho',
    subtitle: 'Masculino Casual',
    category: 'Camisetas',
    collections: ['Novidades', 'Masculino'],
    tag: 'Frente e costas',
    image: '/assets/aistudio/Screenshot_20261210-162051.Instagram_f5414bff.png',
    secondaryImage:
      '/assets/aistudio/Screenshot_20261210-162106.Instagram_6538bea2.png',
    imagePosition: 'object-[50%_18%]',
    description:
      'Camiseta azul-marinho em meia malha penteada com estampa discreta no peito e arte tipográfica Saint Tropez Côte d’Azur nas costas.',
    composition: '100% Algodão penteado 30.1',
    fit: 'Gola careca reforçada e caimento regular.',
    colors: [
      { name: 'Azul Marinho', hex: '#1E2538' },
      { name: 'Preto Noite', hex: '#202022' },
    ],
    sizes: ['P', 'M', 'G', 'GG'],
  },
  {
    id: 'regata-french-riviera',
    name: 'Regata French Riviera',
    subtitle: 'Masculino Verão',
    category: 'Camisetas',
    collections: ['Novidades', 'Masculino', 'Promoções'],
    tag: 'Promoção',
    image: '/assets/aistudio/Screenshot_20261210-155345.Instagram_2a196787.png',
    imagePosition: 'object-center',
    description:
      'Regata masculina em algodão leve com etiqueta bordô na gola e estampa minimalista no peito. Ideal para dias quentes.',
    composition: '100% Algodão macio pré-lavado',
    fit: 'Modelagem reta confortável com cavas anatômicas.',
    colors: [
      { name: 'Off-White Areia', hex: '#E6DFD5' },
      { name: 'Caramelo Dourado', hex: '#C29A6B' },
    ],
    sizes: ['P', 'M', 'G', 'GG'],
  },
  {
    id: 'bermuda-tactel-contrastante',
    name: 'Bermuda Tactel Cós Contrastante',
    subtitle: 'Esporte & Lazer',
    category: 'Bermudas',
    collections: ['Masculino', 'Promoções'],
    tag: 'Promoção',
    image: '/assets/aistudio/Screenshot_20261210-155311.Instagram_351b62e1.png',
    imagePosition: 'object-center',
    description:
      'Bermuda leve de secagem rápida com cós elástico em cor contrastante e bolsos laterais práticos para o dia a dia ou praia.',
    composition: '92% Poliéster microfibra, 8% Elastano',
    fit: 'Acima do joelho com ajuste confortável na cintura.',
    colors: [
      { name: 'Preto & Areia', hex: '#1B1B1D' },
      { name: 'Marinho & Royal', hex: '#16274C' },
    ],
    sizes: ['P', 'M', 'G', 'GG'],
  },
  {
    id: 'blusa-gola-v-friso',
    name: 'Blusa Gola V Friso Bicolor',
    subtitle: 'Essenciais Femininos',
    category: 'Blusas',
    collections: ['Novidades', 'Feminino', 'Promoções'],
    tag: '3 cores',
    image: '/assets/aistudio/Screenshot_20261210-155257.Instagram_22a92730.png',
    imagePosition: 'object-[50%_20%]',
    description:
      'Blusa feminina em viscolycra premium com decote em V e acabamento em friso bicolor nas mangas e na gola.',
    composition: '96% Viscose, 4% Elastano',
    fit: 'Caimento fluido que acompanha a silhueta sem marcar.',
    colors: [
      { name: 'Preto & Prata', hex: '#232325' },
      { name: 'Vermelho Vivo', hex: '#C62228' },
      { name: 'Rosê Claro', hex: '#ECD1C4' },
    ],
    sizes: ['P', 'M', 'G', 'GG'],
  },
  {
    id: 'blusa-estampada-folhagem-lima',
    name: 'Blusa Estampada Folhagem Lima',
    subtitle: 'Coleção Feminina',
    category: 'Blusas',
    collections: ['Novidades', 'Feminino'],
    image: '/assets/aistudio/Screenshot_20261210-162018.Instagram_d985c95f.png',
    imagePosition: 'object-top',
    description:
      'Blusa preta com estampa botânica em verde-lima vibrante e traços verticais que alongam a silhueta.',
    composition: '94% Viscose, 6% Elastano',
    fit: 'Modelagem soltinha com gola redonda clássica.',
    colors: [{ name: 'Preto & Verde Lima', hex: '#1F221B' }],
    sizes: ['M', 'G', 'GG', 'G1'],
  },
  {
    id: 'blusa-estampa-texturizada',
    name: 'Blusa Estampa Texturizada Areia',
    subtitle: 'Coleção Feminina',
    category: 'Blusas',
    collections: ['Novidades', 'Feminino'],
    tag: 'Destaque',
    image: '/assets/aistudio/Screenshot_20261210-155245.Instagram_5a69d670.png',
    imagePosition: 'object-top',
    description:
      'Blusa em malha confortável com estampa gráfica em preto e bege que remete à trama de linho rústico.',
    composition: '95% Viscose, 5% Elastano',
    fit: 'Corte reto versátil para combinar com jeans ou alfaiataria.',
    colors: [{ name: 'Preto & Linho Areia', hex: '#3A3229' }],
    sizes: ['P', 'M', 'G', 'GG'],
  },
  {
    id: 'tshirt-animal-print',
    name: 'T-Shirt Pure Essence Animal Print',
    subtitle: 'Casual Feminino',
    category: 'Camisetas',
    collections: ['Novidades', 'Feminino'],
    image: '/assets/aistudio/Screenshot_20261210-155232.Instagram_65ecadbb.png',
    imagePosition: 'object-top',
    description:
      'Camiseta feminina em algodão macio com faixa frontal em estampa animal print estilizada e detalhe minimalista.',
    composition: '100% Algodão penteado',
    fit: 'Modelagem tradicional com toque leve e respirável.',
    colors: [
      { name: 'Areia Natural', hex: '#DFCEB7' },
      { name: 'Preto Clássico', hex: '#1E1D1F' },
    ],
    sizes: ['P', 'M', 'G', 'GG'],
  },
  {
    id: 'bermuda-jeans-viagrafit',
    name: 'Bermuda Jeans ViaGrafit',
    subtitle: 'Denim Feminino',
    category: 'Bermudas',
    collections: ['Feminino', 'Promoções'],
    tag: 'Promoção',
    image: '/assets/aistudio/Screenshot_20261210-155328.Instagram_f292b434.png',
    imagePosition: 'object-center',
    description:
      'Bermuda jeans feminina cintura alta com lavagem azul média uniforme, costura reforçada e elastano para conforto o dia inteiro.',
    composition: '98% Algodão, 2% Elastano',
    fit: 'Comprimento na altura do joelho com modelagem ajustada.',
    colors: [{ name: 'Jeans Azul Médio', hex: '#244A86' }],
    sizes: ['36', '38', '40', '42', '44'],
  },
  {
    id: 'look-vitrine-malwee',
    name: 'Conjunto & Vestido Vitrine Malwee',
    subtitle: 'Seleção da Loja Física',
    category: 'Conjuntos',
    collections: ['Novidades', 'Feminino', 'Masculino'],
    tag: 'Na vitrine',
    image: '/assets/aistudio/Screenshot_20261210-163335.Instagram_9275b4cc.png',
    imagePosition: 'object-[50%_26%]',
    description:
      'Looks coordenados da coleção Malwee em nossa loja: vestido midi em verde esmeralda, conjunto saia e blusa musgo e opções masculinas em polo.',
    composition: 'Viscose sustentável e malha de algodão certificada',
    fit: 'Modelagens confortáveis para ocasiões casuais e sociais.',
    colors: [
      { name: 'Verde Musgo', hex: '#384A39' },
      { name: 'Verde Esmeralda', hex: '#087A56' },
      { name: 'Verde Petróleo', hex: '#0B594D' },
    ],
    sizes: ['P', 'M', 'G', 'GG'],
  },
];
