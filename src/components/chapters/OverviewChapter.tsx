import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Feather,
  Gamepad2,
  Mail,
  ScrollText,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ChapterId } from '../../data/lore';
import { ChapterHeader, GreyNote } from './ChapterShared';

interface OverviewChapterProps {
  onSelectChapter: (chapter: ChapterId) => void;
}

const OVERVIEW_CARDS: {
  id: ChapterId;
  num: string;
  label: string;
  sub: string;
  icon: typeof BookOpen;
}[] = [
  {
    id: 'prologue',
    num: '01',
    label: '프롤로그',
    sub: '잘못 펼쳐 버린 첫 페이지 · 원작 40화의 운명',
    icon: ScrollText,
  },
  {
    id: 'role',
    num: '02',
    label: '당신의 역할',
    sub: '악녀 빙의(세레나) 또는 자유 설정',
    icon: Crown,
  },
  {
    id: 'main-characters',
    num: '03',
    label: '주요 인물',
    sub: '루시안 · 카이제르 · 레온 · 엘리나 · 세레나 상세 프로필',
    icon: Users,
  },
  {
    id: 'grey',
    num: '04',
    label: '내레이터 그레이',
    sub: '행간을 읽는 관람객 · Q&A 대화',
    icon: Feather,
  },
  {
    id: 'world',
    num: '05',
    label: '에테리아 세계관',
    sub: '여덟 가문 문장 · 대륙 지도 · 마법 · 신앙',
    icon: Compass,
  },
  {
    id: 'communication',
    num: '06',
    label: '통신 · 전서조',
    sub: '서신 · 통신석 · 전서조 7마리 도감',
    icon: Mail,
  },
  {
    id: 'characters',
    num: '07',
    label: '등장인물',
    sub: '가문별 인물 목록 & 상세 인물 도감(NPC)',
    icon: Shield,
  },
  {
    id: 'starts',
    num: '08',
    label: '원작 · 시작 설정',
    sub: '《황태자의 눈부신 봄》 책갈피 & 시작 분기',
    icon: BookOpen,
  },
  {
    id: 'guide',
    num: '09',
    label: '플레이 가이드',
    sub: '상태창 읽는 법 · 단축어 · 진행 모드 · 생존 팁',
    icon: Gamepad2,
  },
];

export function OverviewChapter({ onSelectChapter }: OverviewChapterProps) {
  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="00 / CODEX OVERVIEW"
        title="《황태자의 눈부신 봄》 설정집"
        subtitle="원작 40화의 공개 처형을 피하고 41화를 써 내려가기 위한 동화책 · 게임 도감"
        icon={<Sparkles className="w-3.5 h-3.5" />}
        titleClassName="text-xl sm:text-[26px]"
      />

      <div className="rounded-2xl border border-[#d8cab0] bg-white/75 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#6b5e4f] space-x-2">
            <span>악녀빙의 · 궁정정치 · 착각 · 순애 · 블랙코미디</span>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('prologue')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8f3d35] text-[#fdf7ee] text-xs sm:text-sm font-semibold hover:bg-[#a4473e] transition-colors cursor-pointer"
          >
            <span>01. 프롤로그부터 읽기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm sm:text-base text-[#2a241e] leading-relaxed">
          이 책에는 아르덴 제국의 여덟 귀족 가문과 주역 인물, 에테리아 대륙 지도, 전서조 도감, 그리고 원작 40화 생존을 위한 상태창 가이드가 담겨 있습니다. 아래에서 원하는 장을 바로 펼쳐 보세요.
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-[#6b5e4f] border-t border-[#e5dac3]">
          <span>총 9개 챕터 수록</span>
          <span aria-hidden="true">·</span>
          <span>OST 3곡 &amp; 싱크 가사 지원</span>
          <span aria-hidden="true">·</span>
          <span>에테리아 대륙 지도 및 8대 가문 문장</span>
        </div>
      </div>

      {/* Interactive Chapter Cards inside the Book */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {OVERVIEW_CARDS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectChapter(item.id)}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-white/75 border border-[#d8cab0] hover:border-[#9a7b46] hover:bg-[#fffaf0] hover:-translate-y-0.5 text-left transition-all cursor-pointer group"
            >
              <div className="p-2 rounded-lg bg-[#f3ead7] text-[#8a6a38] group-hover:bg-[#2a241e] group-hover:text-[#f7e7bb] transition-colors shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-code text-[11px] text-[#9a7b46] font-semibold">
                    {item.num}
                  </span>
                  <span className="text-sm font-bold text-[#2a241e] truncate">
                    {item.label}
                  </span>
                </div>
                <div className="text-xs text-[#6b5e4f] mt-0.5 line-clamp-2 leading-snug">
                  {item.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <GreyNote label="Grey · inside the cover">
        <p>
          자, 표지는 잘 닫아 뒀고—이제 네 차례야. 어디부터 읽어 볼래, 악녀님?
        </p>
      </GreyNote>
    </div>
  );
}
