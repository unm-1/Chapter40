import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bird,
  Compass,
  Feather,
  MapPin,
  Maximize2,
  Pause,
  Play,
  Shield,
  Sparkles,
} from 'lucide-react';
import {
  BIRDS,
  HOUSES,
  HOUSE_NPCS,
  type ChapterId,
  type HouseKey,
} from '../data/lore';
import { HeraldicCrest } from './HeraldicCrest';
import { PixelBirdSprite } from './PixelBirdSprite';

interface MapTerritory {
  house: HouseKey;
  x: number; // percentage across map width (0-100)
  y: number; // percentage across map height (0-100)
  landmark: string;
  rpgRole: string;
  birdId?: string;
}

export const MAP_TERRITORIES: MapTerritory[] = [
  {
    house: 'eisenhart',
    x: 43,
    y: 18,
    landmark: '북부 대공령 · 아이스펠',
    rpgRole: '북부군 · 흑랑기사단 · 마석 광산',
    birdId: 'nox',
  },
  {
    house: 'rosenberg',
    x: 64,
    y: 26,
    landmark: '북동부 국경 · 노르하임',
    rpgRole: '국경 방위 · 황태자 보좌 · 호위기사단',
  },
  {
    house: 'valentia',
    x: 22.5,
    y: 40,
    landmark: '서부 대영지 · 벨렌 평야',
    rpgRole: '제국 곡물 30% 공급 · 황실 정략약혼',
    birdId: 'lulu',
  },
  {
    house: 'arden',
    x: 42.5,
    y: 44,
    landmark: '제국 수도 · 에델하임 & 황궁',
    rpgRole: '제국 중앙 통치 · 황권과 외교의 심장',
    birdId: 'argent',
  },
  {
    house: 'eberhardt',
    x: 63.5,
    y: 48,
    landmark: '동부 산악 · 아이젠고랜 인접',
    rpgRole: '마석 감정 · 고대술식 · 마도구 연구',
  },
  {
    house: 'lowell',
    x: 26.5,
    y: 71,
    landmark: '남서부 지방 영지',
    rpgRole: '약초·자선 활동 · 원작 여주인공 영지',
    birdId: 'lily',
  },
  {
    house: 'monterre',
    x: 45,
    y: 72,
    landmark: '남부 해안 무역항',
    rpgRole: '제국 해운 · 해외 교역 · 상단 총괄',
    birdId: 'pico',
  },
  {
    house: 'bern',
    x: 57,
    y: 64,
    landmark: '남동부 상업 · 재정 거점',
    rpgRole: '제국 재무 · 곡물 유통망 · 사교계 소문',
    birdId: 'bell',
  },
];

interface BirdWaypoint {
  t: number; // 0..1 normalized loop progress
  x: number;
  y: number;
  status: string;
  bubble: string;
  resting?: boolean;
  loot?: boolean;
}

interface BirdFlightProfile {
  id: string;
  durationSec: number;
  intendedLabel: string;
  actualHabitLabel: string;
  intendedPath: { x: number; y: number }[];
  waypoints: BirdWaypoint[];
}

