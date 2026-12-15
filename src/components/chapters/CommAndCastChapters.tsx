import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Bird,
  ChevronLeft,
  ChevronRight,
  Feather,
  Gem,
  HelpCircle,
  Info,
  Mail,
  ShieldCheck,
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
  type CharactersTab,
  type HouseKey,
} from '../../data/lore';
import { NPC_CODEX_GROUPS, type NpcCodexEntry } from '../../data/npcCodex';
import { HeraldicCrest } from '../HeraldicCrest';
import { PixelCharacterSprite } from '../PixelCharacterSprite';
import { ResilientImage } from '../ResilientImage';
import { ChapterHeader, GreyNote } from './ChapterShared';
import { RelationshipMapView } from './RelationshipMapView';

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
  activeTab: CharactersTab;
  onSelectTab: (tab: CharactersTab) => void;
  onSelectPrincipal: (chapter: ChapterId, cast: CastId) => void;
}

const CODEX_BY_ID: Record<string, NpcCodexEntry> = Object.fromEntries(
  NPC_CODEX_GROUPS.flatMap((g) => g.members.map((m) => [m.id, m]))
);

function PrincessSilhouette() {
  return (
    <div className="w-full h-full flex items-center justify-center text-[#f0dfc0]/90 bg-gradient-to-b from-[#253f5e] to-[#132133]">
      <HelpCircle className="w-8 h-8 stroke-[1.6]" />
    </div>
  );
}

