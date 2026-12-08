/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DO CONVITE — ANNA CLARA HUBNER • XV ANOS
 * ============================================================================
 *
 * Para atualizar qualquer informação do convite (como trocar as fotos
 * provisórias pelo ensaio oficial, ajustar o número de WhatsApp ou editar
 * detalhes de endereço/presentes), basta alterar este arquivo.
 * Nenhum componente precisa ser modificado.
 */

export interface InvitePhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  /** Posição do foco da imagem para nunca cortar o rosto (ex.: "50% 20%" ou "center top") */
  objectPosition?: string;
}

export interface DressCodeColor {
  name: string;
  hex: string;
  borderHex?: string;
}

export interface GiftStore {
  name: string;
  location: string;
}

export interface SizeItem {
  label: string;
  size: string;
}

export const inviteConfig = {
  // --------------------------------------------------------------------------
  // 1. IDENTIDADE & EVENTO
  // --------------------------------------------------------------------------
  celebrantName: 'Anna Clara Hubner',
  celebrationTag: 'XV ANOS',
  eventDateISO: '2026-12-26T13:30:00-05:00', // Horário do Acre (UTC-5)
  eventDateDisplay: 'Sábado, 26 de Dezembro de 2026',
  eventDateShort: '26.12.2026',
  eventTimeDisplay: '13:30h',

  // Imagens de identidade visual (não precisam ser alteradas)
  assets: {
    crestSrc: '/images/Referencia-nome-anna.png',
    backgroundSrc: '/images/Referencia-fundo-anna.jpeg',
  },

  // --------------------------------------------------------------------------
  // 2. WHATSAPP (CONFIRMAÇÃO DE PRESENÇA / RSVP)
  // --------------------------------------------------------------------------
  // Formato internacional sem espaços ou símbolos: DDI (55) + DDD (68) + número.
  // DICA: Se o WhatsApp da Anna Clara utilizar o 9º dígito, basta trocar para "5568999897682".
  whatsappNumber: '556899897682',

  buildWhatsAppMessage(guestName: string): string {
    const cleanName = guestName.trim();
    return `Olá, Anna Clara! Aqui é ${cleanName}. Estou confirmando minha presença no seu aniversário de 15 anos no dia 26/12 às 13:30h!`;
  },

  // --------------------------------------------------------------------------
  // 3. LOCALIZAÇÃO & GOOGLE MAPS
  // --------------------------------------------------------------------------
  venue: {
    name: 'ESPAÇO RN',
    addressLine1: 'Rua Edmundo Pinto, 58',
    addressLine2: 'Conjunto Parque dos Sabiás, Xavier Maia — Rio Branco, AC',
    fullAddressForCopy:
      'Espaço RN — Rua Edmundo Pinto, 58, Conjunto Parque dos Sabiás, Xavier Maia, Rio Branco - AC',
    mapsQuery:
      'Espaço RN, Rua Edmundo Pinto, 58, Conjunto Parque dos Sabiás, Xavier Maia, Rio Branco - AC',
  },

  // --------------------------------------------------------------------------
  // 4. DRESS CODE & AVISO ESPECIAL
  // --------------------------------------------------------------------------
  dressCode: {
    title: 'Dress Code',
    subtitle: 'Cores sugeridas para convidados',
    colors: [
      { name: 'Rosa', hex: '#F4A7B9' },
      { name: 'Rosê', hex: '#D89AA4' },
      { name: 'Branco', hex: '#FFFFFF', borderHex: 'rgba(203, 213, 225, 0.5)' },
      { name: 'Nude', hex: '#DFC5B0' },
    ] as DressCodeColor[],
  },

  specialNotice: {
    title: 'Levar roupa de banho',
    subtitle: 'Venha preparado(a) para aproveitar!',
  },

  // --------------------------------------------------------------------------
  // 5. SUGESTÕES DE PRESENTES & GUIA DE TAMANHOS
  // --------------------------------------------------------------------------
  giftStores: [
    { name: 'O Boticário', location: 'Shopping' },
    { name: 'WePink', location: 'Shopping' },
    { name: 'Semijoias Agatha', location: 'Shopping' },
    { name: 'Quero pra Mim', location: 'Rua Guaporé, 82' },
    { name: 'UseFlowers', location: 'Shopping' },
    { name: 'Estilo Fitness', location: 'Rua Major Ladislau Ferreira, 1071' },
  ] as GiftStore[],

  sizes: [
    { label: 'Blusa', size: 'P' },
    { label: 'Short / Calça / Vestido', size: '36' },
    { label: 'Sapato', size: '37' },
  ] as SizeItem[],

  // --------------------------------------------------------------------------
  // 6. FOTOS DA ANIVERSARIANTE (TROCA RÁPIDA QUANDO CHEGAR O ENSAIO OFICIAL)
  // --------------------------------------------------------------------------
  // COMO TROCAR NO FUTURO:
  // Opção A (mais fácil): Substitua os arquivos em `public/images/` mantendo os mesmos nomes.
  // Opção B: Coloque as novas fotos em `public/images/` e atualize os caminhos `src` abaixo.
  //
  // Curadoria inicial: utilizamos 4 das 5 fotos provisórias (Foto 1 no Hero + Fotos 2, 3 e 4 na Galeria).
  // A Foto 5 (`foto-provisoria-5.jpeg`) já está salva em `public/images/` caso deseje adicioná-la ao array `photos`.
  heroPhoto: {
    id: 'hero-1',
    src: '/images/foto-provisoria-1.jpeg',
    alt: 'Anna Clara Hubner — Retrato oficial XV Anos',
    objectPosition: '50% 20%',
  } as InvitePhoto,

  photos: [
    {
      id: 'gallery-2',
      src: '/images/foto-provisoria-2.jpeg',
      alt: 'Anna Clara Hubner — Ensaio XV Anos (Foto 2)',
      caption: 'XV Anos • Anna Clara',
      objectPosition: '50% 20%',
    },
    {
      id: 'gallery-3',
      src: '/images/foto-provisoria-3.jpeg',
      alt: 'Anna Clara Hubner — Ensaio XV Anos (Foto 3)',
      caption: '26 de Dezembro de 2026',
      objectPosition: '50% 20%',
    },
    {
      id: 'gallery-4',
      src: '/images/foto-provisoria-4.jpeg',
      alt: 'Anna Clara Hubner — Ensaio XV Anos (Foto 4)',
      caption: 'Celebrando um novo capítulo',
      objectPosition: '50% 20%',
    },
    // Para ativar a 5ª foto, basta descomentar o bloco abaixo:
    // {
    //   id: 'gallery-5',
    //   src: '/images/foto-provisoria-5.jpeg',
    //   alt: 'Anna Clara Hubner — Ensaio XV Anos (Foto 5)',
    //   caption: 'Memórias especiais',
    //   objectPosition: '50% 20%',
    // },
  ] as InvitePhoto[],
};