const BIRD_FLIGHTS: BirdFlightProfile[] = [
  {
    id: 'lulu',
    durationSec: 16,
    intendedLabel: '발렌티아 → 아르덴 황궁 (서신 배달)',
    actualHabitLabel: '황궁 가려다 북부 아이젠하르트로 날아가 반짝이 훔쳐 귀환',
    intendedPath: [
      { x: 22.5, y: 40 },
      { x: 42.5, y: 44 },
    ],
    waypoints: [
      { t: 0, x: 22.5, y: 40, status: '발렌티아에서 황궁 쪽으로 출발', bubble: '황궁 가는 길~' },
      { t: 0.2, x: 35, y: 42, status: '황궁 직전에서 북부 쪽 반짝임 포착!', bubble: '어? 저기 반짝이는 게!' },
      { t: 0.44, x: 43, y: 18, status: '북부 아이젠하르트 무단 침입 중', bubble: '대공저 은스푼 득템!' },
      { t: 0.56, x: 44, y: 16, status: '은제 물건 물고 의기양양', bubble: '✨ 반짝이 스틸 완료', resting: true, loot: true },
      { t: 0.84, x: 23.5, y: 39, status: '임무 망각하고 발렌티아로 귀환', bubble: '쪽진 몰라! 간식 내놔', loot: true },
      { t: 1, x: 22.5, y: 40, status: '발렌티아 공녀 창가에 착지', bubble: '보상 주세요!', resting: true, loot: true },
    ],
  },
  {
    id: 'argent',
    durationSec: 13,
    intendedLabel: '아르덴 황궁 → 발렌티아 공작저',
    actualHabitLabel: '신속히 배달한 뒤 공녀 어깨 위에서 내려오지 않음',
    intendedPath: [
      { x: 42.5, y: 44 },
      { x: 22.5, y: 40 },
    ],
    waypoints: [
      { t: 0, x: 42.5, y: 44, status: '아르덴 동궁전에서 출발', bubble: '황태자 전하 서신!' },
      { t: 0.3, x: 23, y: 40, status: '발렌티아 공작저 신속 도착', bubble: '편지 왔어요!' },
      { t: 0.48, x: 21, y: 42, status: '공녀 어깨에 찰싹 붙어 애교 부리는 중', bubble: '💕 안 내려갈래요', resting: true },
      { t: 0.64, x: 24, y: 38, status: '쓰다듬기 대기 중', bubble: '머리 한 번만 더 💕', resting: true },
      { t: 0.85, x: 34, y: 42, status: '겨우 이륙해 황궁 복귀 중', bubble: '아쉽지만 귀환...' },
      { t: 1, x: 42.5, y: 44, status: '아르덴 황궁 복귀', bubble: '임무 완수!' },
    ],
  },
  {
    id: 'nox',
    durationSec: 14,
    intendedLabel: '아이젠하르트 → 황궁/에버하르트',
    actualHabitLabel: '까악거리며 먹이(호두) 협상 전엔 밀서를 내주지 않음',
    intendedPath: [
      { x: 43, y: 18 },
      { x: 42.5, y: 44 },
    ],
    waypoints: [
      { t: 0, x: 43, y: 18, status: '북부 아이스펠에서 출격', bubble: '까악! 대공 밀서다!' },
      { t: 0.32, x: 54, y: 36, status: '에버하르트 경계 상공 활강', bubble: '간식 줄 사람?', loot: true },
      { t: 0.5, x: 45, y: 42, status: '황궁 외곽서 호두 협상 대치 중', bubble: '🌰 호두 먼저 내놔!', resting: true, loot: true },
      { t: 0.72, x: 52, y: 31, status: '호두 2알 받고 기분 좋게 복귀', bubble: '거래 성립! 까악!' },
      { t: 1, x: 43, y: 18, status: '아이젠하르트 복귀', bubble: '대공님 호두 맛있다!' },
    ],
  },
  {
    id: 'theo',
    durationSec: 19,
    intendedLabel: '발렌티아 → 몽테르 백작령 (라파엘의 편지)',
    actualHabitLabel: '중간 숲 위에서 쿨쿨 낮잠 자다가 느긋하게 지각 배달',
    intendedPath: [
      { x: 22.5, y: 40 },
      { x: 45, y: 72 },
    ],
    waypoints: [
      { t: 0, x: 22.5, y: 40, status: '발렌티아에서 느긋하게 출발', bubble: '하암... 레온한테 가야지' },
      { t: 0.25, x: 32, y: 55, status: '중부 숲길 나뭇가지 발견', bubble: '바람 좋네...' },
      { t: 0.54, x: 32.5, y: 55.5, status: '배달 도중 숙면 중 (근로 태만)', bubble: '💤 Zzz... 낮잠 중', resting: true },
      { t: 0.78, x: 45, y: 72, status: '겨우 깨서 몽테르에 늦장 도착', bubble: '늦었지만 도착...' },
      { t: 1, x: 22.5, y: 40, status: '발렌티아 귀환 완료', bubble: '이젠 진짜 잘래...' },
    ],
  },
  {
    id: 'lily',
    durationSec: 12,
    intendedLabel: '로웰 남작령 ↔ 수도 에델하임',
    actualHabitLabel: '다혈질 성격 탓에 비행 경로를 침범하는 새에게 날개 어택',
    intendedPath: [
      { x: 26.5, y: 71 },
      { x: 42.5, y: 44 },
    ],
    waypoints: [
      { t: 0, x: 26.5, y: 71, status: '로웰 남작령에서 날카롭게 이륙', bubble: '엘리나님 편지 수호!' },
      { t: 0.26, x: 34, y: 57, status: '비행 구역 경계 순찰 중', bubble: '💢 내 구역 오지 마!' },
      { t: 0.5, x: 42.5, y: 44, status: '아르덴 황실 전달 후 경계 태세', bubble: '접근 금지! 퍼덕!' },
      { t: 0.75, x: 22, y: 66, status: '남서부 해안선 경비 비행', bubble: '수상한 새 없나!' },
      { t: 1, x: 26.5, y: 71, status: '로웰 남작령 복귀', bubble: '오늘도 방어 성공' },
    ],
  },
  {
    id: 'bell',
    durationSec: 17,
    intendedLabel: '베른 백작령 → 아르덴 황궁',
    actualHabitLabel: '사교계 호기심 때문에 동부·북동부 저택마다 들러 수다 떨고 옴',
    intendedPath: [
      { x: 57, y: 64 },
      { x: 42.5, y: 44 },
    ],
    waypoints: [
      { t: 0, x: 57, y: 64, status: '베른 백작령에서 가볍게 출발', bubble: '오늘 소문 뭐 없나?' },
      { t: 0.24, x: 63.5, y: 48, status: '에버하르트 후작저 창가 경유', bubble: '☕ 잠깐 수다 한 판!' },
      { t: 0.48, x: 64, y: 26, status: '로젠베르크 노르하임까지 원정', bubble: '새 소문 +1 수집!' },
      { t: 0.74, x: 42.5, y: 44, status: '돌고 돌아 황궁에 뒤늦게 배달', bubble: '우회했지만 아무튼 배달!' },
      { t: 1, x: 57, y: 64, status: '베른 백작저로 소문 보고 귀환', bubble: '오늘 정보 대풍년~' },
    ],
  },
  {
    id: 'pico',
    durationSec: 11,
    intendedLabel: '몽테르 백작령 → 발렌티아 공작저',
    actualHabitLabel: '하늘에서 큰 매 그림자만 봐도 겁먹고 몽테르로 냅다 도망',
    intendedPath: [
      { x: 45, y: 72 },
      { x: 22.5, y: 40 },
    ],
    waypoints: [
      { t: 0, x: 45, y: 72, status: '몽테르에서 용기 내어 출발', bubble: '이번엔 발렌티아까지!' },
      { t: 0.3, x: 35, y: 58, status: '중부 평야 상공 조심스레 통과', bubble: '후덜덜... 무사히...' },
      { t: 0.46, x: 33, y: 55, status: '루루/아르젠트 실루엣에 기겁!', bubble: '💦 으악 큰 매다!!' },
      { t: 0.74, x: 44, y: 71, status: '전속력으로 몽테르 후퇴 중', bubble: '레온님 살려주세요!!' },
      { t: 1, x: 45, y: 72, status: '레온 어깨 뒤에 쏙 숨음', bubble: '등 뒤가 제일 안전해...', resting: true },
    ],
  },
];

