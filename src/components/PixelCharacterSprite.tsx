import type { HouseKey } from '../data/lore';

interface PixelCharacterSpriteProps {
  characterId: string;
  house: HouseKey;
  slotIndex?: number; // 0..3 gives subtle RPG pose/prop nuance
  className?: string;
}

interface CharSpriteStyle {
  hair: string;
  hairShade: string;
  longHair?: boolean;
  eye: string;
  skin: string;
  outfit: string;
  outfitTrim: string;
  beard?: boolean;
  glasses?: boolean;
  prop?: 'crown' | 'sword' | 'compass' | 'flower' | 'rose' | 'book' | 'tea' | 'gem';
}

const CHAR_SPRITES: Record<string, CharSpriteStyle> = {
  lucian: {
    hair: '#f3ebd2',
    hairShade: '#cfc199',
    eye: '#1d4d8f',
    skin: '#fbe6d6',
    outfit: '#192f49',
    outfitTrim: '#c9a259',
    prop: 'crown',
  },
  kaiser: {
    hair: '#1c2028',
    hairShade: '#0d0f14',
    eye: '#a82d38',
    skin: '#f3e7e2',
    outfit: '#242932',
    outfitTrim: '#b3c2cf',
    prop: 'sword',
  },
  leon: {
    hair: '#cfa042',
    hairShade: '#9e7322',
    eye: '#26948a',
    skin: '#f6d8bf',
    outfit: '#203b58',
    outfitTrim: '#e0b75e',
    prop: 'compass',
  },
  elina: {
    hair: '#8a6243',
    hairShade: '#614128',
    longHair: true,
    eye: '#5a824f',
    skin: '#fae4d5',
    outfit: '#5c6e4d',
    outfitTrim: '#fffdf0',
    prop: 'flower',
  },
  serena: {
    hair: '#752238',
    hairShade: '#4a1221',
    longHair: true,
    eye: '#8d53b0',
    skin: '#fdf0ea',
    outfit: '#66283d',
    outfitTrim: '#d8b062',
    prop: 'rose',
  },
  'npc-leopold': {
    hair: '#d9d2c2',
    hairShade: '#a69e8c',
    eye: '#254a78',
    skin: '#f3d8c4',
    outfit: '#192f49',
    outfitTrim: '#d8b467',
    beard: true,
    prop: 'crown',
  },
  'npc-adelaide': {
    hair: '#e8d7ae',
    hairShade: '#bfab7d',
    longHair: true,
    eye: '#2f588c',
    skin: '#fae4d6',
    outfit: '#264263',
    outfitTrim: '#f2d99b',
    prop: 'crown',
  },
  'npc-princesses': {
    hair: '#eedcb4',
    hairShade: '#c4ad7c',
    longHair: true,
    eye: '#3b689c',
    skin: '#fbe7da',
    outfit: '#2d4d73',
    outfitTrim: '#f2d99b',
    prop: 'crown',
  },
  'npc-dietrich': {
    hair: '#4f5866',
    hairShade: '#313742',
    eye: '#4b647d',
    skin: '#f4dfd2',
    outfit: '#2d343f',
    outfitTrim: '#a7b6c3',
    glasses: true,
    prop: 'book',
  },
  'npc-gabriel': {
    hair: '#784830',
    hairShade: '#4d2c1b',
    eye: '#9c5a2d',
    skin: '#efc7ad',
    outfit: '#2d333d',
    outfitTrim: '#b3c2cf',
    beard: true,
    prop: 'sword',
  },
  'npc-sylvester': {
    hair: '#e5e7eb',
    hairShade: '#9ca3af',
    eye: '#526273',
    skin: '#f2d9c9',
    outfit: '#34414f',
    outfitTrim: '#d4dbe0',
    beard: true,
    glasses: true,
    prop: 'book',
  },
  'npc-helena': {
    hair: '#69625d',
    hairShade: '#423d3a',
    longHair: true,
    eye: '#44525c',
    skin: '#f2dacb',
    outfit: '#293038',
    outfitTrim: '#e5e9ed',
  },
  'npc-abel': {
    hair: '#b87642',
    hairShade: '#854e24',
    eye: '#4c8559',
    skin: '#f7d9c2',
    outfit: '#343d4a',
    outfitTrim: '#c5d1db',
    prop: 'sword',
  },
  'npc-cassian': {
    hair: '#5c2432',
    hairShade: '#3b131d',
    eye: '#6d3982',
    skin: '#f5dccb',
    outfit: '#572033',
    outfitTrim: '#d4ab5f',
    beard: true,
    prop: 'rose',
  },
  'npc-violetta': {
    hair: '#873348',
    hairShade: '#591c2b',
    longHair: true,
    eye: '#7c4396',
    skin: '#fbe7dc',
    outfit: '#66283d',
    outfitTrim: '#f2d38a',
    prop: 'rose',
  },
  'npc-raphael': {
    hair: '#6e2337',
    hairShade: '#471221',
    eye: '#7a4594',
    skin: '#f7dfd0',
    outfit: '#592335',
    outfitTrim: '#c99f53',
  },
  'npc-mila': {
    hair: '#9c7858',
    hairShade: '#6e5038',
    longHair: true,
    eye: '#6e5a44',
    skin: '#fae3d2',
    outfit: '#3d3632',
    outfitTrim: '#faf5eb',
  },
  'npc-marcel': {
    hair: '#d1d5db',
    hairShade: '#9ca3af',
    eye: '#4b5563',
    skin: '#eed3c0',
    outfit: '#24201c',
    outfitTrim: '#d1be95',
    beard: true,
  },
  'npc-edwin': {
    hair: '#2f3d4c',
    hairShade: '#1c2630',
    eye: '#4d6f8a',
    skin: '#f5e1d4',
    outfit: '#374c5c',
    outfitTrim: '#b8c8d6',
    glasses: true,
    prop: 'book',
  },
  'npc-kyle': {
    hair: '#3e5266',
    hairShade: '#263442',
    eye: '#597a96',
    skin: '#f2d6c0',
    outfit: '#425869',
    outfitTrim: '#d4dee6',
    prop: 'sword',
  },
  'npc-cecilia': {
    hair: '#d9a459',
    hairShade: '#a67632',
    longHair: true,
    eye: '#2d6e55',
    skin: '#fae5d6',
    outfit: '#23483b',
    outfitTrim: '#e8c474',
    prop: 'tea',
  },
  'npc-oscar': {
    hair: '#786855',
    hairShade: '#4f4234',
    eye: '#2b5e4b',
    skin: '#f2d8c5',
    outfit: '#23483b',
    outfitTrim: '#c4a052',
    beard: true,
  },
  'npc-albrecht': {
    hair: '#695c78',
    hairShade: '#42384f',
    eye: '#6d5094',
    skin: '#f3dfd4',
    outfit: '#4c3865',
    outfitTrim: '#c9cde0',
    beard: true,
    prop: 'gem',
  },
  'npc-klaus': {
    hair: '#3b2e4d',
    hairShade: '#231a30',
    eye: '#875ec2',
    skin: '#f5e6e0',
    outfit: '#4c3865',
    outfitTrim: '#d4d8eb',
    glasses: true,
    prop: 'gem',
  },
  'npc-lydia': {
    hair: '#7a5299',
    hairShade: '#51326b',
    longHair: true,
    eye: '#9362bd',
    skin: '#fae6dc',
    outfit: '#5a4378',
    outfitTrim: '#e6e4f5',
    prop: 'gem',
  },
  'npc-cedric': {
    hair: '#a67d41',
    hairShade: '#755324',
    eye: '#266378',
    skin: '#f0cfb6',
    outfit: '#203b58',
    outfitTrim: '#c8a354',
    beard: true,
    prop: 'compass',
  },
  'npc-vivian': {
    hair: '#d9ab5b',
    hairShade: '#a87c32',
    longHair: true,
    eye: '#2a8c84',
    skin: '#fae5d6',
    outfit: '#203b58',
    outfitTrim: '#f0cf84',
    prop: 'tea',
  },
};

