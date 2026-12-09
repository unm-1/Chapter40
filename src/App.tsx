import { useCallback, useEffect, useState } from 'react';
import { BookCoverEntrance } from './components/BookCoverEntrance';
import { MusicPlayerDock } from './components/MusicPlayerDock';
import { StorybookSpread } from './components/StorybookSpread';
import { CHAPTERS, type CastId, type ChapterId } from './data/lore';

const CAST_IDS: CastId[] = ['lucian', 'kaiser', 'leon', 'elina', 'serena'];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

function parseHash(): {
  isOpen: boolean;
  chapter: ChapterId;
  cast: CastId;
} {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) {
    return { isOpen: false, chapter: 'overview', cast: 'lucian' };
  }
  if (CAST_IDS.includes(hash as CastId)) {
    return {
      isOpen: true,
      chapter: 'main-characters',
      cast: hash as CastId,
    };
  }
  if (hash === 'original') {
    return { isOpen: true, chapter: 'starts', cast: 'lucian' };
  }
  if (CHAPTER_IDS.includes(hash as ChapterId)) {
    return {
      isOpen: true,
      chapter: hash as ChapterId,
      cast: 'lucian',
    };
  }
  return { isOpen: false, chapter: 'overview', cast: 'lucian' };
}

export default function App() {
  const initial = parseHash();
  const [isBookOpen, setIsBookOpen] = useState(initial.isOpen);
  const [activeChapter, setActiveChapter] = useState<ChapterId>(initial.chapter);
  const [selectedCast, setSelectedCast] = useState<CastId>(initial.cast);

  const syncFromHash = useCallback(() => {
    const parsed = parseHash();
    setIsBookOpen(parsed.isOpen);
    setActiveChapter(parsed.chapter);
    if (parsed.cast) {
      setSelectedCast(parsed.cast);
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
    setIsBookOpen(true);
    setActiveChapter(chapter);
    if (cast) {
      setSelectedCast(cast);
      window.history.pushState(null, '', `#${cast}`);
    } else {
      window.history.pushState(null, '', `#${chapter}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectCast = (cast: CastId) => {
    setSelectedCast(cast);
    window.history.replaceState(null, '', `#${cast}`);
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
      />

      {isBookOpen ? (
        <StorybookSpread
          activeChapter={activeChapter}
          selectedCast={selectedCast}
          onSelectChapter={openChapter}
          onSelectCast={selectCast}
          onCloseBook={closeBook}
        />
      ) : (
        <BookCoverEntrance onOpenChapter={openChapter} />
      )}
    </div>
  );
}
