import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Bird,
  ChevronLeft,
  ChevronRight,
  Feather,
  Gem,
  Mail,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { getCharacterGallerySlots, SLOT_CAPTIONS } from '../../data/galleryConfig';
import {
  BIRDS,
  HOUSES,
  HOUSE_NPCS,
  type CastId,
  type ChapterId,
  type HouseInfo,
  type HouseKey,
  type NpcEntry,
} from '../../data/lore';
import { HeraldicCrest } from '../HeraldicCrest';
import { PixelCharacterSprite } from '../PixelCharacterSprite';
import { ResilientImage } from '../ResilientImage';
import { ChapterHeader, GreyNote } from './ChapterShared';

export function CommunicationChapter() {
  const featuredBird = BIRDS.find((b) => b.featured) ?? BIRDS[0];
  const otherBirds = BIRDS.filter((b) => !b.featured);

  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="06 / LETTERS & WINGS"
        title="LETTERS & WINGS"
        subtitle="제국의 연락 방식 · 통신석과 전서조"
        icon={<Feather className="w-3.5 h-3.5" />}
      />

      <p className="text-sm sm:text-base leading-relaxed text-[#2a241e]">
        빠르게 전하는 말과 정중하게 기다리는 편지. 속도, 격식, 비용과 보안에 따라 서로 다른 수단을 선택한다.
      </p>

      {/* 3 Communication Channels */}
      <div className="grid md:grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#d8cab0] bg-white/75 p-4 space-y-3 flex flex-col">
          <div className="flex items-center gap-2 font-semibold text-base text-[#2a241e]">
            <div className="p-2 rounded-lg bg-[#f3ead7] text-[#8a6a38]">
              <Mail className="w-4 h-4" />
            </div>
            <span>서신</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4c4237] leading-relaxed flex-1">
            느리고 격식 있는 기본 연락수단. 종이와 봉랍을 갖춘 편지로 공식 초대, 안부, 외교 및 일상 연락에 사용한다.
          </p>
          <div className="rounded-lg bg-[#f7efe0] border border-[#e3d5ba] p-3 text-xs text-[#4b3e2e] leading-relaxed">
            『루시안 폰 아르덴 ⇨ 발렌티아 공녀』 금일 오후 온실에서 차를 함께할 수 있기를 바랍니다.
          </div>
        </div>

        <div className="rounded-xl border border-[#d8cab0] bg-white/75 p-4 space-y-3 flex flex-col">
          <div className="flex items-center gap-2 font-semibold text-base text-[#2a241e]">
            <div className="p-2 rounded-lg bg-[#ebe5f5] text-[#4c3865]">
              <Gem className="w-4 h-4" />
            </div>
            <span>통신석</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4c4237] leading-relaxed flex-1">
            신속 · 고보안 · 극고가. 양측 모두 소유해야 하며 국정, 군사, 기밀 연락에 주로 사용한다.
          </p>
          <div className="rounded-lg bg-[#f3eef9] border border-[#dcd2ea] p-3 text-xs text-[#3b2c4e] leading-relaxed">
            북부 국경에 관한 보고를 확인했습니다. — 카이제르
          </div>
        </div>

        <div className="rounded-xl border border-[#d8cab0] bg-white/75 p-4 space-y-3 flex flex-col">
          <div className="flex items-center gap-2 font-semibold text-base text-[#2a241e]">
            <div className="p-2 rounded-lg bg-[#e8f0ec] text-[#23483b]">
              <Bird className="w-4 h-4" />
            </div>
            <span>전서조</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4c4237] leading-relaxed flex-1">
            짧은 쪽지, 친밀하거나 긴급한 연락. 애칭이나 이니셜을 사용한다. 새의 독립적인 성격, 날씨와 훈련에 따라 지연, 오배송, 분실, 미귀환이 가능하다.
          </p>
          <div className="rounded-lg bg-[#ecf3ef] border border-[#cedfd5] p-3 text-xs text-[#223f34] leading-relaxed">
            《오늘 저녁에 시간이 있나? 답장은 녹스에게 맡겨.》 — K.V.E.
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#e0d4bc] bg-[#faf4e8] p-4 text-xs sm:text-sm text-[#5b4e40] space-y-1.5 leading-relaxed">
        <p>
          최근 실용화된 희소하고 값비싼 통신수단으로, 주로 20~30대의 젊은 귀족과 기사들이 이용한다. 모든 인물이 전서조를 소유하는 것은 아니다. 등록되지 않은 인물은 성격·직무·재력에 따라 소유 여부와 새의 종류, 이름, 개성이 자연스럽게 설정되며 최초 확정 후 유지된다.
        </p>
        <p className="font-medium text-[#8a6a38]">
          ※ 발신, 도착, 열람, 답신은 각각 별개의 과정입니다.
        </p>
      </div>

      <GreyNote label="Grey · correspondence notes">
        <p>편지는 느리고, 통신석은 비싸고, 전서조는 자유의지가 있지.</p>
      </GreyNote>

      {/* Avian Register */}
      <div className="pt-2 space-y-4">
        <div>
          <h3 className="font-story text-2xl font-bold text-[#2a241e]">
            THE AVIAN REGISTER · 전서조 도감
          </h3>
          <p className="text-xs sm:text-sm text-[#6b5e4f] mt-0.5">
            일곱 마리의 개성 있는 배달원 · 전서조는 독립적인 생명체로 간혹 작은 소동을 일으킨다.
          </p>
        </div>

        {/* Featured Bird: Lulu */}
        {(() => {
          const h = HOUSES.find((item) => item.key === featuredBird.house)!;
          return (
            <article
              className="rounded-2xl border-2 p-4 sm:p-5 grid md:grid-cols-[240px_minmax(0,1fr)] gap-5 items-center"
              style={{
                backgroundColor: h.paperColor,
                borderColor: h.accentColor,
              }}
            >
              <ResilientImage
                src={featuredBird.image}
                alt={`${featuredBird.name} · ${featuredBird.species}`}
                initial={featuredBird.initial}
                sublabel="AVIAN PORTRAIT"
                primaryColor={h.primaryColor}
                accentColor={h.accentColor}
                aspectClass="aspect-square"
                imgClassName="object-contain p-1"
                className="rounded-xl border border-black/10 bg-[#faf4e8]"
              />
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6b5e4f]">
                  <span className="font-semibold text-[#66283d]">
                    {featuredBird.tag}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <h4
                    className="font-story text-2xl font-bold"
                    style={{ color: h.primaryColor }}
                  >
                    {featuredBird.name}
                  </h4>
                  <span className="text-xs text-[#6b5e4f]">
                    {featuredBird.species}
                  </span>
                </div>
                <div className="text-xs font-medium text-[#5c4f41]">
                  소유자 · {featuredBird.owner}
                </div>
                <p className="text-sm text-[#2a241e] leading-relaxed">
                  {featuredBird.description}
                </p>
                {featuredBird.extra && (
                  <p className="text-xs text-[#5d4f40]">{featuredBird.extra}</p>
                )}
                <div className="pt-1 text-[#66283d] flex items-start gap-1.5 font-hand text-[19px] leading-snug">
                  <Feather className="w-3.5 h-3.5 shrink-0 mt-1" />
                  <span>{featuredBird.note}</span>
                </div>
              </div>
            </article>
          );
        })()}

        {/* Other 6 Birds */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {otherBirds.map((bird) => {
            const h = HOUSES.find((item) => item.key === bird.house)!;
            return (
              <article
                key={bird.id}
                className="rounded-xl border p-4 space-y-3 flex flex-col"
                style={{
                  backgroundColor: h.paperColor,
                  borderColor: h.accentColor,
                }}
              >
                <ResilientImage
                  src={bird.image}
                  alt={`${bird.name} · ${bird.species}`}
                  initial={bird.initial}
                  sublabel="AVIAN PORTRAIT"
                  primaryColor={h.primaryColor}
                  accentColor={h.accentColor}
                  aspectClass="aspect-[4/3]"
                  imgClassName="object-contain p-1"
                  className="rounded-lg border border-black/10 bg-[#faf4e8]"
                />
                <div className="space-y-1.5 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4
                      className="font-story text-lg font-bold"
                      style={{ color: h.primaryColor }}
                    >
                      {bird.name}{' '}
                      <span className="text-xs font-sans font-normal text-[#6b5e4f]">
                        {bird.species}
                      </span>
                    </h4>
                    <span className="text-[11px] font-medium text-[#6b5e4f]">
                      {bird.tag}
                    </span>
                  </div>
                  <div className="text-xs text-[#5c4f41]">
                    소유자 · {bird.owner}
                  </div>
                  <p className="text-xs sm:text-sm text-[#2a241e] leading-relaxed flex-1">
                    {bird.description}
                  </p>
                  <div className="pt-2 text-[#5b4d3f] flex items-start gap-1.5 border-t border-black/10 font-hand text-[18px] leading-snug">
                    <Feather className="w-3.5 h-3.5 shrink-0 mt-1 text-[#8a6a38]" />
                    <span>{bird.note}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <GreyNote>
        <p>
          발렌티아 공작가의 막대한 재산으로도 해결하지 못한 문제가 하나 있었어. 루루의 근로 태도.
        </p>
      </GreyNote>
    </div>
  );
}

interface CharactersChapterProps {
  onSelectPrincipal: (chapter: ChapterId, cast: CastId) => void;
}

export function CharactersChapter({ onSelectPrincipal }: CharactersChapterProps) {
  const [filterHouse, setFilterHouse] = useState<'all' | HouseKey>('all');
  const [npcSlotMap, setNpcSlotMap] = useState<Record<string, number>>({});
  const [lightboxNpc, setLightboxNpc] = useState<{
    npc: NpcEntry;
    house: HouseInfo;
    houseKey: HouseKey;
  } | null>(null);

  const getNpcSlot = (id: string) => npcSlotMap[id] ?? 0;
  const setNpcSlot = (id: string, slot: number) =>
    setNpcSlotMap((prev) => ({ ...prev, [id]: ((slot % 4) + 4) % 4 }));

  useEffect(() => {
    if (!lightboxNpc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxNpc(null);
      } else if (e.key === 'ArrowLeft') {
        const cur = npcSlotMap[lightboxNpc.npc.id] ?? 0;
        setNpcSlot(lightboxNpc.npc.id, cur - 1);
      } else if (e.key === 'ArrowRight') {
        const cur = npcSlotMap[lightboxNpc.npc.id] ?? 0;
        setNpcSlot(lightboxNpc.npc.id, cur + 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxNpc, npcSlotMap]);

  const visibleGroups =
    filterHouse === 'all'
      ? HOUSE_NPCS
      : HOUSE_NPCS.filter((g) => g.house === filterHouse);

  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="07 / DRAMATIS PERSONAE"
        title="CHARACTERS"
        subtitle="주요 등장인물 · 가문별 인물록 (주역은 상세 프로필 연결)"
        icon={<Users className="w-3.5 h-3.5" />}
      />

      {/* Interactive House Filter */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="가문 필터">
        <button
          type="button"
          role="tab"
          aria-selected={filterHouse === 'all'}
          onClick={() => setFilterHouse('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            filterHouse === 'all'
              ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e]'
              : 'bg-white/70 text-[#5b4e40] border-[#d8cab0] hover:bg-[#f3ead7]'
          }`}
        >
          전체 가문 (22인)
        </button>
        {HOUSE_NPCS.map((g) => {
          const h = HOUSES.find((item) => item.key === g.house)!;
          const active = filterHouse === g.house;
          return (
            <button
              key={g.house}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilterHouse(g.house)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                active
                  ? 'text-[#fbf7ee]'
                  : 'bg-white/70 text-[#5b4e40] border-[#d8cab0] hover:bg-[#f3ead7]'
              }`}
              style={
                active
                  ? { backgroundColor: h.primaryColor, borderColor: h.accentColor }
                  : undefined
              }
            >
              <HeraldicCrest house={g.house} className="w-3.5 h-4" />
              <span>{h.name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* House NPC Groups */}
      <div className="space-y-6">
        {visibleGroups.map((group) => {
          const h = HOUSES.find((item) => item.key === group.house)!;
          return (
            <section
              key={group.house}
              className="rounded-2xl border overflow-hidden"
              style={{
                borderColor: h.accentColor,
                backgroundColor: h.paperColor,
              }}
            >
              {/* House Header */}
              <div
                className="px-5 py-3.5 flex items-center justify-between gap-3 text-[#fff4de]"
                style={{ backgroundColor: h.primaryColor }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <HeraldicCrest house={group.house} className="w-7 h-9 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-story font-bold text-base sm:text-lg truncate">
                      {group.label}
                    </div>
                    <div className="text-[11px] opacity-85 truncate">
                      {h.crestName} · ❝ {h.motto} ❞
                    </div>
                  </div>
                </div>
                <span className="text-xs font-code opacity-85 shrink-0">
                  {group.members.length}인
                </span>
              </div>

              {/* Members Grid */}
              <div className="p-4 sm:p-5 space-y-4">
                <p className="text-xs sm:text-sm text-[#4c4237] leading-relaxed">
                  {h.summary}
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {group.members.map((m) => {
                    const slots = getCharacterGallerySlots(m.id, m.image);
                    const slotIdx = getNpcSlot(m.id);
                    const currentUrl = slots[slotIdx] || '';

                    return (
                      <div
                        key={m.id}
                        className="rounded-xl border border-black/10 bg-white/80 p-3.5 flex gap-3.5 items-start"
                      >
                        <div className="w-16 sm:w-24 shrink-0 space-y-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxNpc({ npc: m, house: h, houseKey: group.house })
                            }
                            aria-label={`${m.name} ${SLOT_CAPTIONS[slotIdx]} 크게 보기`}
                            className="group relative block w-full rounded-lg overflow-hidden border border-black/10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#9a7b46]"
                          >
                            <ResilientImage
                              src={currentUrl}
                              alt={`${m.name} · ${SLOT_CAPTIONS[slotIdx]}`}
                              initial={m.initial}
                              sublabel="PORTRAIT"
                              primaryColor={h.primaryColor}
                              accentColor={h.accentColor}
                              aspectClass="aspect-square"
                              imgClassName="object-cover object-top"
                              fallbackNode={
                                <PixelCharacterSprite
                                  characterId={m.id}
                                  house={group.house}
                                  slotIndex={slotIdx}
                                  className="w-14 h-14 sm:w-20 sm:h-20"
                                />
                              }
                            />
                            <span className="absolute bottom-1 right-1 z-20 p-1 rounded bg-black/55 text-[#fbf7ee] opacity-75 group-hover:opacity-100 transition-opacity">
                              <Maximize2 className="w-2.5 h-2.5" />
                            </span>
                          </button>

                          <div
                            className="grid grid-cols-4 gap-1"
                            role="group"
                            aria-label={`${m.name} 이미지 4장 선택`}
                          >
                            {[0, 1, 2, 3].map((idx) => {
                              const active = idx === slotIdx;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => setNpcSlot(m.id, idx)}
                                  aria-pressed={active}
                                  aria-label={`${m.name} ${SLOT_CAPTIONS[idx]}`}
                                  className={`py-0.5 text-[10px] font-code rounded border transition-colors cursor-pointer ${
                                    active
                                      ? 'text-[#fff6e4] font-semibold'
                                      : 'bg-[#f8f3e8] text-[#5c4f41] border-[#d8cab0] hover:bg-[#efe3cb]'
                                  }`}
                                  style={
                                    active
                                      ? {
                                          backgroundColor: h.primaryColor,
                                          borderColor: h.accentColor,
                                        }
                                      : undefined
                                  }
                                >
                                  {idx + 1}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4
                              className="font-bold text-sm sm:text-base truncate"
                              style={{ color: h.primaryColor }}
                            >
                              {m.name}
                            </h4>
                            {m.principalId && (
                              <Sparkles className="w-3.5 h-3.5 text-[#c9a259] shrink-0" />
                            )}
                          </div>
                          <div className="text-[11px] text-[#6b5e4f] leading-snug">
                            {m.meta}
                          </div>
                          <p className="text-xs sm:text-sm text-[#2a241e] leading-relaxed pt-0.5">
                            {m.description}
                          </p>
                          {m.note && (
                            <div className="pt-1 text-[#5f5345] flex items-start gap-1.5 font-hand text-[18px] leading-snug">
                              <Feather className="w-3 h-3 shrink-0 mt-1 text-[#8a6a38]" />
                              <span>{m.note}</span>
                            </div>
                          )}
                          {m.principalId && (
                            <button
                              type="button"
                              onClick={() =>
                                onSelectPrincipal('main-characters', m.principalId!)
                              }
                              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
                              style={{ color: h.primaryColor }}
                            >
                              <span>상세 프로필</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {group.houseNote && (
                  <div className="pt-1 text-[#5b4d3f] flex items-center gap-1.5 font-hand text-[19px] leading-snug">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8a6a38] shrink-0" />
                    <span>Grey · {group.houseNote}</span>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* NPC 4-Slot Lightbox Modal */}
      {lightboxNpc &&
        typeof document !== 'undefined' &&
        createPortal(
          (() => {
            const { npc, house, houseKey } = lightboxNpc;
            const slots = getCharacterGallerySlots(npc.id, npc.image);
            const slotIdx = getNpcSlot(npc.id);
            const currentUrl = slots[slotIdx] || '';

            return (
              <div
                className="fixed inset-0 z-50 bg-[#15110d]/85 backdrop-blur-xs flex items-center justify-center p-4"
                onClick={() => setLightboxNpc(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`${npc.name} 초상화 갤러리`}
              >
                <div
                  className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border-2 bg-[#fbf7ee] p-4 sm:p-5 space-y-4 shadow-2xl"
                  style={{ borderColor: house.accentColor }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-code text-[11px] text-[#7a6b58]">
                        0{slotIdx + 1} / 04 · {SLOT_CAPTIONS[slotIdx]}
                      </div>
                      <h4
                        className="font-story text-xl sm:text-2xl font-bold truncate"
                        style={{ color: house.primaryColor }}
                      >
                        {npc.name}
                      </h4>
                      <p className="text-xs text-[#5d4e3d]">{npc.meta}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxNpc(null)}
                      className="p-1.5 rounded-lg border border-[#d8cab0] bg-white/80 hover:bg-[#efe3cb] text-[#2a241e] transition-colors cursor-pointer"
                      aria-label="닫기"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="relative flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setNpcSlot(npc.id, slotIdx - 1)}
                      className="absolute left-2 z-20 p-2 rounded-full bg-black/55 hover:bg-black/75 text-[#fbf7ee] transition-colors cursor-pointer"
                      aria-label="이전 이미지"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <ResilientImage
                      src={currentUrl}
                      alt={`${npc.name} · ${SLOT_CAPTIONS[slotIdx]}`}
                      initial={npc.initial}
                      sublabel="PORTRAIT"
                      primaryColor={house.primaryColor}
                      accentColor={house.accentColor}
                      aspectClass="aspect-square"
                      imgClassName="object-contain"
                      className="w-full max-w-[340px] rounded-xl border border-black/15"
                      fallbackNode={
                        <div className="flex flex-col items-center justify-center gap-2 p-4">
                          <PixelCharacterSprite
                            characterId={npc.id}
                            house={houseKey}
                            slotIndex={slotIdx}
                            className="w-44 h-44 sm:w-52 sm:h-52 drop-shadow-lg"
                          />
                          <span className="font-code text-[11px] tracking-[0.16em] text-amber-100/80 uppercase">
                            DOT SPRITE · 0{slotIdx + 1}
                          </span>
                        </div>
                      }
                    />

                    <button
                      type="button"
                      onClick={() => setNpcSlot(npc.id, slotIdx + 1)}
                      className="absolute right-2 z-20 p-2 rounded-full bg-black/55 hover:bg-black/75 text-[#fbf7ee] transition-colors cursor-pointer"
                      aria-label="다음 이미지"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-2" role="group" aria-label="4장 썸네일 선택">
                    {slots.map((url, idx) => {
                      const active = idx === slotIdx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setNpcSlot(npc.id, idx)}
                          aria-pressed={active}
                          aria-label={SLOT_CAPTIONS[idx]}
                          className={`relative rounded-lg overflow-hidden border transition-all cursor-pointer ${
                            active
                              ? 'ring-2 ring-offset-1 ring-offset-[#fbf7ee]'
                              : 'border-[#d8cab0] opacity-75 hover:opacity-100'
                          }`}
                          style={
                            active
                              ? ({
                                  borderColor: house.primaryColor,
                                  '--tw-ring-color': house.primaryColor,
                                } as CSSProperties)
                              : undefined
                          }
                        >
                          <ResilientImage
                            src={url}
                            alt={`${npc.name} 슬롯 ${idx + 1}`}
                            initial={npc.initial}
                            primaryColor={house.primaryColor}
                            accentColor={house.accentColor}
                            aspectClass="aspect-square"
                            imgClassName="object-cover object-top"
                            fallbackNode={
                              <PixelCharacterSprite
                                characterId={npc.id}
                                house={houseKey}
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

                  <p className="text-xs sm:text-sm text-[#2a241e] leading-relaxed">
                    {npc.description}
                  </p>
                </div>
              </div>
            );
          })(),
          document.body
        )}
    </div>
  );
}
