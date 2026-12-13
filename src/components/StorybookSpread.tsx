import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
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
import {
  CHAPTERS,
  type CastId,
  type ChapterId,
  type CharactersTab,
  type GuideTab,
} from '../data/lore';
import {
  CommunicationChapter,
  CharactersChapter,
} from './chapters/CommAndCastChapters';
import { GreyChapter } from './chapters/GreyChapter';
import { OverviewChapter } from './chapters/OverviewChapter';
import { PrincipalCastChapter } from './chapters/PrincipalCastChapter';
import { PrologueChapter, RoleChapter } from './chapters/PrologueRoleChapters';
import { GuideChapter, StartsChapter } from './chapters/StartsAndGuideChapters';
import { WorldChapter } from './chapters/WorldChapter';

interface StorybookSpreadProps {
  activeChapter: ChapterId;
  selectedCast: CastId;
  guideTab: GuideTab;
  charactersTab: CharactersTab;
  onSelectChapter: (chapter: ChapterId, cast?: CastId) => void;
  onSelectCast: (cast: CastId) => void;
  onSelectGuideTab: (tab: GuideTab) => void;
  onSelectCharactersTab: (tab: CharactersTab) => void;
  onCloseBook: () => void;
}

const CHAPTER_ICONS: Record<ChapterId, typeof BookOpen> = {
  overview: Sparkles,
  prologue: ScrollText,
  role: Crown,
  'main-characters': Users,
  grey: Feather,
  world: Compass,
  communication: Mail,
  characters: Shield,
  starts: BookOpen,
  guide: Gamepad2,
};

