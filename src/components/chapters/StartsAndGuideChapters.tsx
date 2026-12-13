import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Feather,
  Gamepad2,
  Info,
  Lock,
  Skull,
  Sparkles,
} from 'lucide-react';
import {
  ORIGINAL_BOOKMARKS,
  type ChapterId,
  type GuideTab,
} from '../../data/lore';
import { ChapterHeader, GreyNote } from './ChapterShared';
import { CommandGuideSection } from './CommandGuideSection';

interface StartsChapterProps {
  onNavigate: (chapter: ChapterId) => void;
}

export function StartsChapter({ onNavigate }: StartsChapterProps) {
  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="08 / THE ORIGINAL & YOUR FIRST PAGE"
        title="THE FIRST PAGE"
        subtitle="원작 소설 · 책갈피와 시작 요약"
        icon={<BookOpen className="w-3.5 h-3.5" />}
      />

      {/* Original Novel Card */}
      <div className="rounded-2xl border border-[#d8cab0] bg-white/75 p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center">
        <div className="w-32 h-44 shrink-0 rounded-md border-4 border-double border-[#baaa7a] bg-[#3f4f42] text-[#eadbb8] flex flex-col justify-between items-center p-3 text-center shadow-md">
          <span className="text-xl text-[#d6c394]">❦</span>
          <span className="font-story text-sm font-bold leading-snug">
            황태자의
            <br />
            눈부신 봄
          </span>
          <span className="font-code text-[9px] tracking-widest opacity-80">
            180 CHAPTERS
          </span>
        </div>

        <div className="space-y-2 text-sm leading-relaxed text-[#2a241e]">
          <div className="font-semibold text-[#5b4326]">《황태자의 눈부신 봄》</div>
          <p>
            몰락한 남작가의 영애 엘리나와 아르덴 제국의 황태자 루시안. 신분과 정치적 장벽을 넘어 사랑을 완성해 가는 정통 로맨스 판타지 소설. 북부대공 카이제르 역시 원작에 등장한다.
          </p>
          <p className="text-xs text-[#6b5e4f]">
            원작을 완독한 존재는 그레이뿐입니다.
          </p>
        </div>
      </div>

      <GreyNote label="Grey · in the margin">
        <p>180화나 썼으면서 악역한테는 40화만 줬어. 인심 한번 고약하네.</p>
      </GreyNote>

      {/* Original Bookmarks Timeline (Primary Focus) */}
      <div className="space-y-3 pt-1">
        <div>
          <h3 className="font-story text-2xl font-bold text-[#2a241e]">
            BOOKMARKS IN THE ORIGINAL
          </h3>
          <p className="text-xs sm:text-sm text-[#6b5e4f] mt-0.5">
            그레이의 원작 책갈피 · 주요 챕터 미리보기 (아래 회차는 확정된 미래가 아닙니다)
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {ORIGINAL_BOOKMARKS.map((bm) => {
            const isSealed = bm.variant === 'sealed';
            const isFinal = bm.variant === 'final';
            return (
              <div
                key={bm.range}
                className={`rounded-xl border p-4 flex gap-3.5 items-start ${
                  isFinal
                    ? 'bg-[#faeeec] border-[#d6ada7]'
                    : isSealed
                    ? 'bg-[#ebe2ce]/70 border-dashed border-[#bfa982]'
                    : 'bg-white/70 border-[#d8cab0]'
                }`}
              >
                <div
                  className={`w-16 shrink-0 text-center py-1.5 rounded-lg border ${
                    isFinal
                      ? 'bg-[#8f3d35] text-white border-[#8f3d35]'
                      : isSealed
                      ? 'bg-[#dfd3bb] text-[#6b5e4f] border-[#c4b495]'
                      : 'bg-[#f4ebd6] text-[#8a6a38] border-[#d8cab0]'
                  }`}
                >
                  <div className="text-[9px] font-code tracking-wider uppercase opacity-80">
                    CH.
                  </div>
                  <div className="font-story text-base font-bold leading-tight">
                    {bm.range}
                  </div>
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[#2a241e]">
                    {isSealed && <Lock className="w-3.5 h-3.5 text-[#7a7062]" />}
                    {isFinal && <Skull className="w-3.5 h-3.5 text-[#8f3d35]" />}
                    <span className={isFinal ? 'text-[#8f3d35]' : ''}>
                      {bm.title}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5b4e40] leading-relaxed">
                    {bm.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Concise Starting Configurations Summary (Detail lives in 02 Role) */}
      <div className="space-y-3 pt-2">
        <div className="text-xs font-code tracking-wider uppercase text-[#8a6a38] font-semibold">
          YOUR FIRST PAGE · CHOOSE YOUR STORY
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <article className="rounded-2xl border border-[#c9b489] bg-[#fffaf0] p-5 space-y-3 flex flex-col">
            <div className="text-[11px] font-code tracking-wider text-[#8a6a38] font-semibold">
              01 · CHAPTER 01 — WRONG BOOK
            </div>
            <h3 className="font-story text-lg font-bold text-[#3f2f1f]">
              1화 · 악녀님, 당첨입니다.
            </h3>
            <div className="text-xs text-[#6b5e4f] py-1.5 border-y border-[#e3d7bf]">
              황력 728.01.10(화) · 08:00 · 발렌티아 공작저 침실
            </div>
            <p className="text-xs sm:text-sm text-[#4c4237] leading-relaxed flex-1">
              낯선 침실에서 눈을 떠 40화의 운명과 함께 시작하는 기본 악녀 빙의 루트. 황태자 탄신연회 D-7, 공작저의 아침부터 자유롭게 펼쳐집니다.
            </p>
            <div className="pt-2 border-t border-[#e8dec9] space-y-2.5">
              <div className="text-[#5b4d3f] flex items-start gap-1.5 font-hand text-[18px] leading-snug">
                <Feather className="w-3.5 h-3.5 shrink-0 mt-1 text-[#8a6a38]" />
                <span>짜잔! 축하합니다, 독자님. 로맨스 판타지 소설에 당첨되셨습니다. 환불은 안 되고.</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('role')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#8a6a38] hover:text-[#5b4326] hover:underline cursor-pointer"
              >
                <span>02 당신의 역할에서 자세히</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          <article className="rounded-2xl border border-[#c9b489] bg-[#fffaf0] p-5 space-y-3 flex flex-col">
            <div className="text-[11px] font-code tracking-wider text-[#1e352b] font-semibold">
              02 · THE UNWRITTEN PAGE
            </div>
            <h3 className="font-story text-lg font-bold text-[#1e352b]">
              쓰지 않은 페이지 · 자유 설정
            </h3>
            <div className="text-xs text-[#6b5e4f] py-1.5 border-y border-[#e3d7bf]">
              기본 시점 728.01.10 · 유저노트 우선
            </div>
            <p className="text-xs sm:text-sm text-[#4c4237] leading-relaxed flex-1">
              원하는 성인 배역과 신분·출신·시작 시점을 직접 정하는 자유 설정 루트. 세레나는 독립 NPC로 존재하며 원작 평판이 자동 적용되지 않습니다.
            </p>
            <div className="pt-2 border-t border-[#e8dec9] space-y-2.5">
              <div className="text-[#5b4d3f] flex items-start gap-1.5 font-hand text-[18px] leading-snug">
                <Feather className="w-3.5 h-3.5 shrink-0 mt-1 text-[#1e352b]" />
                <span>배역까지 네가 고르겠다고? 좋아. 작가가 쓰지 않은 페이지를 펼쳐 보자고.</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('role')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e352b] hover:text-[#3f5e4e] hover:underline cursor-pointer"
              >
                <span>02 당신의 역할에서 자세히</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        </div>
      </div>

      <GreyNote label="Grey · in the margin">
        <p>
          책갈피는 붙여 놨어. 그렇다고 꼭 그 페이지대로 살 필요는 없잖아? 40화 다음엔 네가 쓰는 거야.
        </p>
      </GreyNote>
    </div>
  );
}

const STATUS_FIELDS = [
  {
    key: 'event',
    emoji: '⌛',
    label: '원작 사건',
    desc: '임박한 유효 원작 사건. 그레이를 인지하는 배역에만 표시하며, 원작 외 사건은 [미정], 비인지 설정은 —.',
  },
  {
    key: 'schedule',
    emoji: '📆',
    label: '일정',
    desc: '플레이어가 실제로 알고 있는 확정 일정. 종결·취소 시 갱신.',
  },
  {
    key: 'rep',
    emoji: '🥀',
    label: '평판',
    desc: '플레이어의 사회적 평판. 악녀 빙의 초기 10, 자유 설정은 실제 신분과 관계를 기준으로 산정.',
  },
  {
    key: 'politics',
    emoji: '⚖️',
    label: '정세',
    desc: '아르덴 황실과 발렌티아 공작가의 정치적 관계. 기본 45, 시작 시점에 따라 변화. 개인 애정과 별개.',
  },
  {
    key: 'rel',
    emoji: '👥',
    label: '관계',
    desc: '현재 장면 인물 1~2명, 감정 이모지 1개와 실제 관계. 인물이 없으면 "—"로 표시.',
  },
  {
    key: 'thought',
    emoji: '💭',
    label: '속마음',
    desc: '각 👥 인물 아래 속마음 1줄(기호 없음). 인물이 없으면 "—"로 표시.',
  },
] as const;

type StatusSymbolKey = 'header' | (typeof STATUS_FIELDS)[number]['key'];

const STATUS_TOOLTIPS: Record<StatusSymbolKey, { title: string; desc: string }> = {
  header: {
    title: '＃ 장면 헤더',
    desc: '현재 장면의 턴 번호 · 날짜 · 시각 · 날씨 · 장소 · 진행 모드를 한 줄로 표시합니다.',
  },
  event: {
    title: '⌛ 원작 사건',
    desc: STATUS_FIELDS[0].desc,
  },
  schedule: {
    title: '📆 일정',
    desc: STATUS_FIELDS[1].desc,
  },
  rep: {
    title: '🥀 평판',
    desc: STATUS_FIELDS[2].desc,
  },
  politics: {
    title: '⚖️ 정세',
    desc: STATUS_FIELDS[3].desc,
  },
  rel: {
    title: '👥 관계',
    desc: STATUS_FIELDS[4].desc,
  },
  thought: {
    title: '💭 속마음',
    desc: STATUS_FIELDS[5].desc,
  },
};

function StatusSymbolTrigger({
  symbol,
  fieldKey,
  activeKey,
  onHover,
  onToggle,
}: {
  symbol: string;
  fieldKey: StatusSymbolKey;
  activeKey: StatusSymbolKey | null;
  onHover: (key: StatusSymbolKey | null) => void;
  onToggle: (key: StatusSymbolKey) => void;
}) {
  const isOpen = activeKey === fieldKey;
  const info = STATUS_TOOLTIPS[fieldKey];

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => onHover(fieldKey)}
      onMouseLeave={() => onHover(null)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle(fieldKey);
        }}
        aria-expanded={isOpen}
        aria-label={`${info.title} 설명 보기`}
        className={`inline rounded px-0.5 transition-colors cursor-pointer underline decoration-dotted underline-offset-4 ${
          isOpen
            ? 'bg-[#c9a96e]/30 text-[#fff6df] decoration-[#e2c675]'
            : 'decoration-[#9b9682] hover:bg-[#c9a96e]/20'
        }`}
      >
        {symbol}
      </button>
      {isOpen && (
        <span
          role="tooltip"
          onClick={(e) => e.stopPropagation()}
          className="absolute left-0 top-full mt-1.5 z-30 w-60 sm:w-72 rounded-lg border border-[#c9a96e]/80 bg-[#1f211f] text-[#f3ead8] px-3 py-2 text-left shadow-xl whitespace-normal leading-relaxed pointer-events-auto"
        >
          <span className="block text-[11px] font-semibold text-[#e2c675] mb-0.5">
            {info.title}
          </span>
          <span className="block text-[11px] sm:text-xs font-normal text-[#ede4d2]">
            {info.desc}
          </span>
        </span>
      )}
    </span>
  );
}

