// src/data/servicesData.ts

import type { ServiceCategory } from "../types";

export const hairCategories: ServiceCategory[] = [
  {
    title: 'Breshings',
    items: [
      { name: 'Breshing Extensão', prices: { curto: 4000, medio: 5000, comprido: 6000 }, note: 'Se passar a chapinha: +1000KZS' },
      { name: 'Breshing Cabelo Natural', prices: { curto: 3500, medio: 4500, comprido: 5500 }, note: 'Se passar a chapinha: +1000KZS' }
    ]
  },
  {
    title: 'Tranças',
    items: [
      { name: 'Tranças Finas', price: 10000 },
      { name: 'Tranças Médias', price: 7500 },
      { name: 'Tranças Grossas', price: 6000 },
      { name: 'Tranças para Crianças', price: 4000, note: 'Com todo material: 5500KZS | Com postiço: 5000KZS' },
      { name: 'Escama para Trás', price: 5000 },
      { name: 'Escama Puxinho', price: 6000 },
      { name: 'Enroladinho Médio', price: 8000 },
      { name: 'Enroladinho Comprido', price: 10000 },
      { name: 'Viradas Americanas Fina', price: 4000 },
      { name: 'Bobes Americanos', priceRange: '7500 a 8000' }
    ]
  },
  {
    title: 'Aplicações e Desmanches',
    items: [
      { name: 'Aplicação Bainha Curta', price: 8000 },
      { name: 'Aplicação Bainha Comprida', price: 10850 },
      { name: 'Aplicação Personalizada', price: 15000 },
      { name: 'Aplicação Fio a Fio', price: 12850 },
      { name: 'Desmanche Criança', price: 1000 },
      { name: 'Desmanche Adulto', price: 2500 },
      { name: 'Desmanche Twisti', price: 3000 },
      { name: 'Desmanche Bobe Americano', price: 2500 }
    ]
  },
  {
    title: 'Hidratação e Tratamentos',
    items: [
      { name: 'Cronograma Capilar', price: 15000, description: 'Hidratação + 2 nutrições + 3 umectações/reconstruções' },
      { name: 'Hidratação Completa', price: 12000 },
      { name: 'Hidratação Normal', price: 9000 }
    ]
  },
  {
    title: 'Coloração',
    items: [
      { name: 'Cabelo Natural com Acabamento', prices: { curto: 6000, medio: 7000, comprido: 8000 } },
      { name: 'Cabelo Extensão com Acabamento', prices: { curto: 7000, medio: 8000, comprido: 10000 } },
      { name: 'Madecha', prices: { curto: 6000, medio: 7000, comprido: 8000 }, note: 'Sem finalização' }
    ]
  },
  {
    title: 'Penteados',
    items: [
      { name: 'Fitagem', prices: { curto: 3000, medio: 4000, comprido: 4000 } },
      { name: 'Puxinhos com Gel', price: 5000 },
      { name: 'Penteados de Gala', price: 6000 },
      { name: 'Penteados de Noiva', price: 10000 },
      { name: 'Madrinha', price: 8000 }
    ]
  }
];

export const specialServices = [
  { name: 'Desfilizo (Cabeça Toda)', price: 30000 },
  { name: 'Desfilizo (Parte de Frente)', price: 5000 },
  { name: 'Desfilizo (Um Risco)', price: 5000 },
  { name: 'Rodagem da Cabeça', price: 'Em avaliação' },
  { name: 'Mise (Curta)', price: 2500 },
  { name: 'Mise (Média)', price: 3000 },
  { name: 'Mise (Comprida)', price: 3500 },
  { name: 'Mise Bigodinho', price: 3000 },
  { name: 'Mise Cabelo Brasileiro Curto', price: 3500 },
  { name: 'Mise Cabelo Brasileiro Médio', price: 4500 },
  { name: 'Mise Cabelo Brasileiro Comprido', price: 5500 },
  { name: 'Torcidos (Frente)', price: 1000 },
  { name: 'Torcidos (Cabeça Toda)', price: 2000 },
  { name: 'Tranças para Peruça', price: 1000 }
];

export const nailServices = [
  { name: 'Construção de Gel', price: 8000 },
  { name: 'Aplicação de Gel', price: 7000 },
  { name: 'Manutenção de Gel', price: 6000 },
  { name: 'Aplicação de Gelinho', price: 4000 },
  { name: 'Gel na Unha Natural', price: 6500 },
  { name: 'Gelinho na Unha Natural', price: 3500 },
  { name: 'Gelinho no Pé', price: 2500 },
  { name: 'Pedicure Completa', price: 6500 },
  { name: 'Aplicação de Uma Unha', price: 500 },
  { name: 'Manutenção de Porcelana', price: 4000 },
  { name: 'Aplicação de Porcelana', price: 8000 },
  { name: 'Pedicure Completa com Gelinho', price: 8000 }
];

export const kidsNailServices = [
  { name: 'Gelinho na Mão (2-8 anos)', price: 2000 },
  { name: 'Gelinho no Pé (2-8 anos)', price: 1500 },
  { name: 'Pedicure Criança', price: 3500 },
  { name: 'Base na Unha Criança', price: 500 }
];

export const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Corte e Estilo',
    description: 'Transformação completa com corte moderno',
    category: 'hair' as const
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Tranças Africanas',
    description: 'Tranças detalhadas com acabamento perfeito',
    category: 'braids' as const
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Manicure Profissional',
    description: 'Unhas decoradas com gel e design exclusivo',
    category: 'nails' as const
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Penteados de Gala',
    description: 'Penteados elegantes para ocasiões especiais',
    category: 'hair' as const
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Coloração',
    description: 'Cabelos com cores vibrantes e naturais',
    category: 'hair' as const
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Pedicure',
    description: 'Cuidados completos para os pés',
    category: 'nails' as const
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Maquiagem',
    description: 'Make profissional para arrasar',
    category: 'makeup' as const
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Penteado Noiva',
    description: 'Look completo para o grande dia',
    category: 'hair' as const
  }
];