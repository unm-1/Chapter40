import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ChapterId } from '../data/lore';

interface BookCoverEntranceProps {
  onOpenChapter: (chapter: ChapterId) => void;
  onBeforeOpen?: () => void;
}

export function BookCoverEntrance({
  onOpenChapter,
  onBeforeOpen,
}: BookCoverEntranceProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    onBeforeOpen?.();
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onOpenChapter('overview');
      return;
    }
    setIsOpening(true);
    window.setTimeout(() => {
      onOpenChapter('overview');
    }, 480);
  };

  return (
    <div className="min-h-[calc(100vh-58px)] pt-16 sm:pt-20 pb-10 px-4 flex items-center justify-center">
      <div className="w-full max-w-[430px] sm:max-w-[460px] mx-auto book-perspective">
        <div className="relative">
          {/* Tactile paper edge thickness */}
          <div
            aria-hidden="true"
            className="absolute inset-y-3 -right-2.5 sm:-right-3.5 left-4 rounded-r-xl bg-gradient-to-b from-[#e4d4b2] via-[#cbb992] to-[#dfd0ad] shadow-2xl"
          />
          {/* Back cover board */}
          <div
            aria-hidden="true"
            className="absolute inset-y-1.5 -right-4 sm:-right-5 left-2 rounded-r-xl bg-[#34261b] border border-[#9a7b46]/50 -z-10"
          />

          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className={`relative w-full text-center leather-binding rounded-l-md rounded-r-xl border-2 border-[#9a7b46]/85 px-6 py-10 sm:px-10 sm:py-13 text-[#ead7a3] shadow-[0_24px_60px_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-transform duration-200 cursor-pointer group ${
              isOpening ? 'animate-cover-open pointer-events-none' : ''
            }`}
          >
            {/* Double gilt border */}
            <div
              aria-hidden="true"
              className="absolute inset-3 sm:inset-4 left-6 sm:left-8 border-2 border-[#b59b5e]/55 rounded-sm pointer-events-none"
            />

            <div className="relative z-10 flex flex-col items-center">
              <span className="font-story text-[11px] sm:text-xs tracking-[0.22em] text-[#d5c298] uppercase">
                An Unwritten Romance Fantasy
              </span>

              {/* Open Book & Crown Crest */}
              <svg
                aria-hidden="true"
                className="w-20 h-20 sm:w-24 sm:h-24 my-5 sm:my-6 text-[#d0b979] group-hover:scale-105 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                viewBox="0 0 120 108"
              >
                <path d="M60 92V37M60 45C42 30 22 33 11 36v47c17-4 34-1 49 9 15-10 32-13 49-9V36c-11-3-31-6-49 9Z" />
                <path d="M17 43c14-3 27 0 36 6m-36 5c14-3 27 0 36 6m-36 5c14-3 27 0 36 6m50-28c-14-3-27 0-36 6m36 5c-14-3-27 0-36 6m36 5c-14-3-27 0-36 6" />
                <path d="M43 13l7 9 10-14 10 14 7-9-4 17H47zM47 33h26" />
                <circle cx="60" cy="4" r="2" />
              </svg>

              <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-[#f7e7bb] tracking-normal text-balance">
                𝓒𝓱𝓪𝓹𝓽𝓮𝓻 40
              </h1>

              <p className="mt-2.5 text-sm sm:text-base text-[#e4d5b1] font-medium">
                악녀님, 40화에서 죽으시는데요?
              </p>
              <p className="mt-0.5 font-story italic text-sm sm:text-base text-[#d5c298]/90">
                The Villainess on Page Forty
              </p>

              <div className="my-4 sm:my-5 text-[#cbb382] text-lg">❦</div>

              <p className="text-xs sm:text-sm italic text-[#e4d5b1] leading-relaxed">
                당신은 주인공이 아닙니다.
                <br />
                적어도 원작에서는요.
              </p>

              <p className="mt-3 text-[11px] text-[#cbb382]/90 tracking-wide">
                악녀빙의 · 궁정정치 · 착각 · 순애 · 블랙코미디
              </p>

              <div className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#12261f] border border-[#c9a96e] text-[#f5e3b8] text-xs sm:text-sm font-medium tracking-wide group-hover:bg-[#1e3d32] transition-colors">
                <span>책을 펼치다</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>

              <span className="mt-4 font-story text-[10px] sm:text-[11px] tracking-[0.2em] text-[#c3ac76]">
                CHAPTER XL — THE END IS NOT WRITTEN
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
