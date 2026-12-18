import { useCallback, useEffect, useRef, useState } from 'react';
import { BookCoverEntrance } from './components/BookCoverEntrance';
import { MusicPlayerDock } from './components/MusicPlayerDock';
import { StorybookSpread } from './components/StorybookSpread';
import {
  CHAPTERS,
  type CastId,
  type ChapterId,
  type CharactersTab,
  type GuideTab,
} from './data/lore';

const CAST_IDS: CastId[] = ['lucian', 'kaiser', 'leon', 'elina', 'serena'];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

function parseHash(): {
  isOpen: boolean;
  chapter: ChapterId;
  cast: CastId;
  guideTab: GuideTab;
  charactersTab: CharactersTab;
  redirectHash?: string;
} {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) {
    return {
      isOpen: false,
      chapter: 'overview',
      cast: 'lucian',
      guideTab: 'status',
      charactersTab: 'list',
    };
  }
  if (hash === 'npc-codex') {
    return {
      isOpen: true,
      chapter: 'characters',
      cast: 'lucian',
      guideTab: 'status',
      charactersTab: 'list',
      redirectHash: '#characters',
    };
  }
  if (hash === 'characters-map') {
    return {
      isOpen: true,
      chapter: 'characters',
      cast: 'lucian',
      guideTab: 'status',
      charactersTab: 'map',
    };
  }
  if (hash === 'guide-status') {
    return {
      isOpen: true,
      chapter: 'guide',
      cast: 'lucian',
      guideTab: 'status',
      charactersTab: 'list',
    };
  }
  if (hash === 'guide-commands') {
    return {
      isOpen: true,
      chapter: 'guide',
      cast: 'lucian',
      guideTab: 'commands',
      charactersTab: 'list',
    };
  }
  if (hash === 'guide-tips') {
    return {
      isOpen: true,
      chapter: 'guide',
      cast: 'lucian',
      guideTab: 'tips',
      charactersTab: 'list',
    };
  }
  if (CAST_IDS.includes(hash as CastId)) {
    return {
      isOpen: true,
      chapter: 'main-characters',
      cast: hash as CastId,
      guideTab: 'status',
      charactersTab: 'list',
    };
  }
  if (hash === 'original') {
    return {
      isOpen: true,
      chapter: 'starts',
      cast: 'lucian',
      guideTab: 'status',
      charactersTab: 'list',
    };
  }
  if (CHAPTER_IDS.includes(hash as ChapterId)) {
    return {
      isOpen: true,
      chapter: hash as ChapterId,
      cast: 'lucian',
      guideTab: 'status',
      charactersTab: 'list',
    };
  }
  return {
    isOpen: false,
    chapter: 'overview',
    cast: 'lucian',
    guideTab: 'status',
    charactersTab: 'list',
  };
}

export default function App() {
  const initial = parseHash();
  const [isBookOpen, setIsBookOpen] = useState(initial.isOpen);
  const [activeChapter, setActiveChapter] = useState<ChapterId>(initial.chapter);
  const [selectedCast, setSelectedCast] = useState<CastId>(initial.cast);
  const [guideTab, setGuideTab] = useState<GuideTab>(initial.guideTab);
  const [charactersTab, setCharactersTab] = useState<CharactersTab>(initial.charactersTab);
  const autoPlayTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (initial.redirectHash) {
      window.history.replaceState(null, '', initial.redirectHash);
    }
  }, [initial.redirectHash]);

  const syncFromHash = useCallback(() => {
    const parsed = parseHash();
    setIsBookOpen(parsed.isOpen);
    setActiveChapter(parsed.chapter);
    setGuideTab(parsed.guideTab);
    setCharactersTab(parsed.charactersTab);
    if (parsed.cast) {
      setSelectedCast(parsed.cast);
    }
    if (parsed.redirectHash) {
      window.history.replaceState(null, '', parsed.redirectHash);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, [syncFromHash]);

  const openChapter = (chapter: ChapterId, cast?: CastId) => {
    if (!isBookOpen) {
      autoPlayTriggerRef.current?.();
    }
    setIsBookOpen(true);
    setActiveChapter(chapter);
    if (cast) {
      setSelectedCast(cast);
      window.history.pushState(null, '', `#${cast}`);
    } else if (chapter === 'guide') {
      setGuideTab('status');
      window.history.pushState(null, '', '#guide-status');
    } else if (chapter === 'characters') {
      setCharactersTab('list');
      window.history.pushState(null, '', '#characters');
    } else {
      window.history.pushState(null, '', `#${chapter}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectCast = (cast: CastId) => {
    setSelectedCast(cast);
    window.history.replaceState(null, '', `#${cast}`);
  };

  const selectGuideTab = (tab: GuideTab) => {
    setGuideTab(tab);
    window.history.replaceState(null, '', `#guide-${tab}`);
  };

  const selectCharactersTab = (tab: CharactersTab) => {
    setCharactersTab(tab);
    window.history.replaceState(null, '', tab === 'map' ? '#characters-map' : '#characters');
  };

  const closeBook = () => {
    setIsBookOpen(false);
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <MusicPlayerDock
        isBookOpen={isBookOpen}
        onGoCover={closeBook}
        onOpenBook={() => openChapter('overview')}
        autoPlayTriggerRef={autoPlayTriggerRef}
      />

      {isBookOpen ? (
        <StorybookSpread
          activeChapter={activeChapter}
          selectedCast={selectedCast}
          guideTab={guideTab}
          charactersTab={charactersTab}
          onSelectChapter={openChapter}
          onSelectCast={selectCast}
          onSelectGuideTab={selectGuideTab}
          onSelectCharactersTab={selectCharactersTab}
          onCloseBook={closeBook}
        />
      ) : (
        <BookCoverEntrance
          onOpenChapter={openChapter}
          onBeforeOpen={() => autoPlayTriggerRef.current?.()}
        />
      )}
    </div>
  );
}