function sampleFlight(flight: BirdFlightProfile, nowSec: number) {
  const progress = ((nowSec % flight.durationSec) + flight.durationSec) % flight.durationSec;
  const norm = progress / flight.durationSec;
  const pts = flight.waypoints;

  let idx = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    if (norm >= pts[i].t && norm <= pts[i + 1].t) {
      idx = i;
      break;
    }
  }

  const a = pts[idx];
  const b = pts[idx + 1] ?? pts[0];
  const span = Math.max(0.001, b.t - a.t);
  const localT = (norm - a.t) / span;
  // Smooth ease in-out for natural flight curve
  const smooth = localT * localT * (3 - 2 * localT);

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  // Subtle gentle arc perpendicular to travel unless resting
  const arc = a.resting && b.resting ? 0 : Math.sin(localT * Math.PI) * 1.4;

  return {
    x: a.x + dx * smooth,
    y: a.y + dy * smooth - arc,
    facingLeft: dx < -0.2,
    status: localT < 0.7 ? a.status : b.status,
    bubble: localT < 0.7 ? a.bubble : b.bubble,
    resting: Boolean(a.resting && (localT < 0.8 || b.resting)),
    loot: Boolean(a.loot || (localT > 0.6 && b.loot)),
  };
}

interface InteractiveAtlasMapProps {
  selectedHouse: HouseKey;
  onSelectHouse: (house: HouseKey) => void;
  onNavigate: (chapter: ChapterId) => void;
  onOpenZoom?: () => void;
  compact?: boolean;
}