export function StorybookSpread({
  activeChapter,
  selectedCast,
  guideTab,
  charactersTab,
  onSelectChapter,
  onSelectCast,
  onSelectGuideTab,
  onSelectCharactersTab,
  onCloseBook,
}: StorybookSpreadProps) {
  const currentIdx = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const prevIdxRef = useRef<number>(currentIdx);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');

  useEffect(() => {
    if (currentIdx !== prevIdxRef.current) {
      setFlipDirection(currentIdx >= prevIdxRef.current ? 'next' : 'prev');
      prevIdxRef.current = currentIdx;
    }
  }, [currentIdx]);

  const prevChapter = currentIdx > 0 ? CHAPTERS[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < CHAPTERS.length - 1
      ? CHAPTERS[currentIdx + 1]
      : null;

  return (
    <div className="pt-18 sm:pt-20 pb-12 sm:pb-14 px-2.5 sm:px-5 lg:px-6 max-w-6xl mx-auto">
      {/* Top Reader Breadcrumb */}
      <div className="flex items-center justify-between gap-3 text-xs text-[#d9c7a3] mb-2.5 sm:mb-3 px-1">
        <button
          type="button"
          onClick={onCloseBook}
          className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>표지로 돌아가기</span>
        </button>
        <span className="hidden sm:inline tracking-normal text-[#d8be86] text-sm">
          𝓒𝓱𝓪𝓹𝓽𝓮𝓻 40
        </span>
        <span className="font-code text-[#cbb589]">
          {String(currentIdx + 1).padStart(2, '0')} /{' '}
          {String(CHAPTERS.length).padStart(2, '0')}
        </span>
      </div>

      {/* Storybook Double-Leaf Container */}
      <div className="rounded-2xl border border-[#9a7b46]/70 bg-[#e7d9bc] p-1 sm:p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)] book-perspective">
        <div className="rounded-xl overflow-x-clip grid lg:grid-cols-[248px_minmax(0,1fr)] bg-[#f7efe0]">
          {/* Left Index Leaf (Fully Visible Grid on Mobile/Tablet + Sidebar on PC) */}
          <aside className="bg-gradient-to-b from-[#efe3c8] to-[#e7d7b4] border-b lg:border-b-0 lg:border-r border-[#ccb992] rounded-t-xl lg:rounded-tr-none lg:rounded-l-xl p-3 sm:p-4 lg:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between pb-2.5 mb-2.5 lg:block lg:pb-4 lg:mb-3 border-b border-[#cbb78f]">
                <div>
                  <div className="font-code text-[10px] tracking-[0.2em] uppercase text-[#8a6a38]">
                    LIBER I · INDEX
                  </div>
                  <h2 className="font-story text-xl sm:text-2xl lg:text-3xl font-bold text-[#3f3324] lg:mt-1">
                    Contents
                  </h2>
                </div>
                <span className="lg:hidden font-code text-[11px] text-[#7a5f32]">
                  {CHAPTERS[currentIdx]?.num}. {CHAPTERS[currentIdx]?.title}
                </span>
              </div>

              {/* Always-Visible Responsive Navigation Grid (2 cols phone, 5 cols tablet, 1 col desktop) */}
              <nav
                aria-label="목차"
                className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-1 gap-1.5"
              >
                {CHAPTERS.map((ch) => {
                  const Icon = CHAPTER_ICONS[ch.id];
                  const active = ch.id === activeChapter;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onSelectChapter(ch.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-1.5 sm:gap-2 lg:gap-2.5 px-2.5 py-2 lg:px-3 lg:py-2.5 rounded-lg text-left text-xs lg:text-sm font-medium transition-all min-w-0 cursor-pointer ${
                        active
                          ? 'bg-[#2a241e] text-[#fbf7ee] shadow-sm'
                          : 'bg-white/40 lg:bg-transparent text-[#5b4d3c] hover:bg-[#dfcfa9]/80 hover:text-[#2a241e]'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 ${
                          active ? 'text-[#d8be86]' : 'text-[#8a6a38]'
                        }`}
                      />
                      <span
                        className={`font-code text-[10px] lg:text-[11px] shrink-0 ${
                          active ? 'text-[#cbb589]' : 'text-[#9a7b46]'
                        }`}
                      >
                        {ch.num}
                      </span>
                      <span className="truncate">{ch.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Grey's Bookmark Note (Desktop) */}
            <div className="hidden lg:block mt-8 pt-4 border-t border-[#cbb78f] text-xs text-[#5d503f] space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#8a6a38]">
                <Feather className="w-3.5 h-3.5" />
                <span>Grey&apos;s Bookmark</span>
              </div>
              <p className="font-hand text-lg leading-snug text-[#4d4233]">
                페이지를 넘겨 봐. 설마 40화에서 끝낼 건 아니지?
              </p>
            </div>
          </aside>

          {/* Right Reading Leaf */}
          <main className="storybook-sheet flex flex-col justify-between min-w-0 relative overflow-x-clip rounded-b-xl lg:rounded-bl-none lg:rounded-r-xl">
            {/* Tactile Spine Fold Shadow */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#cbb691]/40 to-transparent z-10"
            />

            <div
              key={activeChapter}
              className={`p-4 sm:p-7 lg:p-10 max-w-4xl w-full mx-auto ${
                flipDirection === 'next' ? 'animate-page-in' : 'animate-page-prev'
              }`}
            >
              {activeChapter === 'overview' && (
                <OverviewChapter onSelectChapter={onSelectChapter} />
              )}
              {activeChapter === 'prologue' && (
                <PrologueChapter onNext={() => onSelectChapter('role')} />
              )}
              {activeChapter === 'role' && (
                <RoleChapter onNavigate={onSelectChapter} />
              )}
              {activeChapter === 'main-characters' && (
                <PrincipalCastChapter
                  selectedCast={selectedCast}
                  onSelectCast={onSelectCast}
                />
              )}
              {activeChapter === 'grey' && <GreyChapter />}
              {activeChapter === 'world' && (
                <WorldChapter onNavigate={onSelectChapter} />
              )}
              {activeChapter === 'communication' && <CommunicationChapter />}
              {activeChapter === 'characters' && (
                <CharactersChapter
                  activeTab={charactersTab}
                  onSelectTab={onSelectCharactersTab}
                  onSelectPrincipal={onSelectChapter}
                />
              )}
              {activeChapter === 'starts' && (
                <StartsChapter onNavigate={onSelectChapter} />
              )}
              {activeChapter === 'guide' && (
                <GuideChapter
                  activeTab={guideTab}
                  onSelectTab={onSelectGuideTab}
                  onNavigate={onSelectChapter}
                />
              )}
            </div>

            {/* Bottom Chapter Turn Footer */}
            <div className="border-t border-[#ded0b6] bg-[#f4ebd8]/80 px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-2 sm:gap-3">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => onSelectChapter(prevChapter.id)}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-lg border border-[#cbb894] bg-white/75 text-xs sm:text-sm font-medium text-[#3f3324] hover:bg-white transition-colors min-w-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#8a6a38] shrink-0" />
                  <span className="truncate max-w-[110px] sm:max-w-none">
                    {prevChapter.num}. {prevChapter.title}
                  </span>
                </button>
              ) : (
                <div />
              )}

              <span className="font-code text-[11px] sm:text-xs text-[#8a6a38] shrink-0">
                CH. {CHAPTERS[currentIdx]?.num}
              </span>

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => onSelectChapter(nextChapter.id)}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-lg bg-[#2a241e] text-[#fbf7ee] text-xs sm:text-sm font-medium hover:bg-[#3f372e] transition-colors min-w-0 cursor-pointer"
                >
                  <span className="truncate max-w-[110px] sm:max-w-none">
                    {nextChapter.num}. {nextChapter.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#d8be86] shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onCloseBook}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-lg border border-[#8f3d35] text-[#8f3d35] text-xs sm:text-sm font-semibold hover:bg-[#8f3d35] hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  <span>표지로 돌아가기</span>
                </button>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
