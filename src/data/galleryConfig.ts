import { HOUSE_NPCS, PRINCIPAL_CAST, type CastId } from './lore';

export type GallerySlots = [string, string, string, string];

const PRINCIPAL_ALIAS: Record<string, CastId> = {
  'npc-lucian': 'lucian',
  'npc-kaiser': 'kaiser',
  'npc-leon': 'leon',
  'npc-elina': 'elina',
  'npc-serena': 'serena',
};

export function resolveGalleryKey(id: string): string {
  return PRINCIPAL_ALIAS[id] ?? id;
}

function normalizeSlots(arr: unknown, fallbackPrimary?: string): GallerySlots {
  if (Array.isArray(arr)) {
    return [
      typeof arr[0] === 'string' ? arr[0].trim() : '',
      typeof arr[1] === 'string' ? arr[1].trim() : '',
      typeof arr[2] === 'string' ? arr[2].trim() : '',
      typeof arr[3] === 'string' ? arr[3].trim() : '',
    ];
  }
  return [fallbackPrimary?.trim() || '', '', '', ''];
}

let cachedHtmlConfig: Record<string, unknown> | null = null;

function readHtmlGalleryConfig(): Record<string, unknown> {
  if (cachedHtmlConfig) return cachedHtmlConfig;
  if (typeof document === 'undefined') return {};
  const el = document.getElementById('character-gallery-config');
  if (!el || !el.textContent) {
    cachedHtmlConfig = {};
    return cachedHtmlConfig;
  }
  try {
    const parsed = JSON.parse(el.textContent);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      cachedHtmlConfig = parsed as Record<string, unknown>;
      return cachedHtmlConfig;
    }
  } catch {
    // Gracefully fall back if user makes a syntax typo while editing index.html
  }
  cachedHtmlConfig = {};
  return cachedHtmlConfig;
}

export function getCharacterGallerySlots(
  id: string,
  fallbackPrimary?: string
): GallerySlots {
  const key = resolveGalleryKey(id);
  const cfg = readHtmlGalleryConfig();

  if (Object.prototype.hasOwnProperty.call(cfg, key)) {
    return normalizeSlots(cfg[key], fallbackPrimary);
  }
  if (Object.prototype.hasOwnProperty.call(cfg, id)) {
    return normalizeSlots(cfg[id], fallbackPrimary);
  }

  // Fallback to default lore portrait if key was removed from HTML config
  const principal = PRINCIPAL_CAST.find((p) => p.id === key);
  if (principal) {
    return [principal.image || '', '', '', ''];
  }
  for (const g of HOUSE_NPCS) {
    const npc = g.members.find((m) => m.id === id);
    if (npc) {
      return [npc.image || '', '', '', ''];
    }
  }
  return [fallbackPrimary || '', '', '', ''];
}

export const SLOT_CAPTIONS = [
  '초상 I · 기본',
  '초상 II · 일상',
  '초상 III · 연회',
  '초상 IV · 특별',
];
