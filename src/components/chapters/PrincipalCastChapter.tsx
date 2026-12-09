import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  Cake,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  Feather,
  MapPin,
  Maximize2,
  Ruler,
  ShieldAlert,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { getCharacterGallerySlots, SLOT_CAPTIONS } from '../../data/galleryConfig';
import { HOUSES, PRINCIPAL_CAST, type CastId } from '../../data/lore';
import { HeraldicCrest } from '../HeraldicCrest';
import { PixelCharacterSprite } from '../PixelCharacterSprite';
import { ResilientImage } from '../ResilientImage';
import { ChapterHeader, GreyNote } from './ChapterShared';

interface PrincipalCastChapterProps {
  selectedCast: CastId;
  onSelectCast: (id: CastId) => void;
}

function getFactIcon(label: string) {
  if (label.includes('생일') || label.includes('출생')) return Cake;
  if (label.includes('나이') || label.includes('키')) return Ruler;
  if (label.includes('신분') || label.includes('직책')) return Crown;
  if (label.includes('거점')) return MapPin;
  if (label.includes('전서조')) return Feather;
  return Sparkles;
}

export function PrincipalCastChapter({
  selectedCast,
  onSelectCast,
}: PrincipalCastChapterProps) {
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});
  const [activeSlot, setActiveSlot] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const character =
    PRINCIPAL_CAST.find((c) => c.id === selectedCast) ?? PRINCIPAL_CAST[0];
  const house = HOUSES.find((h) => h.key === character.house)!;

  useEffect(() => {
    setActiveSlot(0);
    setZoomOpen(false);
  }, [character.id]);

  useEffect(() => {
    if (!zoomOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
      if (e.key === 'ArrowLeft') setActiveSlot((s) => (s + 3) % 4);
      if (e.key === 'ArrowRight') setActiveSlot((s) => (s + 1) % 4);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomOpen]);

  const slots = getCharacterGallerySlots(character.id, character.image);
  const currentUrl = slots[activeSlot] || '';

  const goPrevSlot = () => setActiveSlot((s) => (s + 3) % 4);
  const goNextSlot = () => setActiveSlot((s) => (s + 1) % 4);

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="03 / PRINCIPAL CHARACTERS"
        title="THE PRINCIPAL CAST"
        subtitle="주역 인물 · 원작 여주인공과 악녀 상세 프로필"
        icon={<Users className="w-3.5 h-3.5" />}
      />

      {/* RPG Character Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2" role="tablist" aria-label="인물 선택">
        {PRINCIPAL_CAST.map((c) => {
          const h = HOUSES.find((item) => item.key === c.house)!;
          const active = c.id === character.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCast(c.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                active
                  ? 'shadow-md text-[#fff6e4]'
                  : 'bg-white/65 border-[#d8cab0] text-[#2a241e] hover:bg-[#f3ead7]'
              }`}
              style={
                active
                  ? { backgroundColor: h.primaryColor, borderColor: h.accentColor }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-1.5 min-w-0">
                <span className="font-story text-base font-bold tracking-wide truncate">
                  {c.firstName}
                </span>
                <HeraldicCrest house={c.house} className="w-5 h-6 shrink-0" />
              </div>
              <div
                className={`text-[11px] mt-0.5 truncate ${
                  active ? 'text-[#f0dfc0]' : 'text-[#6b5e4f]'
                }`}
              >
                {c.koName.split(' ')[0]} · {c.roleTitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Character Dossier */}
      <article
        key={character.id}
        className="rounded-2xl border border-[#d8cab0] bg-white/75 p-5 sm:p-7 space-y-6 animate-page-in"
      >
        <div className="grid md:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start">
          {/* 4-Slot Portrait Card */}
          <div className="relative rounded-xl overflow-hidden border-2 p-2 bg-[#f7efe0] space-y-2" style={{ borderColor: house.accentColor }}>
            <div className="relative group">
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={`${character.koName} ${SLOT_CAPTIONS[activeSlot]} 크게 보기`}
                className="block w-full rounded-lg overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#9a7b46]"
              >
                <ResilientImage
                  src={currentUrl}
                  alt={`${character.koName} · ${SLOT_CAPTIONS[activeSlot]}`}
                  initial={character.initial}
                  sublabel={`HOUSE OF ${house.enName}`}
                  primaryColor={house.primaryColor}
                  accentColor={house.accentColor}
                  aspectClass="aspect-[3/4]"
                  imgClassName="object-cover object-top rounded-lg"
                  className="rounded-lg"
                  fallbackNode={
                    <div className="flex flex-col items-center justify-center gap-2 p-3">
                      <PixelCharacterSprite
                        characterId={character.id}
                        house={character.house}
                        slotIndex={activeSlot}
                        className="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-md"
                      />
                      <span className="font-code text-[10px] tracking-[0.16em] text-amber-100/75 uppercase">
                        DOT SPRITE · 0{activeSlot + 1}
                      </span>
                    </div>
                  }
                />
              </button>

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="absolute top-2 right-2 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/55 hover:bg-black/75 text-[#fbf7ee] text-[10px] font-medium backdrop-blur-xs transition-colors cursor-pointer"
                aria-label="이미지 크게 보기"
              >
                <Maximize2 className="w-3 h-3" />
                <span>크게 보기</span>
              </button>
            </div>

            {/* Prev / Caption / Next */}
            <div className="flex items-center justify-between gap-1 px-0.5 text-[11px] text-[#5d4e3d]">
              <button
                type="button"
                onClick={goPrevSlot}
                className="p-1 rounded-md border border-[#d8cab0] bg-white/75 hover:bg-[#efe3cb] text-[#3a3025] transition-colors cursor-pointer"
                aria-label="이전 이미지"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="font-code text-[10px] tracking-wide text-center truncate">
                0{activeSlot + 1} / 04 · {SLOT_CAPTIONS[activeSlot]}
              </span>
              <button
                type="button"
                onClick={goNextSlot}
                className="p-1 rounded-md border border-[#d8cab0] bg-white/75 hover:bg-[#efe3cb] text-[#3a3025] transition-colors cursor-pointer"
                aria-label="다음 이미지"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 4-Slot Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-1.5" role="group" aria-label={`${character.koName} 이미지 4장 선택`}>
              {slots.map((url, idx) => {
                const isSelected = idx === activeSlot;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlot(idx)}
                    aria-pressed={isSelected}
                    aria-label={SLOT_CAPTIONS[idx]}
                    className={`relative rounded-md overflow-hidden border transition-all cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-offset-1 ring-offset-[#f7efe0] shadow-xs'
                        : 'border-[#d4c4a8] opacity-75 hover:opacity-100'
                    }`}
                    style={
                      isSelected
                        ? ({ borderColor: house.primaryColor, '--tw-ring-color': house.primaryColor } as CSSProperties)
                        : undefined
                    }
                  >
                    <ResilientImage
                      src={url}
                      alt={`${character.koName} 슬롯 ${idx + 1}`}
                      initial={character.initial}
                      primaryColor={house.primaryColor}
                      accentColor={house.accentColor}
                      aspectClass="aspect-square"
                      imgClassName="object-cover object-top"
                      fallbackNode={
                        <PixelCharacterSprite
                          characterId={character.id}
                          house={character.house}
                          slotIndex={idx}
                          className="w-full h-full"
                        />
                      }
                    />
                    <span
                      className={`absolute bottom-0.5 right-0.5 z-20 px-1 rounded text-[9px] font-code leading-tight ${
                        isSelected
                          ? 'bg-[#192f49] text-[#fff6e4]'
                          : 'bg-black/60 text-[#fbf7ee]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between px-1 pt-0.5 text-[11px] font-code tracking-wider text-[#5d4e3d] border-t border-[#e2d4bc]">
              <span>HOUSE OF {house.enName}</span>
              <HeraldicCrest house={character.house} className="w-5 h-6" />
            </div>
          </div>

          {/* Facts & Header */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#6b5e4f]">
                <User className="w-3.5 h-3.5" style={{ color: house.primaryColor }} />
                <span>{character.koName}</span>
                <span aria-hidden="true">·</span>
                <span>{character.roleTitle}</span>
              </div>
              <h2
                className="font-story text-4xl sm:text-5xl font-bold leading-none mt-1 tracking-tight"
                style={{ color: house.primaryColor }}
              >
                {character.firstName}
                <span className="block text-base sm:text-lg tracking-[0.18em] font-semibold mt-1 opacity-80">
                  {character.lastName}
                </span>
              </h2>
            </div>

            <p className="font-story italic text-base text-[#5b4d3f]">
              {character.quote || character.tagline}
            </p>

            {/* Clean Icon-Guided Stats Grid */}
            <div className="divide-y divide-dotted divide-[#d8cab0] border-t border-b border-[#d8cab0]">
              {character.facts.map((f) => {
                const Icon = getFactIcon(f.label);
                return (
                  <div
                    key={f.label}
                    className="py-2.5 flex items-center gap-3 text-sm"
                  >
                    <div className="w-24 shrink-0 flex items-center gap-1.5 text-xs font-semibold text-[#6b5e4f]">
                      <Icon className="w-3.5 h-3.5 text-[#9a7b46] shrink-0" />
                      <span>{f.label}</span>
                    </div>
                    <div className="text-[#2a241e] font-medium">{f.value}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm sm:text-base leading-relaxed text-[#2a241e]">
          {character.bio}
        </p>

        {/* Trait Tiles */}
        <div className="grid sm:grid-cols-2 gap-3">
          {character.tiles.map((t) => (
            <div
              key={t.title}
              className="p-4 rounded-xl border border-[#e0d4bc] bg-[#faf4e8]/80 space-y-1.5"
            >
              <div className="text-xs font-semibold text-[#8a6a38]">
                {t.title}
              </div>
              {t.lines.map((line, i) => (
                <div key={i} className="text-sm text-[#2a241e]">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        {character.warning && (
          <div className="flex items-center gap-2 text-xs font-medium text-[#8f3d35] bg-[#faeeec] border border-[#e3bdb7] rounded-lg px-3.5 py-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{character.warning}</span>
          </div>
        )}

        {/* Expandable Lore Sections */}
        {character.expandables && character.expandables.length > 0 && (
          <div className="space-y-2">
            {character.expandables.map((ex) => {
              const key = `${character.id}-${ex.title}`;
              const isOpen = Boolean(openAccordions[key]);
              return (
                <div
                  key={key}
                  className="rounded-xl border border-[#d8cab0] bg-[#f8f1e3]/70 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(key)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#efe3cb]/60 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#2a241e]">
                        {ex.title}
                      </span>
                      <span className="text-[11px] font-code text-[#8a6a38]">
                        · {ex.badge}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8a6a38] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-sm text-[#3c342b] leading-relaxed space-y-2 border-t border-[#e5dac3]">
                      {ex.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {character.ruleNote && (
          <div className="flex items-start gap-2 text-xs text-[#6b5e4f] bg-[#f3ead7]/60 rounded-lg p-3 border border-[#e0d4bc]">
            <AlertCircle className="w-4 h-4 text-[#9a7b46] shrink-0 mt-0.5" />
            <span>{character.ruleNote}</span>
          </div>
        )}

        {/* Grey's Note */}
        <GreyNote>
          {character.greyNote.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </GreyNote>
      </article>

      {/* Principal Cast 4-Slot Lightbox Modal */}
      {zoomOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 bg-[#15110d]/85 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setZoomOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${character.koName} 초상화 크게 보기`}
          >
            <div
              className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border-2 bg-[#fbf7ee] p-4 sm:p-5 space-y-4 shadow-2xl"
              style={{ borderColor: house.accentColor }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-code text-[11px] text-[#7a6b58]">
                    0{activeSlot + 1} / 04 · {SLOT_CAPTIONS[activeSlot]}
                  </div>
                  <h3
                    className="font-story text-2xl font-bold truncate"
                    style={{ color: house.primaryColor }}
                  >
                    {character.koName}
                  </h3>
                  <p className="text-xs text-[#5d4e3d]">
                    HOUSE OF {house.enName} · {character.roleTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  className="p-1.5 rounded-lg border border-[#d8cab0] bg-white/80 hover:bg-[#efe3cb] text-[#2a241e] transition-colors cursor-pointer"
                  aria-label="닫기"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative flex items-center justify-center">
                <button
                  type="button"
                  onClick={goPrevSlot}
                  className="absolute left-2 z-20 p-2 rounded-full bg-black/55 hover:bg-black/75 text-[#fbf7ee] transition-colors cursor-pointer"
                  aria-label="이전 이미지"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <ResilientImage
                  src={currentUrl}
                  alt={`${character.koName} · ${SLOT_CAPTIONS[activeSlot]}`}
                  initial={character.initial}
                  sublabel={`HOUSE OF ${house.enName}`}
                  primaryColor={house.primaryColor}
                  accentColor={house.accentColor}
                  aspectClass="aspect-[3/4]"
                  imgClassName="object-contain"
                  className="w-full max-w-[340px] rounded-xl border border-black/15"
                  fallbackNode={
                    <div className="flex flex-col items-center justify-center gap-2.5 p-4">
                      <PixelCharacterSprite
                        characterId={character.id}
                        house={character.house}
                        slotIndex={activeSlot}
                        className="w-52 h-52 sm:w-60 sm:h-60 drop-shadow-lg"
                      />
                      <span className="font-code text-[11px] tracking-[0.16em] text-amber-100/80 uppercase">
                        DOT SPRITE · 0{activeSlot + 1}
                      </span>
                    </div>
                  }
                />

                <button
                  type="button"
                  onClick={goNextSlot}
                  className="absolute right-2 z-20 p-2 rounded-full bg-black/55 hover:bg-black/75 text-[#fbf7ee] transition-colors cursor-pointer"
                  aria-label="다음 이미지"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2" role="group" aria-label="4장 썸네일 선택">
                {slots.map((url, idx) => {
                  const isSelected = idx === activeSlot;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlot(idx)}
                      aria-pressed={isSelected}
                      aria-label={SLOT_CAPTIONS[idx]}
                      className={`relative rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        isSelected
                          ? 'ring-2 ring-offset-1 ring-offset-[#fbf7ee]'
                          : 'border-[#d8cab0] opacity-75 hover:opacity-100'
                      }`}
                      style={
                        isSelected
                          ? ({
                              borderColor: house.primaryColor,
                              '--tw-ring-color': house.primaryColor,
                            } as CSSProperties)
                          : undefined
                      }
                    >
                      <ResilientImage
                        src={url}
                        alt={`${character.koName} 슬롯 ${idx + 1}`}
                        initial={character.initial}
                        primaryColor={house.primaryColor}
                        accentColor={house.accentColor}
                        aspectClass="aspect-square"
                        imgClassName="object-cover object-top"
                        fallbackNode={
                          <PixelCharacterSprite
                            characterId={character.id}
                            house={character.house}
                            slotIndex={idx}
                            className="w-full h-full"
                          />
                        }
                      />
                      <span className="absolute bottom-0.5 right-0.5 z-20 px-1 rounded bg-black/60 text-[#fbf7ee] text-[10px] font-code">
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