const HOUSE_DEFAULT_BACKDROP: Record<HouseKey, { bg1: string; bg2: string }> = {
  arden: { bg1: '#233b59', bg2: '#132133' },
  eisenhart: { bg1: '#2f3742', bg2: '#181c22' },
  valentia: { bg1: '#6e2e43', bg2: '#3d1623' },
  rosenberg: { bg1: '#496073', bg2: '#273540' },
  eberhardt: { bg1: '#564173', bg2: '#2d2040' },
  bern: { bg1: '#295244', bg2: '#152b23' },
  monterre: { bg1: '#264566', bg2: '#132538' },
  lowell: { bg1: '#687a58', bg2: '#3c4732' },
};

const ALIAS_SPRITE_ID: Record<string, string> = {
  'npc-lucian': 'lucian',
  'npc-kaiser': 'kaiser',
  'npc-leon': 'leon',
  'npc-elina': 'elina',
  'npc-serena': 'serena',
};

export function PixelCharacterSprite({
  characterId,
  house,
  slotIndex = 0,
  className = 'w-24 h-24',
}: PixelCharacterSpriteProps) {
  const spriteKey = ALIAS_SPRITE_ID[characterId] ?? characterId;
  const spec: CharSpriteStyle = CHAR_SPRITES[spriteKey] ?? {
    hair: '#5c4e41',
    hairShade: '#3d332a',
    eye: '#3b332b',
    skin: '#f6dfd0',
    outfit: '#4a4036',
    outfitTrim: '#c9a96e',
  };
  const bg = HOUSE_DEFAULT_BACKDROP[house];
  const blink = slotIndex === 2; // subtle relaxed/smiling eye expression on slot 3
  const headShift = slotIndex === 1 ? 1 : 0; // subtle liveliness across slots

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle RPG Pixel Frame Backdrop */}
      <rect x="0" y="0" width="24" height="24" fill={bg.bg2} />
      <rect x="1" y="1" width="22" height="22" fill={bg.bg1} />
      {/* Pixel Corner Sparkles */}
      <rect x="2" y="2" width="1" height="1" fill={spec.outfitTrim} opacity="0.55" />
      <rect x="21" y="2" width="1" height="1" fill={spec.outfitTrim} opacity="0.55" />
      {slotIndex === 3 && (
        <>
          <rect x="4" y="4" width="1" height="1" fill="#fff6cc" />
          <rect x="19" y="5" width="1" height="1" fill="#fff6cc" />
          <rect x="18" y="4" width="1" height="1" fill={spec.outfitTrim} />
        </>
      )}

      {/* Long Hair Back Layer */}
      {spec.longHair && (
        <g transform={`translate(${headShift} 0)`}>
          <rect x="6" y="7" width="12" height="12" fill={spec.hairShade} />
          <rect x="7" y="6" width="10" height="11" fill={spec.hair} />
        </g>
      )}

      {/* Torso / Noble Garment */}
      <rect x="5" y="16" width="14" height="8" fill={spec.outfit} />
      <rect x="6" y="15" width="12" height="2" fill={spec.outfit} />
      {/* Collar & Cravat / Lapel */}
      <rect x="9" y="15" width="6" height="2" fill="#fbf7ee" />
      <rect x="10" y="16" width="4" height="5" fill={spec.outfitTrim} />
      <rect x="11" y="17" width="2" height="6" fill={spec.outfit} opacity="0.35" />
      {/* Shoulder Epaulets / Trim */}
      <rect x="5" y="16" width="2" height="1" fill={spec.outfitTrim} />
      <rect x="17" y="16" width="2" height="1" fill={spec.outfitTrim} />

      {/* Neck */}
      <rect x="10" y="13" width="4" height="3" fill={spec.skin} />
      <rect x="10" y="13" width="4" height="1" fill="#d9b49c" />

      {/* Head & Face */}
      <g transform={`translate(${headShift} 0)`}>
        <rect x="7" y="5" width="10" height="9" fill={spec.skin} />
        {/* Hair Top & Bangs */}
        <rect x="7" y="4" width="10" height="3" fill={spec.hair} />
        <rect x="6" y="6" width="2" height="5" fill={spec.hair} />
        <rect x="16" y="6" width="2" height="5" fill={spec.hair} />
        <rect x="8" y="6" width="3" height="2" fill={spec.hairShade} />
        <rect x="13" y="6" width="3" height="1" fill={spec.hair} />

        {/* Eyes */}
        {blink ? (
          <>
            <rect x="8" y="9" width="2" height="1" fill="#3b2f26" />
            <rect x="14" y="9" width="2" height="1" fill="#3b2f26" />
          </>
        ) : (
          <>
            <rect x="8" y="9" width="2" height="2" fill="#ffffff" />
            <rect x="14" y="9" width="2" height="2" fill="#ffffff" />
            <rect x="9" y="9" width="1" height="2" fill={spec.eye} />
            <rect x="14" y="9" width="1" height="2" fill={spec.eye} />
          </>
        )}

        {/* Glasses if applicable */}
        {spec.glasses && (
          <>
            <rect x="8" y="9" width="3" height="2" fill="none" stroke="#c9a96e" strokeWidth="0.6" />
            <rect x="13" y="9" width="3" height="2" fill="none" stroke="#c9a96e" strokeWidth="0.6" />
            <rect x="11" y="9" width="2" height="1" fill="#c9a96e" />
          </>
        )}

        {/* Subtle Cheek & Mouth */}
        <rect x="8" y="11" width="1" height="1" fill="#f0a8a0" opacity="0.65" />
        <rect x="15" y="11" width="1" height="1" fill="#f0a8a0" opacity="0.65" />
        <rect x="11" y="12" width="2" height="1" fill="#c97b73" />

        {/* Beard if applicable */}
        {spec.beard && (
          <>
            <rect x="8" y="12" width="8" height="2" fill={spec.hairShade} />
            <rect x="10" y="13" width="4" height="2" fill={spec.hair} />
          </>
        )}

        {/* Character Signature Prop */}
        {spec.prop === 'crown' && (
          <>
            <rect x="9" y="2" width="6" height="2" fill="#e6be63" />
            <rect x="9" y="1" width="1" height="1" fill="#f7e29c" />
            <rect x="11" y="1" width="2" height="1" fill="#f7e29c" />
            <rect x="14" y="1" width="1" height="1" fill="#f7e29c" />
          </>
        )}
        {spec.prop === 'flower' && (
          <>
            <rect x="15" y="5" width="2" height="2" fill="#fffdf0" />
            <rect x="16" y="5" width="1" height="1" fill="#e6be63" />
          </>
        )}
        {spec.prop === 'rose' && (
          <>
            <rect x="6" y="5" width="2" height="2" fill="#d9b25f" />
            <rect x="6" y="6" width="1" height="1" fill="#a8324c" />
          </>
        )}
      </g>

      {/* Hand / Signature Props on Slot 2 or 4 */}
      {(slotIndex === 1 || slotIndex === 3) && spec.prop === 'sword' && (
        <>
          <rect x="19" y="11" width="1" height="9" fill="#d4dee6" />
          <rect x="18" y="19" width="3" height="1" fill="#c9a259" />
          <rect x="19" y="20" width="1" height="2" fill="#4f3b28" />
        </>
      )}
      {(slotIndex === 1 || slotIndex === 3) && spec.prop === 'tea' && (
        <>
          <rect x="18" y="18" width="3" height="2" fill="#fffdf7" />
          <rect x="17" y="20" width="5" height="1" fill="#d8cab0" />
        </>
      )}
      {(slotIndex === 1 || slotIndex === 3) && spec.prop === 'book' && (
        <>
          <rect x="18" y="17" width="3" height="4" fill="#6e4b32" />
          <rect x="19" y="18" width="1" height="2" fill="#f7efe0" />
        </>
      )}
      {(slotIndex === 1 || slotIndex === 3) && spec.prop === 'gem' && (
        <>
          <rect x="19" y="16" width="2" height="3" fill="#c7b5f5" />
          <rect x="19" y="17" width="1" height="1" fill="#ffffff" />
        </>
      )}
      {(slotIndex === 1 || slotIndex === 3) && spec.prop === 'compass' && (
        <>
          <rect x="18" y="17" width="3" height="3" fill="#d9b25f" />
          <rect x="19" y="18" width="1" height="1" fill="#203b58" />
        </>
      )}
    </svg>
  );
}
