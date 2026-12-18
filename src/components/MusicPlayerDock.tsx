import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Disc3,
  ListMusic,
  Pause,
  Play,
  Repeat,
  Repeat1,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TRACKS } from '../data/tracks';

interface MusicPlayerDockProps {
  isBookOpen: boolean;
  onGoCover: () => void;
  onOpenBook: () => void;
  autoPlayTriggerRef?: MutableRefObject<(() => void) | null>;
}

type RepeatMode = 'off' | 'one' | 'all';

function fmtTime(t: number): string {
  if (!Number.isFinite(t) || t < 0) return '--:--';
  const mins = Math.floor(t / 60);
  const secs = Math.floor(t % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function findLyricIndex(lyrics: { time: number }[], currentTime: number): number {
  let lo = 0;
  let hi = lyrics.length - 1;
  let res = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (lyrics[mid].time <= currentTime) {
      res = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return res;
}

export function MusicPlayerDock({
  isBookOpen,
  onGoCover,
  onOpenBook,
  autoPlayTriggerRef,
}: MusicPlayerDockProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeLyricRef = useRef<HTMLButtonElement | null>(null);
  const prevBookOpenRef = useRef<boolean>(isBookOpen);

  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState<number | null>(TRACKS[0].duration);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showFullLyrics, setShowFullLyrics] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');
  const [muted, setMuted] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const track = TRACKS[trackIndex];
  const effectiveDuration =
    duration && Number.isFinite(duration) && duration > 0
      ? duration
      : track.duration ?? (track.lyrics.at(-1)?.time || 200);

  const currentLyricIdx = useMemo(
    () => findLyricIndex(track.lyrics, currentTime),
    [track.lyrics, currentTime]
  );

  useEffect(() => {
    if (showFullLyrics && drawerOpen && activeLyricRef.current) {
      activeLyricRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }, [currentLyricIdx, showFullLyrics, drawerOpen]);

  useEffect(() => {
    if (!autoPlayTriggerRef) return;
    autoPlayTriggerRef.current = () => {
      const audio = audioRef.current;
      if (audio && audio.paused) {
        setStatusMsg('');
        audio.play().catch(() => {});
      }
    };
    return () => {
      autoPlayTriggerRef.current = null;
    };
  }, [autoPlayTriggerRef]);

  useEffect(() => {
    if (isBookOpen && !prevBookOpenRef.current) {
      const audio = audioRef.current;
      if (audio && audio.paused) {
        setStatusMsg('');
        audio.play().catch(() => {});
      }
    }
    prevBookOpenRef.current = isBookOpen;
  }, [isBookOpen]);

  const selectTrack = (idx: number, autoPlay = playing) => {
    const audio = audioRef.current;
    setTrackIndex(idx);
    setCurrentTime(0);
    setDuration(TRACKS[idx].duration);
    setStatusMsg('');
    if (audio) {
      audio.src = TRACKS[idx].src;
      audio.load();
      if (autoPlay) {
        audio.play().catch(() => {
          setStatusMsg('재생 버튼을 눌러 음악을 시작해 주세요.');
        });
      }
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      setStatusMsg('');
      await audio.play();
    } catch {
      setStatusMsg('음원을 재생할 수 없습니다. 브라우저 자동재생 정책 또는 네트워크를 확인해 주세요.');
    }
  };

  const seekTo = (t: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(effectiveDuration, t));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  };

  const toggleRepeat = () => {
    const next: RepeatMode =
      repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off';
    setRepeatMode(next);
    if (audioRef.current) {
      audioRef.current.loop = next === 'one';
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    const next = !muted;
    audioRef.current.muted = next;
    setMuted(next);
  };

  const handleEnded = () => {
    if (repeatMode === 'one') {
      seekTo(0);
      audioRef.current?.play().catch(() => {});
      return;
    }
    if (trackIndex + 1 < TRACKS.length) {
      selectTrack(trackIndex + 1, true);
    } else if (repeatMode === 'all') {
      selectTrack(0, true);
    } else {
      setPlaying(false);
    }
  };

  const progressPct =
    effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#1a1814]/95 backdrop-blur-md border-b border-[#9a7b46]/40 text-[#f3ead8] shadow-lg">
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        playsInline
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onPlay={() => {
          setPlaying(true);
          setStatusMsg('');
        }}
        onPause={() => setPlaying(false)}
        onEnded={handleEnded}
        onError={() =>
          setStatusMsg('음원 로드에 실패했습니다. 네트워크 연결을 확인해 주세요.')
        }
      />

      {/* Slim Single-Row Header (3 zones, <= 58px height) */}
      <div className="max-w-6xl mx-auto h-14 px-2.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => {
            if (isBookOpen) {
              onGoCover();
            } else {
              autoPlayTriggerRef?.current?.();
              onOpenBook();
            }
          }}
          className="flex items-center gap-1.5 sm:gap-2 text-left min-w-0 flex-1 sm:flex-initial group cursor-pointer"
          title={isBookOpen ? '표지로 돌아가기' : '책 펼치기'}
        >
          <BookOpen className="w-4 h-4 text-[#c9a96e] shrink-0 group-hover:scale-105 transition-transform" />
          <span className="text-sm sm:text-lg font-bold tracking-normal text-[#f7efe0] truncate">
            𝓒𝓱𝓪𝓹𝓽𝓮𝓻 40
          </span>
        </button>

        {/* Zone 2: Compact OST Bar */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0 sm:min-w-0 sm:flex-1 justify-center max-w-md">
          <button
            type="button"
            onClick={() =>
              selectTrack((trackIndex + TRACKS.length - 1) % TRACKS.length, playing)
            }
            aria-label="이전 곡"
            className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full text-[#d4be96] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? '일시정지' : '재생'}
            className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#c9a96e] text-[#1c1813] hover:bg-[#d8bc85] transition-colors shrink-0 shadow cursor-pointer"
          >
            {playing ? (
              <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => selectTrack((trackIndex + 1) % TRACKS.length, playing)}
            aria-label="다음 곡"
            className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full text-[#d4be96] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="flex items-center gap-1.5 sm:gap-2 min-w-0 px-2 sm:px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-left cursor-pointer"
            aria-expanded={drawerOpen}
            aria-label="OST 플레이리스트 및 가사 열기"
          >
            <Disc3
              className={`w-4 h-4 text-[#c9a96e] shrink-0 ${
                playing ? 'animate-spin-record' : ''
              }`}
            />
            <div className="min-w-0 hidden md:block">
              <div className="text-[11px] font-medium text-[#f5ecdb] truncate max-w-[180px]">
                {track.title}
              </div>
              <div className="text-[10px] text-[#baa788] font-code truncate">
                {fmtTime(currentTime)} / {fmtTime(effectiveDuration)}
              </div>
            </div>
            <span className="md:hidden text-[11px] sm:text-xs font-medium text-[#f5ecdb] whitespace-nowrap">
              OST {trackIndex + 1}/3
            </span>
            {drawerOpen ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#c9a96e] shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#c9a96e] shrink-0" />
            )}
          </button>
        </div>

        {/* Zone 3: Primary Action */}
        <div className="shrink-0">
          {isBookOpen ? (
            <button
              type="button"
              onClick={onGoCover}
              className="px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-md border border-[#9a7b46]/60 text-[#e7d6b4] hover:bg-[#9a7b46]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              표지로
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                autoPlayTriggerRef?.current?.();
                onOpenBook();
              }}
              className="px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold rounded-md bg-[#8f3d35] text-[#fdf7ee] hover:bg-[#a3483f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              책 펼치기
            </button>
          )}
        </div>
      </div>

      {/* Subtle thin progress track along header bottom */}
      <div className="h-[2px] w-full bg-[#3a3328]">
        <div
          className="h-full bg-[#c9a96e] transition-[width] duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Expandable OST & Synced Lyrics Drawer */}
      {drawerOpen && (
        <div className="border-t border-[#9a7b46]/30 bg-[#fbf7ee] text-[#2a241e] shadow-2xl max-h-[82vh] overflow-y-auto codex-scroll">
          <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-5">
            {/* Playlist Selector */}
            <div>
              <div className="flex items-center justify-between text-xs text-[#6b5e4f] mb-2.5">
                <span className="flex items-center gap-1.5 font-semibold tracking-wider uppercase text-[#8a6a38]">
                  <ListMusic className="w-4 h-4" />
                  MR. GREY · ORIGINAL SOUNDTRACK
                </span>
                <span className="font-code">
                  {trackIndex + 1} / {TRACKS.length}
                </span>
              </div>

              <div className="grid sm:grid-cols-3 gap-2">
                {TRACKS.map((t, idx) => {
                  const selected = idx === trackIndex;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => selectTrack(idx, playing)}
                      className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e] shadow-sm'
                          : 'bg-[#f3ead7]/70 text-[#2a241e] border-[#d8cab0] hover:bg-[#ede1c9]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-code opacity-75 mb-0.5">
                        <span>TRACK 0{idx + 1}</span>
                        {selected && <span>♪</span>}
                      </div>
                      <div className="font-story font-bold text-sm truncate">
                        {t.title}
                      </div>
                      <div
                        className={`text-xs truncate ${
                          selected ? 'text-[#d9c39b]' : 'text-[#6b5e4f]'
                        }`}
                      >
                        {t.koTitle}
                      </div>
                    </button>
                  );
                })}
              </div>
              {track.note && (
                <p className="mt-2 text-xs text-[#7d5e37]">{track.note}</p>
              )}
            </div>

            {/* Live Synced Lyric Display */}
            <div className="rounded-xl bg-[#f1e7d2] border border-[#d8cab0] px-4 py-6 text-center space-y-1.5">
              <div className="text-xs sm:text-sm font-story text-[#8b7d6b] min-h-[1.25rem]">
                {track.lyrics[currentLyricIdx - 1]?.en || ''}
              </div>
              <div className="text-lg sm:text-2xl font-story font-bold text-[#2a241e] leading-snug">
                {track.lyrics[currentLyricIdx]?.en || '♪'}
              </div>
              <div className="text-sm font-medium text-[#8f3d35] min-h-[1.5rem]">
                {track.lyrics[currentLyricIdx]?.ko || ''}
              </div>
              <div className="text-xs sm:text-sm font-story text-[#8b7d6b] min-h-[1.25rem]">
                {track.lyrics[currentLyricIdx + 1]?.en || ''}
              </div>
            </div>

            {/* Scrubber & Playback Controls */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs font-code text-[#6b5e4f]">
                <span className="w-10 text-right">{fmtTime(currentTime)}</span>
                <input
                  type="range"
                  aria-label="재생 위치"
                  min={0}
                  max={effectiveDuration}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => seekTo(Number(e.target.value))}
                  className="flex-1 accent-[#8f3d35] cursor-pointer"
                />
                <span className="w-10">{fmtTime(effectiveDuration)}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleRepeat}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      repeatMode !== 'off'
                        ? 'bg-[#8f3d35]/10 border-[#8f3d35] text-[#8f3d35]'
                        : 'border-[#d8cab0] text-[#6b5e4f] hover:bg-[#f3ead7]'
                    }`}
                  >
                    {repeatMode === 'one' ? (
                      <Repeat1 className="w-3.5 h-3.5" />
                    ) : (
                      <Repeat className="w-3.5 h-3.5" />
                    )}
                    {repeatMode === 'one'
                      ? '한 곡 반복'
                      : repeatMode === 'all'
                      ? '전체 반복'
                      : '반복 끔'}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? '음소거 해제' : '음소거'}
                    className={`p-2 rounded-md border transition-colors cursor-pointer ${
                      muted
                        ? 'bg-[#8f3d35]/10 border-[#8f3d35] text-[#8f3d35]'
                        : 'border-[#d8cab0] text-[#6b5e4f] hover:bg-[#f3ead7]'
                    }`}
                  >
                    {muted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => seekTo(currentTime - 10)}
                    aria-label="10초 이전"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#d8cab0] text-xs text-[#594d3f] hover:bg-[#f3ead7] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    10s
                  </button>
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#2a241e] text-[#fbf7ee] text-xs font-semibold hover:bg-[#3f372e] cursor-pointer"
                  >
                    {playing ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" /> 일시정지
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" /> 재생
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => seekTo(currentTime + 10)}
                    aria-label="10초 이후"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#d8cab0] text-xs text-[#594d3f] hover:bg-[#f3ead7] cursor-pointer"
                  >
                    10s
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFullLyrics((v) => !v)}
                  className="px-3 py-1.5 rounded-md border border-[#d8cab0] text-xs font-medium text-[#594d3f] hover:bg-[#f3ead7] cursor-pointer"
                >
                  {showFullLyrics ? '가사 접기' : '전체 가사 보기'}
                </button>
              </div>
            </div>

            {statusMsg && (
              <p className="text-xs text-[#8f3d35] font-medium">{statusMsg}</p>
            )}

            {/* Full Synced Lyrics List */}
            {showFullLyrics && (
              <div className="max-h-64 overflow-y-auto codex-scroll rounded-lg border border-[#d8cab0] bg-white/70 p-2 space-y-1">
                {track.lyrics.map((line, i) => {
                  const isActive = i === currentLyricIdx;
                  return (
                    <button
                      key={`${line.time}-${i}`}
                      ref={isActive ? activeLyricRef : null}
                      type="button"
                      onClick={() => seekTo(line.time)}
                      className={`w-full text-center px-3 py-2 rounded-md transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#e9dcc2] text-[#2a241e] font-semibold'
                          : 'text-[#6b5e4f] hover:bg-[#f3ead7]/70'
                      }`}
                    >
                      <div className="font-story text-sm sm:text-base">
                        {line.en}
                      </div>
                      <div className="text-xs opacity-85 mt-0.5">{line.ko}</div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