export function InteractiveAtlasMap({
  selectedHouse,
  onSelectHouse,
  onNavigate,
  onOpenZoom,
  compact = false,
}: InteractiveAtlasMapProps) {
  const [showCrests, setShowCrests] = useState(true);
  const [showBirds, setShowBirds] = useState(true);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window !== 'undefined') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [simTime, setSimTime] = useState(2.8);
  const [focusMode, setFocusMode] = useState<'house' | 'bird'>('bird');
  const [selectedBirdId, setSelectedBirdId] = useState<string>('lulu');

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      setSimTime((t) => t + dt);
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const flapFrame = Math.floor(simTime * 4) % 2 === 0;

  const sampledBirds = useMemo(
    () =>
      BIRD_FLIGHTS.map((flight) => ({
        flight,
        bird: BIRDS.find((b) => b.id === flight.id)!,
        pos: sampleFlight(flight, simTime),
      })),
    [simTime]
  );

  const activeTerritory =
    MAP_TERRITORIES.find((t) => t.house === selectedHouse) ?? MAP_TERRITORIES[0];
  const activeHouse = HOUSES.find((h) => h.key === selectedHouse) ?? HOUSES[0];
  const activeHouseNpcGroup = HOUSE_NPCS.find((g) => g.house === selectedHouse);
  const activeBirdEntry =
    sampledBirds.find((b) => b.bird.id === selectedBirdId) ?? sampledBirds[0];

  const handleSelectHouse = (house: HouseKey) => {
    onSelectHouse(house);
    setFocusMode('house');
  };

  const handleSelectBird = (birdId: string) => {
    setSelectedBirdId(birdId);
    setFocusMode('bird');
  };

  return (
    <div className="space-y-4">
      {/* Interactive RPG Map Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#d8cab0] bg-[#f7efe0] px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowCrests((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              showCrests
                ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e]'
                : 'bg-white/75 text-[#5b4d3c] border-[#cbb894] hover:bg-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>가문 문장</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBirds((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              showBirds
                ? 'bg-[#8f3d35] text-[#fdf7ee] border-[#8f3d35]'
                : 'bg-white/75 text-[#5b4d3c] border-[#cbb894] hover:bg-white'
            }`}
          >
            <Bird className="w-3.5 h-3.5" />
            <span>전서조 비행</span>
          </button>

          {showBirds && (
            <button
              type="button"
              onClick={() => setIsPlaying((v) => !v)}
              aria-label={isPlaying ? '비행 일시정지' : '비행 재생'}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#cbb894] bg-white/80 text-[#3f3324] hover:bg-white transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#8a6a38]" />
                  <span>정지</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#8a6a38]" />
                  <span>재생</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden md:inline text-[11px] text-[#6b5e4f]">
            문장 또는 날아다니는 전서조를 눌러 보세요
          </span>
          {onOpenZoom && (
            <button
              type="button"
              onClick={onOpenZoom}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2a241e] text-[#fbf7ee] text-xs font-medium hover:bg-[#3f372e] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#d8be86]" />
              <span>지도 크게 보기</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <figure className="rounded-2xl border-2 border-[#b99f72] bg-[#e7d9bc] p-1.5 sm:p-2.5 space-y-2 shadow-md">
        <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden bg-[#e7dbc2] select-none">
          <img
            src="https://raw.githubusercontent.com/unm-1/l/main/A_map.png"
            alt="에테리아 대륙 지도"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover block"
          />

          {/* Selected Bird Trajectory SVG Layer */}
          {showBirds && focusMode === 'bird' && (
            <svg
              viewBox="0 0 100 66.6667"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Intended official route (faint slate dashed line) */}
              <polyline
                fill="none"
                stroke="#43382b"
                strokeOpacity="0.45"
                strokeWidth="0.45"
                strokeDasharray="1.1 1.1"
                points={activeBirdEntry.flight.intendedPath
                  .map((p) => `${p.x},${(p.y * 2) / 3}`)
                  .join(' ')}
              />
              {/* Actual quirky flight route (highlighted dashed trail) */}
              <polyline
                fill="none"
                stroke="#8f3d35"
                strokeOpacity="0.82"
                strokeWidth="0.55"
                strokeDasharray="1.5 1.1"
                points={activeBirdEntry.flight.waypoints
                  .map((p) => `${p.x},${(p.y * 2) / 3}`)
                  .join(' ')}
              />
            </svg>
          )}

          {/* 8 Interactive House Crest Pins */}
          {showCrests &&
            MAP_TERRITORIES.map((t) => {
              const h = HOUSES.find((item) => item.key === t.house)!;
              const isSelected = focusMode === 'house' && selectedHouse === t.house;
              return (
                <button
                  key={t.house}
                  type="button"
                  onClick={() => handleSelectHouse(t.house)}
                  style={{ left: `${t.x}%`, top: `${t.y}%` }}
                  aria-label={`${h.name} 정보 보기`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-transform duration-150 focus:z-30 ${
                    isSelected ? 'z-20 scale-115' : 'z-10 hover:scale-110 hover:z-20'
                  }`}
                >
                  <div
                    className={`flex flex-col items-center ${
                      isSelected ? 'drop-shadow-[0_4px_10px_rgba(42,36,30,0.65)]' : 'drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]'
                    }`}
                  >
                    <div
                      className={`p-0.5 sm:p-1 rounded-lg border transition-colors ${
                        isSelected
                          ? 'bg-[#2a241e] border-[#f6dfa5] ring-2 ring-[#f6dfa5]/70'
                          : 'bg-[#fbf7ee]/90 border-[#9a7b46]/80 group-hover:bg-[#2a241e] group-hover:border-[#f6dfa5]'
                      }`}
                    >
                      <HeraldicCrest
                        house={t.house}
                        className={
                          compact
                            ? 'w-6 h-7 sm:w-9 sm:h-11'
                            : 'w-5 h-6 sm:w-8 sm:h-10'
                        }
                      />
                    </div>
                    <span
                      className={`hidden sm:inline-block mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold leading-none whitespace-nowrap shadow-sm ${
                        isSelected
                          ? 'bg-[#2a241e] text-[#f7e7bb]'
                          : 'bg-[#fbf7ee]/95 text-[#2a241e] group-hover:bg-[#2a241e] group-hover:text-[#fbf7ee]'
                      }`}
                    >
                      {h.name.split(' ')[0]}
                    </span>
                  </div>
                </button>
              );
            })}

          {/* 7 Animated Pixel-Art Avian Messengers */}
          {showBirds &&
            sampledBirds.map(({ bird, pos }) => {
              const isSelected = focusMode === 'bird' && selectedBirdId === bird.id;
              return (
                <button
                  key={bird.id}
                  type="button"
                  onClick={() => handleSelectBird(bird.id)}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  aria-label={`${bird.name} (${bird.species}) 비행 상태 보기`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform ${
                    isSelected ? 'z-30 scale-125' : 'z-20 hover:scale-120 hover:z-30'
                  }`}
                >
                  <div className="relative flex flex-col items-center">
                    {/* Speech / Emote Bubble for Selected Bird */}
                    {isSelected && (
                      <div className="hidden sm:flex items-center gap-1 absolute bottom-full mb-1 px-2 py-0.5 rounded-md bg-[#1f1b16]/92 text-[#fbf7ee] border border-[#c9a96e]/80 text-[10px] font-medium whitespace-nowrap shadow-lg pointer-events-none">
                        <span className="text-[#e7c985] font-bold">{bird.name}</span>
                        <span>·</span>
                        <span>{pos.bubble}</span>
                      </div>
                    )}

                    {/* Pixel Sprite with Horizontal Facing Flip & Wing Flap */}
                    <div
                      className={`${isPlaying && !pos.resting ? 'animate-bird-bob' : ''} ${
                        isSelected
                          ? 'ring-2 ring-[#8f3d35] bg-[#fffaf0]/85 rounded-full p-0.5 shadow-lg'
                          : 'drop-shadow-[0_2px_3px_rgba(20,16,12,0.55)]'
                      }`}
                    >
                      <div style={{ transform: pos.facingLeft ? 'scaleX(-1)' : undefined }}>
                        <PixelBirdSprite
                          birdId={bird.id}
                          flap={isPlaying && !pos.resting && flapFrame}
                          loot={pos.loot}
                          resting={pos.resting}
                          className={
                            compact
                              ? 'w-7 h-7 sm:w-9 sm:h-9'
                              : 'w-6 h-6 sm:w-8 sm:h-8'
                          }
                        />
                      </div>
                    </div>

                    {/* Compact Bird Name Tag */}
                    <span
                      className={`mt-0.5 px-1 rounded text-[9px] sm:text-[10px] font-bold leading-tight whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#8f3d35] text-[#fdf7ee]'
                          : 'bg-[#2a241e]/80 text-[#f5ecdb]'
                      }`}
                    >
                      {bird.name}
                    </span>
                  </div>
                </button>
              );
            })}
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-code text-[#5d4f3f]">
          <span>PLATE I · ETHERIA / 황력 728년</span>
          <span className="font-sans">
            붉은 점선: 전서조 실제 비행 경로 · 회색 점선: 원래 배달 임무 경로
          </span>
        </figcaption>
      </figure>

      {/* Quick Bird Radar Selector Strip (Easy tapping on phones & tablets) */}
      {showBirds && (
        <div className="space-y-1.5">
          <div className="text-[11px] font-code tracking-wider uppercase text-[#8a6a38] px-0.5">
            AVIAN RADAR · 전서조 비행 추적 (클릭하여 비행 경로와 돌발 행동 보기)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
            {sampledBirds.map(({ bird, pos }) => {
              const active = focusMode === 'bird' && selectedBirdId === bird.id;
              return (
                <button
                  key={bird.id}
                  type="button"
                  onClick={() => handleSelectBird(bird.id)}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2a241e] text-[#fbf7ee] border-[#9a7b46] shadow-sm'
                      : 'bg-white/75 text-[#2a241e] border-[#d8cab0] hover:bg-[#f3ead7]'
                  }`}
                >
                  <PixelBirdSprite
                    birdId={bird.id}
                    flap={isPlaying && !pos.resting && flapFrame}
                    loot={pos.loot}
                    resting={pos.resting}
                    className="w-6 h-6 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-tight truncate">
                      {bird.name}
                    </div>
                    <div
                      className={`text-[10px] truncate ${
                        active ? 'text-[#d8be86]' : 'text-[#7a6b58]'
                      }`}
                    >
                      {bird.tag.split('·')[0].trim()}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* RPG Game Inspector Panel (Switches cleanly between Selected House & Selected Bird) */}
      {focusMode === 'bird' ? (
        <section
          key={`bird-${activeBirdEntry.bird.id}`}
          className="rounded-2xl border-2 border-[#b99f72] bg-[#fffaf0] p-4 sm:p-5 space-y-3 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e5dac3] pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#f3ead7] border border-[#d8cab0] shrink-0">
                <PixelBirdSprite
                  birdId={activeBirdEntry.bird.id}
                  flap={isPlaying && !activeBirdEntry.pos.resting && flapFrame}
                  loot={activeBirdEntry.pos.loot}
                  resting={activeBirdEntry.pos.resting}
                  className="w-10 h-10"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6b5e4f]">
                  <span className="font-semibold text-[#8f3d35]">
                    {activeBirdEntry.bird.species}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>소유자: {activeBirdEntry.bird.owner}</span>
                </div>
                <h4 className="font-story text-xl sm:text-2xl font-bold text-[#2a241e]">
                  {activeBirdEntry.bird.name}{' '}
                  <span className="text-xs font-sans font-semibold text-[#8a6a38]">
                    ({activeBirdEntry.bird.tag})
                  </span>
                </h4>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('communication')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8f3d35] hover:underline self-start sm:self-center shrink-0 cursor-pointer"
            >
              <span>전서조 도감 전체 보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Live Flight Telemetry & Quirks */}
          <div className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
            <div className="p-3 rounded-xl bg-[#f5ecdb] border border-[#dfd0b4] space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#5b4326] text-xs">
                <Compass className="w-3.5 h-3.5 text-[#8a6a38]" />
                <span>원래 비행 임무</span>
              </div>
              <p className="text-[#2a241e] font-medium">
                {activeBirdEntry.flight.intendedLabel}
              </p>
              <p className="text-xs text-[#6b5e4f]">
                특징: {activeBirdEntry.flight.actualHabitLabel}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#faeeec] border border-[#e3bdb7] space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#8f3d35] text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>실시간 관측 상태</span>
              </div>
              <p className="text-[#2a241e] font-semibold">
                {activeBirdEntry.pos.status}
              </p>
              <p className="text-xs text-[#7d362e]">
                ❝ {activeBirdEntry.pos.bubble} ❞
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 text-[#5b4d3f] font-hand text-[19px] leading-snug pt-0.5">
            <Feather className="w-3.5 h-3.5 shrink-0 mt-1 text-[#8a6a38]" />
            <span>Grey · {activeBirdEntry.bird.note}</span>
          </div>
        </section>
      ) : (
        <section
          key={`house-${activeHouse.key}`}
          className="rounded-2xl border-2 p-4 sm:p-5 space-y-3 shadow-sm"
          style={{
            backgroundColor: activeHouse.paperColor,
            borderColor: activeHouse.accentColor,
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 pb-3">
            <div className="flex items-center gap-3.5">
              <HeraldicCrest
                house={activeTerritory.house}
                className="w-12 h-14 sm:w-14 sm:h-16 shrink-0 drop-shadow"
              />
              <div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-code uppercase tracking-wider text-[#5f5345]">
                  <span>{activeHouse.enName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeHouse.keywords}</span>
                </div>
                <h4
                  className="font-story text-2xl font-bold leading-tight"
                  style={{ color: activeHouse.primaryColor }}
                >
                  {activeHouse.name}
                </h4>
                <div className="flex items-center gap-1 text-xs text-[#4c4237] mt-0.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: activeHouse.primaryColor }} />
                  <span>{activeTerritory.landmark}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('characters')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline self-start sm:self-center shrink-0 cursor-pointer"
              style={{ color: activeHouse.primaryColor }}
            >
              <span>소속 인물 {activeHouseNpcGroup?.members.length ?? 0}명 보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="font-story italic text-sm text-[#4c4237]">
            문장: {activeHouse.crestName} · ❝ {activeHouse.motto} ❞
          </p>

          <p className="text-xs sm:text-sm text-[#2a241e] leading-relaxed">
            {activeHouse.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#5c4f41]">
            <span>영지 특성: {activeTerritory.rpgRole}</span>
            {activeTerritory.birdId && (
              <button
                type="button"
                onClick={() => handleSelectBird(activeTerritory.birdId!)}
                className="inline-flex items-center gap-1 font-semibold underline cursor-pointer"
                style={{ color: activeHouse.primaryColor }}
              >
                <Bird className="w-3.5 h-3.5" />
                <span>전속 전서조 비행 추적하기</span>
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