const SCENE_MODES = [
  { badge: '⬜️', name: '일상', desc: '생활 · 대화', color: 'bg-white border-[#d8cab0] text-[#2a241e]' },
  { badge: '⬛️', name: '사건', desc: '갈등 · 궁정정치', color: 'bg-[#2a2b28] border-[#4c4d46] text-[#f3ead8]' },
  { badge: '🟨', name: '로맨스', desc: '데이트 · 감정교류', color: 'bg-[#fdf4d7] border-[#e2c675] text-[#6d4f16]' },
  { badge: '🟥', name: '성인 로맨스', desc: '해당 버전·상황에 한함', color: 'bg-[#faeeec] border-[#d8a7a1] text-[#832b24]' },
];

const PLAY_TIPS = [
  '원작 40화는 채팅 40턴을 의미하지 않습니다.',
  '원작과 다른 행동으로 사건을 변경하거나 회피할 수 있습니다.',
  '악녀 빙의에서는 과거 행적 때문에 친절도 의심받을 수 있습니다. 자유 설정에는 악녀의 평판이 자동 적용되지 않습니다.',
  '애정, 신뢰, 평판과 정치 관계는 각각 독립적으로 변화합니다.',
  '루시안, 카이제르, 레온 등 누구와도 연애하지 않아도 이야기는 진행됩니다.',
  '그레이를 인지하는 배역은 직접 질문하여 세계관과 원작에 관한 힌트를 얻을 수 있습니다.',
  '40화에서 살아남더라도 이야기는 계속됩니다.',
  '편지, 통신석, 전서조는 전달 속도와 보안이 다릅니다. 전서조의 독립적인 행동이 간헐적으로 새 사건을 만들 수 있습니다.',
  '그레이는 키스·고백·성인 장면에서는 논평을 멈추고 장면에 집중합니다.',
];

