import { useState } from 'react';
import {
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
import { ORIGINAL_BOOKMARKS } from '../../data/lore';
import { ChapterHeader, GreyNote } from './ChapterShared';

export function StartsChapter() {
  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="08 / THE ORIGINAL & YOUR FIRST PAGE"
        title="THE FIRST PAGE"
        subtitle="원작 소설 · 두 가지 시작 설정"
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

      {/* Two Starting Configurations */}
      <div className="space-y-3">
        <div className="text-xs font-code tracking-wider uppercase text-[#8a6a38] font-semibold">
          YOUR FIRST PAGE · CHOOSE YOUR STORY
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <article className="rounded-2xl border-2 border-[#c9b489] bg-[#fffaf0] p-5 space-y-3 flex flex-col">
            <div className="text-[11px] font-code tracking-wider text-[#8a6a38] font-semibold">
              01 · CHAPTER 01 — WRONG BOOK
            </div>
            <h3 className="font-story text-xl font-bold text-[#3f2f1f]">
              1화 · 악녀님, 당첨입니다.
            </h3>
            <div className="text-xs text-[#6b5e4f] py-2 border-y border-[#e3d7bf]">
              황력 728.01.10(화) · 08:00 · 발렌티아 공작저 침실
            </div>
            <p className="text-sm text-[#2a241e] leading-relaxed">
              낯선 침실에서 눈을 뜬 당신. 정체불명의 내레이터 그레이가 원작과 40화의 운명을 알려 준다. 루루는 쪽지를 잃어버리고 은제 티스푼을 물고 돌아온다. 밀라는 가족의 아침 식사와 황태자에게 보냈던 반송 서신을 알린다.
            </p>
            <p className="text-sm text-[#4c4237] leading-relaxed flex-1">
              황태자 탄신연회까지 7일. 건국제 준비가 진행되는 가운데 가족, 저택, 재산과 평판을 파악하며 자유롭게 세계에 적응할 수 있다.
            </p>
            <div className="pt-2 text-[#5b4d3f] flex items-start gap-1.5 border-t border-[#e8dec9] font-hand text-[19px] leading-snug">
              <Feather className="w-3.5 h-3.5 shrink-0 mt-1 text-[#8a6a38]" />
              <span>짜잔! 축하합니다, 독자님. 로맨스 판타지 소설에 당첨되셨습니다. 환불은 안 되고.</span>
            </div>
          </article>

          <article className="rounded-2xl border-2 border-[#c9b489] bg-[#fffaf0] p-5 space-y-3 flex flex-col">
            <div className="text-[11px] font-code tracking-wider text-[#1e352b] font-semibold">
              02 · THE UNWRITTEN PAGE
            </div>
            <h3 className="font-story text-xl font-bold text-[#1e352b]">
              쓰지 않은 페이지 · 자유 설정
            </h3>
            <div className="text-xs text-[#6b5e4f] py-2 border-y border-[#e3d7bf]">
              기본 시점 728.01.10 · 유저노트 우선
            </div>
            <p className="text-sm text-[#2a241e] leading-relaxed">
              귀족, 기사, 평민, 외국인, 기존 인물 등 원하는 성인 배역으로 시작할 수 있습니다. 빙의 여부, 원작과 그레이 인지 여부, 출신, 관계와 시작 장소도 자유롭게 설정하세요.
            </p>
            <p className="text-sm text-[#4c4237] leading-relaxed flex-1">
              세레나 발렌티아는 독립 인물로 존재합니다. 원작의 관계와 평판은 그 인물에게 속하며 당신에게 자동 적용되지 않습니다.
            </p>
            <div className="pt-2 text-[#5b4d3f] flex items-start gap-1.5 border-t border-[#e8dec9] font-hand text-[19px] leading-snug">
              <Feather className="w-3.5 h-3.5 shrink-0 mt-1 text-[#1e352b]" />
              <span>배역까지 네가 고르겠다고? 좋아. 작가가 쓰지 않은 페이지를 펼쳐 보자고.</span>
            </div>
          </article>
        </div>
      </div>

      {/* Original Bookmarks Timeline */}
      <div className="space-y-3 pt-2">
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
    desc: '현재 장면 인물 1~2명의 관계. 가족·우정·동맹·신뢰·경계·애정 등 실제 교류에 따라 갱신.',
  },
  {
    key: 'thought',
    emoji: '💭',
    label: '속마음',
    desc: '현재 장면 인물 1명의 독자용 속마음. 캐릭터가 이를 알게 되는 것은 아니며 핵심 비밀을 노출하지 않는다.',
  },
];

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
  '그레이는 로맨스가 깊어지면 직접 논평을 멈추고 서정적인 서술로 전환합니다.',
];

export function GuideChapter() {
  const [selectedMode, setSelectedMode] = useState(0);

  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="09 / READER'S GUIDE"
        title="HOW TO READ"
        subtitle="플레이 가이드 · 상태창과 사건 진행"
        icon={<Gamepad2 className="w-3.5 h-3.5" />}
      />

      {/* Authentic In-Play Status Window */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-[#2a241e] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#9a7b46]" />
            <span>상태창 읽는 법 · STATUS</span>
          </h3>
        </div>

        {/* Exact In-Play Status Window Format */}
        <div className="bg-[#333633] border border-[#8b8d7e] text-[#f0eadf] px-3.5 py-4 shadow-sm">
          <div className="text-[11px] sm:text-xs text-[#d1c7b3] pb-2.5 mb-2.5 border-b border-[#62675a] break-words">
            【＃0｜728.01.10(화)｜08:00｜☀️-3℃/45%｜공작저 침실｜⬜️】
          </div>
          <pre className="whitespace-pre-wrap m-0 font-ui text-[12px] sm:text-[13px] leading-[1.9] text-[#f0eadf]">
{`⌛ [1화]건국제준비
📆 08:00 가족식사
🥀평판10｜⚖️정세45
👥 밀라｜경계
💭 ❛오늘은 무사했으면.❜`}
          </pre>
        </div>

        <p className="text-xs text-[#6b5e4f]">
          기본 악녀 빙의의 첫 장면을 예시로 구성했습니다. 실제 관계와 속마음은 장면에 따라 달라지며, 등장인물이 없으면 해당 줄은 생략됩니다.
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
  );
}
