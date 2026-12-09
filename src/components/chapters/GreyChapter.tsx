import { useState } from 'react';
import {
  Briefcase,
  Eye,
  Feather,
  MessageCircleQuestion,
  Sparkles,
  UserX,
} from 'lucide-react';
import { GREY_QA } from '../../data/lore';
import { GreyNote } from './ChapterShared';

const GREY_TRAITS = [
  { label: '외모 · 나이 · 성별', value: '없음', icon: UserX },
  { label: '직업', value: '내레이터 / 관람객', icon: Briefcase },
  { label: '특기', value: '쓸데없이 말 잘하기', icon: Sparkles },
  { label: '취미', value: '당신의 이야기 읽기', icon: Eye },
];

export function GreyChapter() {
  const [activeQa, setActiveQa] = useState<number>(0);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#2d2f2b] via-[#373933] to-[#262823] text-[#efe8d8] p-5 sm:p-8 border border-[#676455] space-y-7">
      <div className="text-center space-y-3 border-b border-[#5b5a4d] pb-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#43453d] border border-[#b59f72]/50 text-[#d9c496]">
          <Feather className="w-7 h-7" />
        </div>
        <div className="text-[11px] font-code tracking-[0.2em] uppercase text-[#c5b695]">
          04 / BETWEEN THE LINES
        </div>
        <h1 className="font-story text-4xl sm:text-5xl font-bold text-[#f7efe0]">
          GREY
        </h1>
        <p className="font-story italic text-lg text-[#d4c7a9]">
          Not your hero. Not your savior.
        </p>
        <p className="text-sm italic text-[#d8ceb8]">
          그저 아주 충실한 관람객일 뿐.
        </p>
      </div>

      {/* Trait Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {GREY_TRAITS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="p-3.5 rounded-xl bg-white/5 border border-[#656658] space-y-1"
            >
              <div className="flex items-center gap-1.5 text-[11px] text-[#c5bda8]">
                <Icon className="w-3.5 h-3.5 text-[#d4be8e]" />
                <span>{item.label}</span>
              </div>
              <div className="text-sm font-semibold text-[#f5ecda]">
                {item.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Narrative Description */}
      <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-[#e6decb]">
        <p>
          원작을 완독한 정체불명의 내레이터. 그레이 인지를 설정한 플레이어만 그의 말을 인지할 수 있다. 냉소적 낙천주의자이자 능글맞은 관람객. 귀족들의 위선과 장르의 클리셰를 비꼬며, 자신의 진심마저 농담으로 숨긴다. 정보와 힌트를 주지만 당신 대신 선택하거나 이야기를 해결할 수는 없다.
        </p>
        <p className="text-xs text-[#bfb9a7]">
          외형이나 육체가 없으며 물리적으로 세계에 개입할 수 없습니다. 루시안과 다른 인물은 그레이의 존재를 알지 못합니다.
        </p>
      </div>

      <GreyNote dark label="GREY'S RULE NO. 01">
        <p className="font-hand-en text-2xl sm:text-[26px]">Don&apos;t blame the narrator.</p>
      </GreyNote>

      {/* Interactive Visual Novel Q&A */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-sm font-semibold tracking-wider text-[#d9c496]">
          <MessageCircleQuestion className="w-4 h-4" />
          <span>ASK GREY · 그레이에게 묻기</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {GREY_QA.map((item, idx) => {
            const selected = idx === activeQa;
            return (
              <button
                key={item.q}
                type="button"
                onClick={() => setActiveQa(idx)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#d4be8e] text-[#22231d] border-[#e7d4aa] shadow-sm'
                    : 'bg-[#2a2b26] text-[#dfd5bf] border-[#5f6052] hover:bg-[#3f4139]'
                }`}
              >
                {item.q}
              </button>
            );
          })}
        </div>

        {/* Visual Novel Dialogue Box */}
        <div
          key={activeQa}
          className="rounded-xl bg-[#20211c] border border-[#9d885f]/60 p-5 space-y-2 animate-page-in"
        >
          <div className="flex items-center justify-between text-xs text-[#c9b385]">
            <span className="font-story font-bold tracking-wider uppercase">
              GREY · NARRATOR
            </span>
            <span className="font-code opacity-75">
              Q.{String(activeQa + 1).padStart(2, '0')}
            </span>
          </div>
          <div className="text-xs text-[#a9a290]">
            ❝ {GREY_QA[activeQa].q} ❞
          </div>
          <p className="font-story text-base sm:text-lg text-[#f7efe0] leading-relaxed pt-1">
            {GREY_QA[activeQa].a}
          </p>
        </div>
      </div>

      <GreyNote dark label="Grey · in the margin">
        <p>외모 평가? 만점. 반박할 얼굴이 없으니까.</p>
      </GreyNote>
    </div>
  );
}
