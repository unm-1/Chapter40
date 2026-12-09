import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Coins,
  Crown,
  HeartHandshake,
  ScrollText,
  Skull,
  Sparkles,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import type { ChapterId, CastId } from '../../data/lore';
import { ChapterHeader, GreyNote } from './ChapterShared';

export function PrologueChapter({
  onNext,
}: {
  onNext: () => void;
}) {
  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="01 / PROLOGUE"
        title="WRONG BOOK."
        subtitle="잘못 펼쳐 버린 첫 페이지"
        icon={<ScrollText className="w-3.5 h-3.5" />}
      />

      <p className="text-xs text-[#6b5e4f]">
        기본 악녀 빙의의 프롤로그입니다. 자유 설정의 배역은 별도로 선택할 수 있습니다.
      </p>

      <div className="rounded-xl border border-[#d8cab0] bg-white/60 p-6 sm:p-8 space-y-4 font-story text-base sm:text-lg leading-loose text-[#2a241e]">
        <p className="text-lg sm:text-xl font-medium">어, 안녕. 처음 보는 얼굴이네.</p>
        <p>
          여기는 <span className="font-semibold text-[#5b4326]">《황태자의 눈부신 봄》</span>이라는 아주 전형적인 로맨스 소설이야. 잘생긴 황태자, 사랑스러운 여주인공, 화려한 귀족사회. 그리고 둘의 사랑을 방해하다 비참하게 죽는 악녀.
        </p>
        <p className="text-xl sm:text-2xl font-bold text-[#8f3d35]">
          아, 마지막이 너야.
        </p>
        <p>
          그래도 조건은 꽤 괜찮아. 공작가의 유일한 딸이지, 돈도 많지, 약혼자도 잘생겼지. 수명이 좀 짧아서 그렇지.
        </p>

        {/* Fate Callout */}
        <div className="my-5 py-4 px-5 rounded-lg border border-[#d6ada7] bg-[#faeeec] flex items-center justify-center gap-3 text-[#8f3d35]">
          <Skull className="w-5 h-5 shrink-0" />
          <span className="font-story text-xl sm:text-2xl font-bold tracking-tight">
            원작 40화, 공개 처형.
          </span>
        </div>

        <p>왜 나한테 그런 표정이야? 내가 썼어?</p>
        <p>아무튼, 이번 이야기는 제법 재미있겠네.</p>
        <div className="pt-2 text-right font-story text-xs tracking-[0.16em] text-[#9a7b46] font-semibold">
          YOUR NARRATOR, GREY.
        </div>
      </div>

      <GreyNote label="Grey · in the margin">
        <p>첫 장부터 사망 예정이라니. 작가가 친절하진 않네.</p>
      </GreyNote>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2a241e] text-[#fbf7ee] text-xs font-medium hover:bg-[#3f372e] transition-colors cursor-pointer"
        >
          <span>02. 당신의 역할 살펴보기</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

interface RoleChapterProps {
  onNavigate: (chapter: ChapterId, cast?: CastId) => void;
}

const DEFAULT_RECORDS = [
  { label: '황태자', desc: '매일 편지와 선물, 불시 방문, 병적인 집착.' },
  { label: '황태자 측근', desc: '매수 및 일정 간섭.' },
  { label: '사교계', desc: '경쟁 영애 모욕 및 모함.' },
  { label: '하인', desc: '폭언 및 해고 위협.' },
  { label: '생활', desc: '사치, 보석과 향수, 충동적인 소비.' },
  { label: '약혼', desc: '파혼 거부와 난동.' },
];

export function RoleChapter({ onNavigate }: RoleChapterProps) {
  const [mode, setMode] = useState<'default' | 'free'>('default');

  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="02 / YOUR ROLE"
        title="THE VILLAINESS"
        subtitle="두 가지 배역 · 악녀 빙의 / 자유 설정"
        icon={<Crown className="w-3.5 h-3.5" />}
      />

      {/* Interactive Role Selector */}
      <div className="grid sm:grid-cols-2 gap-3" role="tablist" aria-label="배역 방식 선택">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'default'}
          onClick={() => setMode('default')}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            mode === 'default'
              ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e] shadow-sm'
              : 'bg-white/65 text-[#2a241e] border-[#d8cab0] hover:bg-[#f3ead7]/70'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span
              className={`text-[11px] font-medium ${
                mode === 'default' ? 'text-[#d9c39b]' : 'text-[#8a6a38]'
              }`}
            >
              기본 설정 · 악녀 빙의
            </span>
            <UserCheck className="w-4 h-4 text-[#c9a96e]" />
          </div>
          <div className="font-story text-lg font-bold">당신 = 발렌티아 공녀</div>
          <p
            className={`mt-1 text-xs leading-relaxed ${
              mode === 'default' ? 'text-[#dcd0bb]' : 'text-[#6b5e4f]'
            }`}
          >
            현대인 · 원작 미독 · 그레이 인지. 이름, 성인 나이, 현대 외형과 성격은 자유롭게 설정합니다.
          </p>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'free'}
          onClick={() => setMode('free')}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            mode === 'free'
              ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e] shadow-sm'
              : 'bg-white/65 text-[#2a241e] border-[#d8cab0] hover:bg-[#f3ead7]/70'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span
              className={`text-[11px] font-medium ${
                mode === 'free' ? 'text-[#d9c39b]' : 'text-[#8a6a38]'
              }`}
            >
              자유 설정 · 쓰지 않은 페이지
            </span>
            <UserPlus className="w-4 h-4 text-[#c9a96e]" />
          </div>
          <div className="font-story text-lg font-bold">당신 ≠ 세레나</div>
          <p
            className={`mt-1 text-xs leading-relaxed ${
              mode === 'free' ? 'text-[#dcd0bb]' : 'text-[#6b5e4f]'
            }`}
          >
            성인 캐릭터의 신분, 성별, 외형, 출신, 종족, 직업, 관계, 시작 시점, 빙의 및 원작·그레이 인지 여부를 선택할 수 있습니다.
          </p>
        </button>
      </div>

      {mode === 'default' ? (
        <div className="space-y-6 animate-page-in">
          {/* Quick Stat Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3.5 rounded-xl border border-[#d8cab0] bg-white/60">
              <div className="flex items-center gap-1.5 text-xs text-[#6b5e4f] mb-1">
                <Crown className="w-3.5 h-3.5 text-[#9a7b46]" />
                <span>신분</span>
              </div>
              <div className="text-sm font-semibold">공작가의 유일한 딸</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#d8cab0] bg-white/60">
              <div className="flex items-center gap-1.5 text-xs text-[#6b5e4f] mb-1">
                <HeartHandshake className="w-3.5 h-3.5 text-[#9a7b46]" />
                <span>관계</span>
              </div>
              <div className="text-sm font-semibold">황태자의 공식 약혼녀</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#d8cab0] bg-white/60">
              <div className="flex items-center gap-1.5 text-xs text-[#6b5e4f] mb-1">
                <BookMarked className="w-3.5 h-3.5 text-[#9a7b46]" />
                <span>약혼 기간</span>
              </div>
              <div className="text-sm font-semibold font-code">12년</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#dfb8b2] bg-[#faeeec]">
              <div className="flex items-center gap-1.5 text-xs text-[#8f3d35] mb-1">
                <Skull className="w-3.5 h-3.5" />
                <span>원작 결말</span>
              </div>
              <div className="text-sm font-bold text-[#8f3d35]">40화 사망</div>
            </div>
          </div>

          {/* Inherited vs Yours */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/65 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#8a6a38]">
                <Coins className="w-3.5 h-3.5" />
                <span>WHAT YOU INHERITED · 물려받는 것</span>
              </div>
              <p className="text-sm text-[#2a241e] leading-relaxed">
                신분, 재산, 가족, 약혼 관계, 전 악녀의 행적과 악명.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/65 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1e352b]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>WHAT IS YOURS · 당신의 몫</span>
              </div>
              <p className="text-sm text-[#2a241e] leading-relaxed">
                이름, 성인 나이, 외모, 성격, 가치관, 사랑과 삶의 목표. 당신은 원작을 모르는 현대인으로, 전 악녀의 감정이나 집착을 물려받지 않습니다.
              </p>
            </div>
          </div>

          {/* Previous Villainess Record */}
          <div className="rounded-xl border border-[#d8cab0] bg-white/70 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#e5dac3] pb-2.5">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#2a241e]">
                <AlertTriangle className="w-4 h-4 text-[#8f3d35]" />
                <span>전 악녀의 행적 · PREVIOUS RECORD</span>
              </div>
              <span className="text-xs text-[#6b5e4f]">기본 악명 10 시작</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {DEFAULT_RECORDS.map((item) => (
                <div
                  key={item.label}
                  className="flex gap-3 py-1.5 border-b border-dotted border-[#d8cab0]"
                >
                  <span className="w-20 shrink-0 font-semibold text-xs text-[#6b5e4f] pt-0.5">
                    {item.label}
                  </span>
                  <span className="text-[#2a241e] text-xs sm:text-sm">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#6b5e4f] pt-1">
              전 악녀의 평판은 그대로 남아 있습니다. 당신이 친절하게 행동하더라도 처음부터 모두가 믿어 주지는 않습니다.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5 animate-page-in">
          <div className="rounded-xl border border-[#d8cab0] bg-white/70 p-5 sm:p-6 space-y-4">
            <h3 className="font-story text-xl font-bold text-[#2a241e]">
              THE UNWRITTEN PAGE · 자유 설정 규칙
            </h3>
            <ul className="space-y-3 text-sm text-[#2a241e] leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1e352b] shrink-0 mt-1" />
                <span>
                  자유 설정에서는 <strong>세레나 발렌티아</strong>가 독립 인물로 등장합니다. 그녀의 가족, 재산, 약혼, 평판, 전서조와 기존 관계는 당신에게 자동으로 넘어오지 않습니다.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1e352b] shrink-0 mt-1" />
                <span>
                  기존 NPC를 선택하면 해당 배역과 통합되며 같은 인물이 중복 등장하지 않습니다.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1e352b] shrink-0 mt-1" />
                <span>
                  세레나와 원작 사건은 당신이 개입하지 않아도 독립적으로 진행되며, 행동과 선택에 따라 변할 수 있습니다. 원작 개입, 구원, 연애, 빙의는 필수가 아닙니다.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1e352b] shrink-0 mt-1" />
                <span>
                  그레이를 인지하지 않는 설정에서는 직접 대화와 원작 안내가 제공되지 않습니다.
                </span>
              </li>
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('main-characters', 'serena')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#66283d] hover:underline cursor-pointer"
              >
                <span>세레나 발렌티아 상세 인물록 바로가기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grey Annotations */}
      <div className="space-y-3">
        <GreyNote label="GREY'S ANNOTATION">
          <p>돈도 많고 신분도 높아. 뭐, 평판이 아주 훌륭하게 망했다는 사소한 문제가 있지만.</p>
        </GreyNote>
        <GreyNote label="Grey · casting notes">
          <p>
            재산은 상속되고 평판도 상속되네. 후자는 반품 불가인가 봐.
            <br />
            흑막? 너 말이야? 화려한 드레스에 시시한 악행 몇 개. 악당 업계에서는 아직 쪼무래기지. 뭐, 이 정도면 네 편을 들어 주는 거라고.
          </p>
        </GreyNote>
      </div>
    </div>
  );
}