export function CharactersChapter({
  activeTab,
  onSelectTab,
  onSelectPrincipal,
}: CharactersChapterProps) {
  const [filterHouse, setFilterHouse] = useState<'all' | HouseKey>('all');
  const [activeModal, setActiveModal] = useState<{
    groupHouse: HouseKey;
    npcId: string;
  } | null>(null);
  const [modalSlot, setModalSlot] = useState(0);

  const totalCount = useMemo(
    () => HOUSE_NPCS.reduce((sum, g) => sum + g.members.length, 0),
    []
  );

  const visibleGroups =
    filterHouse === 'all'
      ? HOUSE_NPCS
      : HOUSE_NPCS.filter((g) => g.house === filterHouse);

  const openNpcModal = (groupHouse: HouseKey, npcId: string) => {
    if (npcId === 'npc-princesses') return;
    setActiveModal({ groupHouse, npcId });
    setModalSlot(0);
  };

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      } else if (e.key === 'ArrowLeft') {
        setModalSlot((s) => (s + 3) % 4);
      } else if (e.key === 'ArrowRight') {
        setModalSlot((s) => (s + 1) % 4);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal]);

  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="07 / DRAMATIS PERSONAE"
        title="CHARACTERS"
        subtitle="주요 등장인물 · 가문별 인물록 및 인물 관계도"
        icon={<Users className="w-3.5 h-3.5" />}
      />

      {/* Chapter Sub-Tabs: [인물 목록] [관계도] */}
      <div
        role="tablist"
        aria-label="등장인물 보기 전환"
        className="grid grid-cols-2 gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'list'}
          onClick={() => onSelectTab('list')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
            activeTab === 'list'
              ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e] shadow-sm'
              : 'bg-white/75 text-[#5b4e40] border-[#d8cab0] hover:bg-[#f1e6d2]'
          }`}
        >
          인물 목록
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'map'}
          onClick={() => onSelectTab('map')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
            activeTab === 'map'
              ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e] shadow-sm'
              : 'bg-white/75 text-[#5b4e40] border-[#d8cab0] hover:bg-[#f1e6d2]'
          }`}
        >
          관계도
        </button>
      </div>

      {activeTab === 'map' ? (
        <RelationshipMapView
          onSelectPrincipal={onSelectPrincipal}
          onOpenNpcModal={openNpcModal}
        />
      ) : (
        <div className="space-y-6 animate-page-in">
          {/* Common Notice Line */}
          <div className="rounded-xl border border-[#d8cab0] bg-[#faf4e8] px-4 py-3 flex items-start gap-2 text-xs sm:text-sm text-[#4c4237] leading-relaxed">
            <Info className="w-4 h-4 text-[#8a6a38] shrink-0 mt-0.5" />
            <p>인물의 외형·성격·말투는 고정이며, 관계가 변해도 인격은 바뀌지 않습니다.</p>
          </div>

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
          전체 가문 ({totalCount}인)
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
                    const primaryUrl = slots[0] || '';
                    const isPrincesses = m.id === 'npc-princesses';

                    const handleCardClick = () => {
                      if (m.principalId) {
                        onSelectPrincipal('main-characters', m.principalId);
                      } else {
                        openNpcModal(group.house, m.id);
                      }
                    };

                    const cardBody = (
                      <>
                        <div className="w-16 sm:w-20 shrink-0 rounded-lg overflow-hidden border border-black/10">
                          <ResilientImage
                            src={primaryUrl}
                            alt={m.name}
                            initial={m.initial}
                            sublabel="PORTRAIT"
                            primaryColor={h.primaryColor}
                            accentColor={h.accentColor}
                            aspectClass="aspect-square"
                            imgClassName="object-cover object-top"
                            fallbackNode={
                              isPrincesses ? (
                                <PrincessSilhouette />
                              ) : (
                                <PixelCharacterSprite
                                  characterId={m.id}
                                  house={group.house}
                                  slotIndex={0}
                                  className="w-14 h-14 sm:w-18 sm:h-18"
                                />
                              )
                            }
                          />
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4
                              className="font-bold text-sm sm:text-base truncate flex items-center gap-1.5"
                              style={{ color: h.primaryColor }}
                            >
                              <span className="truncate">{m.name}</span>
                              {m.principalId && (
                                <span
                                  aria-label="주역 인물"
                                  title="주역 인물 · 상세 프로필로 이동"
                                  className="text-[#c9a259] text-sm leading-none shrink-0"
                                >
                                  ✦
                                </span>
                              )}
                            </h4>
                            {!isPrincesses && (
                              <ArrowRight className="w-3.5 h-3.5 text-[#9a7b46] opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                            )}
                          </div>
                          <div className="text-[11px] text-[#6b5e4f] leading-snug">
                            {m.meta}
                          </div>
                          <p
                            className={`text-xs sm:text-sm text-[#2a241e] leading-relaxed pt-0.5 ${
                              isPrincesses ? '' : 'line-clamp-2'
                            }`}
                          >
                            {m.description}
                          </p>
                        </div>
                      </>
                    );

                    if (isPrincesses) {
                      return (
                        <div
                          key={m.id}
                          className="w-full text-left rounded-xl border border-black/10 bg-white/80 p-3.5 flex gap-3.5 items-start"
                        >
                          {cardBody}
                        </div>
                      );
                    }

                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={handleCardClick}
                        className="group w-full text-left rounded-xl border border-black/10 bg-white/80 hover:bg-white hover:border-[#9a7b46] hover:shadow-sm p-3.5 flex gap-3.5 items-start transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#9a7b46]"
                      >
                        {cardBody}
                      </button>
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
        </div>
      )}

      {/* Unified NPC Detail Modal (Full-Screen Sheet on Mobile, 2-Column on Desktop) */}
      {activeModal &&
        typeof document !== 'undefined' &&
        createPortal(
          (() => {
            const group = HOUSE_NPCS.find((g) => g.house === activeModal.groupHouse);
            if (!group) return null;
            const house = HOUSES.find((item) => item.key === group.house)!;
            const modalMembers = group.members.filter(
              (m) => !m.principalId && m.id !== 'npc-princesses'
            );
            const currentIdx = modalMembers.findIndex(
              (m) => m.id === activeModal.npcId
            );
            const npc = currentIdx >= 0 ? modalMembers[currentIdx] : null;
            if (!npc) return null;

            const codex = CODEX_BY_ID[npc.id];
            const slots = getCharacterGallerySlots(npc.id, npc.image);
            const currentUrl = slots[modalSlot] || '';

            const goPrevNpc = () => {
              if (modalMembers.length <= 1 || currentIdx < 0) return;
              const prev =
                modalMembers[(currentIdx + modalMembers.length - 1) % modalMembers.length];
              setActiveModal({ groupHouse: group.house, npcId: prev.id });
              setModalSlot(0);
            };

            const goNextNpc = () => {
              if (modalMembers.length <= 1 || currentIdx < 0) return;
              const next = modalMembers[(currentIdx + 1) % modalMembers.length];
              setActiveModal({ groupHouse: group.house, npcId: next.id });
              setModalSlot(0);
            };

            return (
              <div
                className="fixed inset-0 z-50 bg-[#15110d]/85 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
                onClick={() => setActiveModal(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`${npc.name} 상세 도감`}
              >
                <div
                  className="w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-4xl rounded-none sm:rounded-2xl border-0 sm:border-2 bg-[#fbf7ee] flex flex-col overflow-hidden shadow-2xl"
                  style={{ borderColor: house.accentColor }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Modal Header */}
                  <div
                    className="px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 text-[#fff4de] shrink-0"
                    style={{ backgroundColor: house.primaryColor }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <HeraldicCrest house={group.house} className="w-6 h-8 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[11px] font-code opacity-80 truncate">
                          {group.label}
                        </div>
                        <h3 className="font-story text-xl sm:text-2xl font-bold truncate leading-tight">
                          {npc.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {modalMembers.length > 1 && (
                        <div className="flex items-center gap-1 mr-1">
                          <button
                            type="button"
                            onClick={goPrevNpc}
                            className="inline-flex items-center gap-0.5 px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs transition-colors cursor-pointer"
                            aria-label="같은 가문 이전 인물"
                            title="이전 인물"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">이전</span>
                          </button>
                          <span className="font-code text-[11px] opacity-85 px-1">
                            {currentIdx + 1}/{modalMembers.length}
                          </span>
                          <button
                            type="button"
                            onClick={goNextNpc}
                            className="inline-flex items-center gap-0.5 px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs transition-colors cursor-pointer"
                            aria-label="같은 가문 다음 인물"
                            title="다음 인물"
                          >
                            <span className="hidden sm:inline">다음</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveModal(null)}
                        className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-[#fff4de] transition-colors cursor-pointer"
                        aria-label="닫기"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Content */}
                  <div className="flex-1 overflow-y-auto codex-scroll p-4 sm:p-6">
                    <div className="grid md:grid-cols-[290px_minmax(0,1fr)] gap-5 sm:gap-6 items-start">
                      {/* Left (Top on Mobile): Large Image + 1~4 Switcher */}
                      <div className="space-y-2.5 max-w-[320px] w-full mx-auto md:mx-0">
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setModalSlot((s) => (s + 3) % 4)}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/55 hover:bg-black/75 text-[#fbf7ee] transition-colors cursor-pointer"
                            aria-label="이전 이미지"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>

                          <ResilientImage
                            src={currentUrl}
                            alt={`${npc.name} · ${SLOT_CAPTIONS[modalSlot]}`}
                            initial={npc.initial}
                            sublabel="PORTRAIT"
                            primaryColor={house.primaryColor}
                            accentColor={house.accentColor}
                            aspectClass="aspect-square"
                            imgClassName="object-contain"
                            className="w-full rounded-xl border border-black/15"
                            fallbackNode={
                              <div className="flex flex-col items-center justify-center gap-2 p-4">
                                <PixelCharacterSprite
                                  characterId={npc.id}
                                  house={group.house}
                                  slotIndex={modalSlot}
                                  className="w-44 h-44 drop-shadow-lg"
                                />
                                <span className="font-code text-[11px] tracking-[0.16em] text-amber-100/80 uppercase">
                                  DOT SPRITE · 0{modalSlot + 1}
                                </span>
                              </div>
                            }
                          />

                          <button
                            type="button"
                            onClick={() => setModalSlot((s) => (s + 1) % 4)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/55 hover:bg-black/75 text-[#fbf7ee] transition-colors cursor-pointer"
                            aria-label="다음 이미지"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="text-center font-code text-[11px] text-[#7a6b58]">
                          0{modalSlot + 1} / 04 · {SLOT_CAPTIONS[modalSlot]}
                        </div>

                        {/* 4-Slot Thumbnail Buttons inside Modal */}
                        <div
                          className="grid grid-cols-4 gap-1.5"
                          role="group"
                          aria-label={`${npc.name} 이미지 1~4 선택`}
                        >
                          {slots.map((url, idx) => {
                            const active = idx === modalSlot;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setModalSlot(idx)}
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
                                      house={group.house}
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

                      {/* Right (Bottom on Mobile): Verbatim npcCodex.ts Data */}
                      <div className="space-y-4 min-w-0">
                        {codex?.notes ? (
                          <div className="rounded-xl border border-[#e0d4bc] bg-white/80 p-4 space-y-2.5">
                            <ul className="space-y-2 text-sm text-[#2a241e] leading-relaxed">
                              {codex.notes.map((line, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span
                                    aria-hidden="true"
                                    className="text-[#9a7b46] font-bold mt-0.5 shrink-0"
                                  >
                                    ·
                                  </span>
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : codex ? (
                          <div className="space-y-4">
                            {/* Age·Height / Role / MBTI */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              {codex.ageHeight && (
                                <div className="rounded-xl border border-[#e0d4bc] bg-white/80 px-3.5 py-2.5">
                                  <div className="text-[11px] font-semibold text-[#7a6544]">
                                    나이·키
                                  </div>
                                  <div className="text-sm font-medium text-[#2a241e] mt-0.5">
                                    {codex.ageHeight}
                                  </div>
                                </div>
                              )}
                              {codex.role && (
                                <div className="rounded-xl border border-[#e0d4bc] bg-white/80 px-3.5 py-2.5">
                                  <div className="text-[11px] font-semibold text-[#7a6544]">
                                    직책
                                  </div>
                                  <div className="text-sm font-medium text-[#2a241e] mt-0.5">
                                    {codex.role}
                                  </div>
                                </div>
                              )}
                              {codex.mbti && (
                                <div className="rounded-xl border border-[#e0d4bc] bg-white/80 px-3.5 py-2.5">
                                  <div className="text-[11px] font-semibold text-[#7a6544]">
                                    MBTI
                                  </div>
                                  <div className="text-sm font-code font-semibold text-[#2a241e] mt-0.5">
                                    {codex.mbti}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Appearance / Personality / Speech / Relations */}
                            <dl className="rounded-xl border border-[#e0d4bc] bg-white/80 divide-y divide-dotted divide-[#e0d4bc] px-4 text-xs sm:text-sm">
                              {codex.appearance && (
                                <div className="py-2.5 grid sm:grid-cols-[72px_minmax(0,1fr)] gap-1 sm:gap-2">
                                  <dt className="text-[11px] sm:text-xs font-semibold text-[#7a6544]">
                                    외형
                                  </dt>
                                  <dd className="text-[#2a241e] leading-relaxed">
                                    {codex.appearance}
                                  </dd>
                                </div>
                              )}
                              {codex.personality && (
                                <div className="py-2.5 grid sm:grid-cols-[72px_minmax(0,1fr)] gap-1 sm:gap-2">
                                  <dt className="text-[11px] sm:text-xs font-semibold text-[#7a6544]">
                                    성격
                                  </dt>
                                  <dd className="text-[#2a241e] leading-relaxed">
                                    {codex.personality}
                                  </dd>
                                </div>
                              )}
                              {codex.speech && (
                                <div className="py-2.5 grid sm:grid-cols-[72px_minmax(0,1fr)] gap-1 sm:gap-2">
                                  <dt className="text-[11px] sm:text-xs font-semibold text-[#7a6544]">
                                    말투
                                  </dt>
                                  <dd className="text-[#2a241e] leading-relaxed">
                                    {codex.speech}
                                  </dd>
                                </div>
                              )}
                              {codex.relations && (
                                <div className="py-2.5 grid sm:grid-cols-[72px_minmax(0,1fr)] gap-1 sm:gap-2">
                                  <dt className="text-[11px] sm:text-xs font-semibold text-[#7a6544]">
                                    관계
                                  </dt>
                                  <dd className="text-[#2a241e] leading-relaxed">
                                    {codex.relations}
                                  </dd>
                                </div>
                              )}
                            </dl>

                            {/* Quote Box */}
                            {codex.quote && (
                              <div className="rounded-xl bg-[#f5ecdb] border border-[#d8c49e] px-4 py-3 space-y-1">
                                <div className="text-[11px] font-semibold text-[#8a6a38]">
                                  예시 대사
                                </div>
                                <p className="text-sm sm:text-base text-[#3b2f23] leading-relaxed font-medium">
                                  {codex.quote}
                                </p>
                              </div>
                            )}
                          </div>
                        ) : (
                          <p className="text-sm text-[#2a241e] leading-relaxed">
                            {npc.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })(),
          document.body
        )}
    </div>
  );
}
