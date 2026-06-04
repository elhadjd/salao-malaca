import type { MediaGroup, MediaItem, MediaType, PriceGroup, PriceItem } from '../types';

type ApiRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is ApiRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const unwrapList = (payload: unknown, keys: string[]): unknown[] => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (!isRecord(payload)) {
    return [];
  }

  for (const key of keys) {
    const value: unknown = payload[key];

    if (Array.isArray(value)) {
      return value;
    }
  }

  for (const key of ['data', 'result', 'payload', 'response']) {
    const value: unknown = payload[key];

    if (value !== payload) {
      const nestedList = unwrapList(value, keys);

      if (nestedList.length > 0) {
        return nestedList;
      }
    }
  }

  return [];
};

const valueAsString = (value: unknown): string | undefined => {
  if (typeof value === 'string' && value.trim() !== '') {
    return value.trim();
  }

  if (typeof value === 'number') {
    return String(value);
  }

  return undefined;
};

const getString = (record: ApiRecord, keys: string[]): string | undefined => {
  for (const key of keys) {
    const value = record[key];
    const directValue = valueAsString(value);

    if (directValue) {
      return directValue;
    }

    if (isRecord(value)) {
      const nestedValue = getString(value, ['url', 'src', 'path', 'name', 'title']);

      if (nestedValue) {
        return nestedValue;
      }
    }
  }

  return undefined;
};

const getPrice = (record: ApiRecord): number | string | undefined => {
  for (const key of ['price', 'preco', 'preço', 'valor', 'amount', 'value', 'priceRange', 'range']) {
    const value = record[key];

    if (typeof value === 'number') {
      return value;
    }

    const textValue = valueAsString(value);

    if (textValue) {
      return textValue;
    }
  }

  return undefined;
};

const createId = (record: ApiRecord, fallback: string): string =>
  getString(record, ['id', '_id', 'uuid', 'slug', 'code']) || fallback;

const resolveMediaType = (record: ApiRecord, url: string): MediaType => {
  const explicitType = getString(record, ['type', 'mediaType', 'media_type', 'mime', 'mimeType'])?.toLowerCase();

  if (explicitType?.includes('video')) {
    return 'video';
  }

  if (explicitType?.includes('image')) {
    return 'image';
  }

  return /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(url) ? 'video' : 'image';
};

const normalizeMediaItem = (payload: unknown, fallbackId: string): MediaItem | null => {
  if (!isRecord(payload)) {
    return null;
  }

  const url = getString(payload, [
    'url',
    'src',
    'media',
    'mediaUrl',
    'media_url',
    'file',
    'fileUrl',
    'file_url',
    'image',
    'video',
    'path',
  ]);

  if (!url) {
    return null;
  }

  return {
    id: createId(payload, fallbackId),
    title: getString(payload, ['title', 'name', 'nome', 'label']) || 'Mídia',
    description: getString(payload, ['description', 'descricao', 'descrição', 'subtitle']),
    url,
    thumbnailUrl: getString(payload, [
      'thumbnailUrl',
      'thumbnail_url',
      'thumbnail',
      'poster',
      'cover',
      'coverUrl',
      'cover_url',
    ]),
    type: resolveMediaType(payload, url),
  };
};

const normalizePriceItem = (payload: unknown, fallbackId: string): PriceItem | null => {
  if (!isRecord(payload)) {
    return null;
  }

  return {
    id: createId(payload, fallbackId),
    title: getString(payload, ['title', 'name', 'nome', 'service', 'product']) || 'Serviço',
    description: getString(payload, ['description', 'descricao', 'descrição', 'note', 'observacao']),
    price: getPrice(payload) || 'Em avaliação',
  };
};

export const normalizeMediaGroups = (payload: unknown): MediaGroup[] => {
  const groupCandidates = unwrapList(payload, [
    'mediaGroups',
    'media_groups',
    'groups',
    'items',
    'data',
  ]);
  const fallbackMedia: MediaItem[] = [];
  const groups: MediaGroup[] = [];

  groupCandidates.forEach((candidate, groupIndex) => {
    if (!isRecord(candidate)) {
      return;
    }

    const mediaCandidates = unwrapList(candidate, [
      'media',
      'medias',
      'midias',
      'mídias',
      'mediaItems',
      'media_items',
      'items',
      'images',
      'videos',
    ]);
    const media = mediaCandidates
      .map((item, mediaIndex) => normalizeMediaItem(item, `media-${groupIndex}-${mediaIndex}`))
      .filter((item): item is MediaItem => item !== null);

    if (media.length > 0) {
      groups.push({
        id: createId(candidate, `group-${groupIndex}`),
        title: getString(candidate, ['title', 'name', 'nome', 'label']) || 'Galeria',
        description: getString(candidate, ['description', 'descricao', 'descrição', 'subtitle']) || '',
        media,
      });

      return;
    }

    const mediaItem = normalizeMediaItem(candidate, `media-${groupIndex}`);

    if (mediaItem) {
      fallbackMedia.push(mediaItem);
    }
  });

  if (fallbackMedia.length > 0) {
    groups.unshift({
      id: 'media',
      title: 'Galeria',
      description: 'Veja as nossas mídias em destaque',
      media: fallbackMedia,
    });
  }

  return groups;
};

export const normalizePriceGroups = (payload: unknown): PriceGroup[] => {
  const groupCandidates = unwrapList(payload, [
    'priceGroups',
    'price_groups',
    'prices',
    'precos',
    'preços',
    'groups',
    'services',
    'products',
    'items',
    'data',
  ]);
  const fallbackItems: PriceItem[] = [];
  const groups: PriceGroup[] = [];

  groupCandidates.forEach((candidate, groupIndex) => {
    if (!isRecord(candidate)) {
      return;
    }

    const itemCandidates = unwrapList(candidate, [
      'items',
      'services',
      'products',
      'prices',
      'precos',
      'preços',
    ]);
    const items = itemCandidates
      .map((item, itemIndex) => normalizePriceItem(item, `price-${groupIndex}-${itemIndex}`))
      .filter((item): item is PriceItem => item !== null);

    if (items.length > 0) {
      groups.push({
        id: createId(candidate, `price-group-${groupIndex}`),
        title: getString(candidate, ['title', 'name', 'nome', 'label']) || 'Serviços',
        description: getString(candidate, ['description', 'descricao', 'descrição', 'subtitle']),
        items,
      });

      return;
    }

    const priceItem = normalizePriceItem(candidate, `price-${groupIndex}`);

    if (priceItem) {
      fallbackItems.push(priceItem);
    }
  });

  if (fallbackItems.length > 0) {
    groups.unshift({
      id: 'prices',
      title: 'Serviços',
      items: fallbackItems,
    });
  }

  return groups;
};