const GUIDE_TABS: { id: GuideTab; label: string }[] = [
  { id: 'status', label: '상태창 읽기' },
  { id: 'commands', label: '단축어 사용법' },
  { id: 'tips', label: '진행·팁' },
];

interface GuideChapterProps {
  activeTab: GuideTab;
  onSelectTab: (tab: GuideTab) => void;
  onNavigate: (chapter: ChapterId) => void;
}

export function GuideChapter({
  activeTab,
  onSelectTab,
  onNavigate,
}: GuideChapterProps) {
  const [selectedMode, setSelectedMode] = useState(0);
  const [hoveredTip, setHoveredTip] = useState<StatusSymbolKey | null>(null);
  const [pinnedTip, setPinnedTip] = useState<StatusSymbolKey | null>(null);
  const tabAnchorRef = useRef<HTMLDivElement | null>(null);

  const activeTooltip = pinnedTip ?? hoveredTip;

  useEffect(() => {
    if (!pinnedTip) return;
    const handleOutside = () => setPinnedTip(null);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPinnedTip(null);
    };
    window.addEventListener('click', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('click', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [pinnedTip]);

  const handleTabClick = (tab: GuideTab) => {
    onSelectTab(tab);
    setPinnedTip(null);
    setHoveredTip(null);
    requestAnimationFrame(() => {
      tabAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleToggleSymbol = (key: StatusSymbolKey) => {
    setPinnedTip((prev) => (prev === key ? null : key));
  };

  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="09 / READER'S GUIDE"
        title="HOW TO READ"
        subtitle="플레이 가이드 · 상태창과 사건 진행"
        icon={<Gamepad2 className="w-3.5 h-3.5" />}
      />

      {/* Scroll Anchor & Sticky 3-Tab Navigation */}
      <div ref={tabAnchorRef} className="scroll-mt-16" />
      <div className="sticky top-[56px] z-20 -mx-2 px-2 py-2.5 bg-[#faf4e8]/95 backdrop-blur-sm border-y border-[#dfd2ba]">
        <div
          role="tablist"
          aria-label="플레이 가이드 탭"
          className="grid grid-cols-3 gap-1.5"
        >
          {GUIDE_TABS.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabClick(t.id)}
                className={`py-2 px-2 sm:px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer border text-center ${
                  isActive
                    ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e] shadow-sm'
                    : 'bg-white/75 text-[#5b4e40] border-[#d8cab0] hover:bg-[#f1e6d2]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 상태창 읽기 */}
      {activeTab === 'status' && (
        <section className="space-y-3.5 animate-page-in">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-sm text-[#2a241e] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#9a7b46]" />
              <span>상태창 읽는 법 · STATUS</span>
            </h3>
            <span className="text-[11px] text-[#7a6b58]">
              기호(＃·⌛·📆·🥀·⚖️·👥·💭)에 마우스를 올리거나 눌러 보세요
            </span>
          </div>

          {/* Exact In-Play Status Window Format with Interactive Symbol Tooltips */}
          <div className="bg-[#333633] border border-[#8b8d7e] text-[#f0eadf] px-3.5 py-4 shadow-sm">
            <div className="text-[11px] sm:text-xs text-[#d1c7b3] pb-2.5 mb-2.5 border-b border-[#62675a] break-words">
              【
              <StatusSymbolTrigger
                symbol="＃"
                fieldKey="header"
                activeKey={activeTooltip}
                onHover={setHoveredTip}
                onToggle={handleToggleSymbol}
              />
              0｜728.01.10(화)｜08:00｜☀️ -3℃/45%｜공작저 침실｜⬜️】
            </div>
            <div className="font-ui text-[12px] sm:text-[13px] leading-[1.9] text-[#f0eadf] space-y-0.5">
              <div>
                <StatusSymbolTrigger
                  symbol="⌛"
                  fieldKey="event"
                  activeKey={activeTooltip}
                  onHover={setHoveredTip}
                  onToggle={handleToggleSymbol}
                />{' '}
                [1~5화]건국제 준비
              </div>
              <div>
                <StatusSymbolTrigger
                  symbol="📆"
                  fieldKey="schedule"
                  activeKey={activeTooltip}
                  onHover={setHoveredTip}
                  onToggle={handleToggleSymbol}
                />{' '}
                08:00 가족 아침식사
              </div>
              <div>
                <StatusSymbolTrigger
                  symbol="🥀"
                  fieldKey="rep"
                  activeKey={activeTooltip}
                  onHover={setHoveredTip}
                  onToggle={handleToggleSymbol}
                />
                평판10｜
                <StatusSymbolTrigger
                  symbol="⚖️"
                  fieldKey="politics"
                  activeKey={activeTooltip}
                  onHover={setHoveredTip}
                  onToggle={handleToggleSymbol}
                />
                정세45
              </div>
              <div>
                <StatusSymbolTrigger
                  symbol="👥"
                  fieldKey="rel"
                  activeKey={activeTooltip}
                  onHover={setHoveredTip}
                  onToggle={handleToggleSymbol}
                />{' '}
                밀라｜😰·전속 하녀
              </div>
              <div>
                <StatusSymbolTrigger
                  symbol="💭"
                  fieldKey="thought"
                  activeKey={activeTooltip}
                  onHover={setHoveredTip}
                  onToggle={handleToggleSymbol}
                />{' '}
                오늘은 무사해야 할 텐데
              </div>
            </div>
          </div>

          <p className="text-xs text-[#6b5e4f]">
            기본 악녀 빙의의 첫 장면을 예시로 구성했습니다. 실제 관계와 속마음은 장면에 따라 달라지며, 등장인물이 없으면 &quot;—&quot;로 표시됩니다.
          </p>

          {/* Full 6-Item Legend */}
          <div className="rounded-xl border border-[#d8cab0] bg-white/75 divide-y divide-dotted divide-[#d8cab0]">
            {STATUS_FIELDS.map((f) => (
              <div
                key={f.key}
                className="px-4 py-2.5 grid sm:grid-cols-[110px_minmax(0,1fr)] gap-1.5 sm:gap-3 text-xs sm:text-sm items-baseline"
              >
                <div className="font-semibold text-[#5b4326] shrink-0">
                  {f.emoji} {f.label}
                </div>
                <div className="text-[#2a241e] leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#6b5e4f] bg-[#f3ead7]/65 border border-[#e0d4bc] rounded-lg px-3.5 py-2.5">
            왕관·늑대 전용 애정/신뢰/의심 수치는 더 이상 상태창에 표시되지 않습니다. 인물의 감정은 관계와 실제 행동을 통해 드러납니다.
          </p>
        </section>
      )}

      {/* TAB 2: 단축어 사용법 */}
      {activeTab === 'commands' && (
        <div className="animate-page-in">
          <CommandGuideSection onNavigate={onNavigate} />
        </div>
      )}

      {/* TAB 3: 진행·팁 */}
      {activeTab === 'tips' && (
        <div className="space-y-6 animate-page-in">
          {/* Interactive Scene Modes */}
          <section className="space-y-3">
            <h3 className="font-semibold text-sm text-[#2a241e] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#9a7b46]" />
              <span>진행 모드 · SCENE MODES</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SCENE_MODES.map((m, idx) => {
                const active = selectedMode === idx;
                return (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => setSelectedMode(idx)}
                    className={`p-3.5 rounded-xl border text-center transition-all cursor-pointer ${
                      m.color
                    } ${active ? 'ring-2 ring-[#9a7b46] ring-offset-2' : 'opacity-90 hover:opacity-100'}`}
                  >
                    <div className="text-lg">{m.badge}</div>
                    <div className="font-semibold text-sm mt-1">{m.name}</div>
                    <div className="text-[11px] opacity-80 mt-0.5">{m.desc}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Play Tips */}
          <section className="rounded-xl border border-[#d8cab0] bg-white/75 p-5 space-y-3">
            <h3 className="font-semibold text-sm text-[#2a241e] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1e352b]" />
              <span>플레이 특징 및 팁 · TIPS</span>
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#2a241e]">
              {PLAY_TIPS.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 leading-relaxed">
                  <span className="font-code text-[11px] text-[#9a7b46] font-semibold mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Creator's Note */}
          <section className="rounded-xl border border-[#d8cab0] bg-[#f8f1e3]/80 p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-semibold text-sm text-[#5b4326]">
              <Info className="w-4 h-4 text-[#9a7b46]" />
              <span>제작자 안내 · CREATOR&apos;S NOTE</span>
            </div>
            <div className="text-xs sm:text-sm text-[#4c4237] space-y-1.5 leading-relaxed">
              <p>
                후회, 착각, 냉대, 사망 위협 및 궁정 갈등 등 내상 요소가 있습니다. 원작의 핵심 비밀은 플레이를 통해 확인해 주세요.
              </p>
              <p>
                루시안과 카이제르의 감정은 대화와 경험에 따라 점진적으로 변합니다. 레온의 기존 짝사랑은 발렌티아 공녀를 향하며, 자유 설정에서 플레이어에게 자동 이전되지 않습니다. 그레이는 별도의 공략 캐릭터가 아닙니다.
              </p>
              <p>
                유저노트에는 원하는 이름, 성인 나이, 외형과 배경을 적는 것을 권장합니다.
              </p>
            </div>
          </section>

          {/* Colophon */}
          <footer className="rounded-2xl border-2 border-double border-[#bfa982] bg-[#fbf6ea] p-6 text-center space-y-3">
            <div className="text-xl text-[#9a7b46]">❦</div>
            <h2 className="font-story text-3xl font-bold text-[#2a241e]">
              CHAPTER 41?
            </h2>
            <p className="text-sm text-[#5b4e40]">
              정해진 결말은 40화.
              <br />
              그다음 이야기는 당신의 몫입니다.
            </p>
            <div className="max-w-md mx-auto text-left">
              <GreyNote label="GREY'S LAST NOTE">
                <p>40화? 아, 재미없어. 우리 41화까지 가볼까?</p>
              </GreyNote>
            </div>
            <div className="font-story text-xs tracking-[0.18em] text-[#9a7b46] font-semibold pt-2">
              THE END IS YOURS TO WRITE.
            </div>
          </footer>

          <GreyNote label="Grey · in the margin">
            <p>
              참고로 누군가 널 좋아한다고 세상 모든 문제가 해결되는 건 아니야. 장르를 잘 확인해.
            </p>
          </GreyNote>
        </div>
      )}
    </div>
  );
}
