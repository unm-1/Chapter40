import {
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent as ReactTouchEvent,
} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Heart,
  Home,
  Info,
  List,
  Map as MapIcon,
  Maximize2,
  Minus,
  Plus,
  Shield,
  Sparkles,
  Swords,
  User,
  X,
} from 'lucide-react';
import { getCharacterGallerySlots } from '../../data/galleryConfig';
import {
  HOUSES,
  HOUSE_NPCS,
  type CastId,
  type ChapterId,
  type HouseKey,
  type NpcEntry,
} from '../../data/lore';
import {
  CHARACTER_RELATIONS,
  RELATION_LEGEND_ORDER,
  RELATION_TYPE_META,
  type CharacterRelation,
  type RelationType,
} from '../../data/relations';
import { HeraldicCrest } from '../HeraldicCrest';

interface RelationshipMapViewProps {
  onSelectPrincipal: (chapter: ChapterId, cast: CastId) => void;
  onOpenNpcModal: (groupHouse: HouseKey, npcId: string) => void;
}

interface NodeLayout {
  id: string;
  shortName: string;
  x: number;
  y: number;
}

interface HouseZone {
  house: HouseKey;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface CharacterNodeData extends NpcEntry {
  house: HouseKey;
  houseName: string;
  primaryColor: string;
  accentColor: string;
  paperColor: string;
  shortName: string;
  x: number;
  y: number;
  isPrincipal: boolean;
  primaryImage: string;
}

const SVG_WIDTH = 1240;
const SVG_HEIGHT = 860;
const BASE_RADIUS = 25;
const PRINCIPAL_RADIUS = Math.round(BASE_RADIUS * 1.4); // 35 (exact 1.4x)

const HOUSE_ZONES: HouseZone[] = [
  // Top Row: North (Left), Imperial + Rosenberg (Center), Eberhardt (Right)
  { house: 'eisenhart', title: '아이젠하르트 대공가', x: 24, y: 24, w: 366, h: 358 },
  { house: 'arden', title: '아르덴 황실', x: 420, y: 24, w: 400, h: 214 },
  { house: 'rosenberg', title: '로젠베르크 후작가', x: 420, y: 252, w: 400, h: 130 },
  { house: 'eberhardt', title: '에버하르트 후작가', x: 850, y: 24, w: 366, h: 358 },

  // Bottom Row: Valentia (Left), Lowell + Bern (Center), Monterre (Right)
  { house: 'valentia', title: '발렌티아 공작가', x: 24, y: 454, w: 382, h: 382 },
  { house: 'lowell', title: '로웰 남작가', x: 438, y: 454, w: 364, h: 162 },
  { house: 'bern', title: '베른 백작가', x: 438, y: 630, w: 364, h: 206 },
  { house: 'monterre', title: '몽테르 백작가', x: 834, y: 454, w: 382, h: 382 },
];

const NODE_LAYOUTS: NodeLayout[] = [
  // 북부 아이젠하르트 (실베스터는 에버하르트 쪽 우측 가장자리에 배치)
  { id: 'npc-helena', shortName: '헬레나', x: 88, y: 120 },
  { id: 'npc-dietrich', shortName: '디트리히', x: 198, y: 128 },
  { id: 'npc-sylvester', shortName: '실베스터 에버하르트', x: 318, y: 112 },
  { id: 'npc-abel', shortName: '아벨', x: 88, y: 280 },
  { id: 'npc-gabriel', shortName: '가브리엘', x: 198, y: 296 },
  { id: 'npc-kaiser', shortName: '카이제르', x: 322, y: 286 },

  // 황실 (루시안을 아래쪽 중심으로 배치)
  { id: 'npc-leopold', shortName: '레오폴트', x: 508, y: 116 },
  { id: 'npc-adelaide', shortName: '아델라이드', x: 732, y: 116 },
  { id: 'npc-lucian', shortName: '루시안', x: 620, y: 178 },

  // 로젠베르크
  { id: 'npc-kyle', shortName: '카일', x: 522, y: 324 },
  { id: 'npc-edwin', shortName: '에드윈', x: 718, y: 324 },

  // 에버하르트 (알브레히트 · 클라우스)
  { id: 'npc-albrecht', shortName: '알브레히트', x: 1034, y: 124 },
  { id: 'npc-klaus', shortName: '클라우스', x: 1010, y: 276 },

  // 발렌티아 (세레나를 안쪽 우상단 중심으로 배치)
  { id: 'npc-cassian', shortName: '카시안', x: 102, y: 562 },
  { id: 'npc-violetta', shortName: '비올레타', x: 214, y: 540 },
  { id: 'npc-serena', shortName: '세레나', x: 338, y: 548 },
  { id: 'npc-marcel', shortName: '마르셀', x: 96, y: 742 },
  { id: 'npc-mila', shortName: '밀라', x: 214, y: 734 },
  { id: 'npc-raphael', shortName: '라파엘', x: 336, y: 744 },

  // 로웰 + 베른
  { id: 'npc-elina', shortName: '엘리나', x: 620, y: 536 },
  { id: 'npc-cecilia', shortName: '세실리아', x: 530, y: 726 },
  { id: 'npc-oscar', shortName: '오스카', x: 714, y: 742 },

  // 몽테르 (세드릭 · 레온)
  { id: 'npc-leon', shortName: '레온', x: 960, y: 580 },
  { id: 'npc-cedric', shortName: '세드릭', x: 1110, y: 716 },
];

// Gentle per-edge curve offsets so long cross-map edges arc cleanly around nodes
const EDGE_CURVE_OVERRIDES: Record<string, number> = {
  'rel-leopold-cassian': -115,
  'rel-adelaide-violetta': -75,
  'rel-cedric-cassian': 135,
  'rel-albrecht-oscar': 95,
  'rel-albrecht-sylvester': 195,
  'rel-sylvester-klaus': -260,
  'rel-klaus-kaiser': -250,
  'rel-lucian-serena': -32,
  'rel-lucian-elina': 36,
  'rel-kaiser-elina': 28,
  'rel-kaiser-serena': -24,
  'rel-adelaide-serena': 46,
  'rel-edwin-serena': 28,
  'rel-kyle-serena': -18,
  'rel-leon-serena': -55,
  'rel-raphael-leon': 52,
  'rel-cassian-oscar': 68,
  'rel-gabriel-kyle': 24,
  'rel-klaus-elina': 24,
  'rel-adelaide-edwin': 22,
  'rel-adelaide-kyle': -24,
  'rel-lucian-kaiser': -26,
  'rel-cecilia-serena': -20,
  'rel-cedric-oscar': 24,
  'rel-kaiser-sylvester': -18,
  'rel-kaiser-helena': -18,
  'rel-kaiser-abel': 24,
  'rel-cassian-raphael': 22,
};

type FilterType = 'all' | 'family' | 'loyal' | 'friend' | 'rival' | 'tension';

const FILTER_CHIPS: { id: FilterType; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'family', label: '가족' },
  { id: 'loyal', label: '충성' },
  { id: 'friend', label: '우호' },
  { id: 'rival', label: '경쟁·견제' },
  { id: 'tension', label: '불화·경계' },
];

const QUICK_FOCUS_CHIPS = [
  { id: 'npc-lucian', label: '루시안 중심' },
  { id: 'npc-serena', label: '세레나 중심' },
  { id: 'npc-kaiser', label: '카이제르 중심' },
];

function RelationIcon({
  type,
  className = 'w-3.5 h-3.5',
}: {
  type: RelationType;
  className?: string;
}) {
  const color = RELATION_TYPE_META[type].stroke;
  switch (type) {
    case 'family':
      return <Home className={className} style={{ color }} />;
    case 'loyal':
      return <Shield className={className} style={{ color }} />;
    case 'friend':
      return <Heart className={className} style={{ color }} />;
    case 'rival':
      return <Swords className={className} style={{ color }} />;
    case 'tension':
      return <AlertTriangle className={className} style={{ color }} />;
    case 'potential':
      return <Sparkles className={className} style={{ color }} />;
  }
}

function computeQuadraticEdge(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  curve: number
) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * curve;
  const cy = my + ny * curve;

  // Point on quadratic Bezier at t = 0.5
  const midX = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
  const midY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;

  return {
    d: `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`,
    midX,
    midY,
  };
}

export function RelationshipMapView({
  onSelectPrincipal,
  onOpenNpcModal,
}: RelationshipMapViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredEdgeId, setHoveredEdgeId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [mobileListMode, setMobileListMode] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Pan & Zoom state (1 = full viewBox fit)
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startClientX: number;
    startClientY: number;
    startPanX: number;
    startPanY: number;
    moved: boolean;
  }>({
    active: false,
    startClientX: 0,
    startClientY: 0,
    startPanX: 0,
    startPanY: 0,
    moved: false,
  });

  const pinchRef = useRef<{
    active: boolean;
    initialDist: number;
    initialZoom: number;
  }>({
    active: false,
    initialDist: 0,
    initialZoom: 1,
  });

  // Build lookup of all 26 graph characters (preserve first house membership for shared characters)
  const { nodes, nodesById } = useMemo(() => {
    const npcLookup: Record<string, { npc: NpcEntry; house: HouseKey }> = {};
    for (const group of HOUSE_NPCS) {
      for (const m of group.members) {
        if (!npcLookup[m.id]) {
          npcLookup[m.id] = { npc: m, house: group.house };
        }
      }
    }

    const houseLookup = Object.fromEntries(HOUSES.map((h) => [h.key, h]));

    const built: CharacterNodeData[] = [];
    for (const layout of NODE_LAYOUTS) {
      const found = npcLookup[layout.id];
      if (!found) continue;
      const h = houseLookup[found.house];
      const slots = getCharacterGallerySlots(found.npc.id, found.npc.image);
      built.push({
        ...found.npc,
        house: found.house,
        houseName: h.name,
        primaryColor: h.primaryColor,
        accentColor: h.accentColor,
        paperColor: h.paperColor,
        shortName: layout.shortName,
        x: layout.x,
        y: layout.y,
        isPrincipal: Boolean(found.npc.principalId),
        primaryImage: slots[0] || '',
      });
    }

    return {
      nodes: built,
      nodesById: Object.fromEntries(built.map((n) => [n.id, n])),
    };
  }, []);

  // Relations filtered by top filter chip
  const visibleRelations = useMemo(() => {
    if (activeFilter === 'all') return CHARACTER_RELATIONS;
    return CHARACTER_RELATIONS.filter((r) => r.type === activeFilter);
  }, [activeFilter]);

  // Connected nodes & edges for current selection
  const { connectedNodeIds, connectedEdgeIds } = useMemo(() => {
    const nodeSet = new Set<string>();
    const edgeSet = new Set<string>();
    if (selectedId) {
      nodeSet.add(selectedId);
      for (const rel of visibleRelations) {
        if (rel.source === selectedId || rel.target === selectedId) {
          edgeSet.add(rel.id);
          nodeSet.add(rel.source);
          nodeSet.add(rel.target);
        }
      }
    }
    return { connectedNodeIds: nodeSet, connectedEdgeIds: edgeSet };
  }, [selectedId, visibleRelations]);

  // All relations for selected character (used in detail panel & mobile list)
  const effectiveDetailId =
    selectedId ?? (mobileListMode ? 'npc-serena' : null);
  const selectedNode = effectiveDetailId ? nodesById[effectiveDetailId] : null;

  const selectedCharacterRelations = useMemo(() => {
    if (!effectiveDetailId) return [];
    const list = CHARACTER_RELATIONS.filter(
      (r) => r.source === effectiveDetailId || r.target === effectiveDetailId
    );
    if (activeFilter === 'all') return list;
    return list.filter((r) => r.type === activeFilter);
  }, [effectiveDetailId, activeFilter]);

  const totalSelectedRelationsCount = useMemo(() => {
    if (!effectiveDetailId) return 0;
    return CHARACTER_RELATIONS.filter(
      (r) => r.source === effectiveDetailId || r.target === effectiveDetailId
    ).length;
  }, [effectiveDetailId]);

  const handleOpenDetailProfile = (node: CharacterNodeData) => {
    if (node.principalId) {
      onSelectPrincipal('main-characters', node.principalId);
    } else {
      onOpenNpcModal(node.house, node.id);
    }
  };

  // Zoom helpers
  const clampZoom = (z: number) => Math.max(0.75, Math.min(2.5, Number(z.toFixed(2))));

  const handleZoomIn = () => setZoom((z) => clampZoom(z + 0.25));
  const handleZoomOut = () => setZoom((z) => clampZoom(z - 0.25));
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Convert client delta to SVG coordinate delta
  const getSvgScaleFactor = () => {
    const svg = svgRef.current;
    if (!svg) return 1;
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return 1;
    return (SVG_WIDTH / zoom) / rect.width;
  };

  // Mouse pan handlers
  const handleMouseDown = (e: ReactMouseEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
      moved: false,
    };
  };

  const handleMouseMove = (e: ReactMouseEvent<SVGSVGElement>) => {
    if (!dragRef.current.active) return;
    const dxPx = e.clientX - dragRef.current.startClientX;
    const dyPx = e.clientY - dragRef.current.startClientY;
    if (!dragRef.current.moved && Math.hypot(dxPx, dyPx) > 5) {
      dragRef.current.moved = true;
      setIsDragging(true);
    }
    if (dragRef.current.moved) {
      const factor = getSvgScaleFactor();
      setPan({
        x: Math.max(-520, Math.min(520, dragRef.current.startPanX - dxPx * factor)),
        y: Math.max(-420, Math.min(420, dragRef.current.startPanY - dyPx * factor)),
      });
    }
  };

  const handleMouseUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  // Touch pan & pinch-zoom handlers
  const handleTouchStart = (e: ReactTouchEvent<SVGSVGElement>) => {
    if (e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      pinchRef.current = {
        active: true,
        initialDist: Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY),
        initialZoom: zoom,
      };
      dragRef.current.active = false;
      setIsDragging(false);
    } else if (e.touches.length === 1) {
      const t = e.touches[0];
      dragRef.current = {
        active: true,
        startClientX: t.clientX,
        startClientY: t.clientY,
        startPanX: pan.x,
        startPanY: pan.y,
        moved: false,
      };
    }
  };

  const handleTouchMove = (e: ReactTouchEvent<SVGSVGElement>) => {
    if (pinchRef.current.active && e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      if (pinchRef.current.initialDist > 0) {
        const nextZoom = clampZoom(
          pinchRef.current.initialZoom * (dist / pinchRef.current.initialDist)
        );
        setZoom(nextZoom);
      }
      return;
    }

    if (dragRef.current.active && e.touches.length === 1) {
      const t = e.touches[0];
      const dxPx = t.clientX - dragRef.current.startClientX;
      const dyPx = t.clientY - dragRef.current.startClientY;
      if (!dragRef.current.moved && Math.hypot(dxPx, dyPx) > 6) {
        dragRef.current.moved = true;
        setIsDragging(true);
      }
      if (dragRef.current.moved) {
        const factor = getSvgScaleFactor();
        setPan({
          x: Math.max(-520, Math.min(520, dragRef.current.startPanX - dxPx * factor)),
          y: Math.max(-420, Math.min(420, dragRef.current.startPanY - dyPx * factor)),
        });
      }
    }
  };

  const handleTouchEnd = () => {
    pinchRef.current.active = false;
    dragRef.current.active = false;
    setIsDragging(false);
  };

  // Dynamic viewBox for razor-sharp pan & zoom
  const vbWidth = SVG_WIDTH / zoom;
  const vbHeight = SVG_HEIGHT / zoom;
  const vbX = (SVG_WIDTH - vbWidth) / 2 + pan.x;
  const vbY = (SVG_HEIGHT - vbHeight) / 2 + pan.y;

  // Precompute geometry for visible edges
  const edgeGeometries = useMemo(() => {
    return visibleRelations
      .map((rel) => {
        const s = nodesById[rel.source];
        const t = nodesById[rel.target];
        if (!s || !t) return null;
        const curve = EDGE_CURVE_OVERRIDES[rel.id] ?? 14;
        const geom = computeQuadraticEdge(s.x, s.y, t.x, t.y, curve);
        return { rel, s, t, ...geom };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [visibleRelations, nodesById]);

  const hoveredEdgeItem = hoveredEdgeId
    ? edgeGeometries.find((e) => e.rel.id === hoveredEdgeId) ?? null
    : null;

  // Helper to render detail panel (shared between side panel and mobile list mode)
  const renderRelationList = (node: CharacterNodeData, relations: CharacterRelation[]) => (
    <div className="space-y-2">
      {relations.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#d8cab0] bg-[#faf4e8]/70 px-3.5 py-4 text-center text-xs text-[#6b5e4f] space-y-2">
          <p>선택한 필터에 해당하는 관계가 없습니다.</p>
          {activeFilter !== 'all' && totalSelectedRelationsCount > 0 && (
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="text-xs font-semibold text-[#8a6a38] underline cursor-pointer"
            >
              필터 해제하고 전체 {totalSelectedRelationsCount}건 보기
            </button>
          )}
        </div>
      ) : (
        relations.map((rel) => {
          const otherId = rel.source === node.id ? rel.target : rel.source;
          const other = nodesById[otherId];
          if (!other) return null;
          const meta = RELATION_TYPE_META[rel.type];

          return (
            <div
              key={rel.id}
              className="rounded-lg border border-[#e3d7c0] bg-white/90 px-3 py-2.5 space-y-1 transition-colors hover:border-[#bfa578]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0 border"
                    style={{
                      backgroundColor: meta.badgeBg,
                      borderColor: meta.badgeBorder,
                    }}
                    title={meta.label}
                  >
                    <RelationIcon type={rel.type} className="w-3 h-3" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedId(other.id)}
                    className="font-bold text-xs sm:text-sm hover:underline truncate cursor-pointer text-left"
                    style={{ color: other.primaryColor }}
                  >
                    {other.name}
                  </button>
                </div>
                <span
                  className="text-[10px] font-medium px-1.5 py-0.5 rounded border shrink-0"
                  style={{
                    backgroundColor: meta.badgeBg,
                    color: meta.badgeText,
                    borderColor: meta.badgeBorder,
                  }}
                >
                  {meta.label}
                </span>
              </div>
              <p className="text-xs text-[#4c4237] leading-relaxed pl-6">
                {rel.desc}
              </p>
            </div>
          );
        })
      )}
    </div>
  );

  return (
    <div className="space-y-4 animate-page-in">
      {/* Top Notice */}
      <div className="rounded-xl border border-[#d8cab0] bg-[#faf4e8] px-4 py-3 flex items-start gap-2 text-xs sm:text-sm text-[#4c4237] leading-relaxed">
        <Info className="w-4 h-4 text-[#8a6a38] shrink-0 mt-0.5" />
        <p>
          이야기 시작 시점(728년 1월 10일)의 관계입니다. 플레이에 따라 관계는 달라질 수 있습니다.
        </p>
      </div>

      {/* Controls Bar: Quick Focus + Filter Chips + Mobile List Toggle */}
      <div className="rounded-xl border border-[#d8cab0] bg-white/75 p-3 sm:p-3.5 space-y-2.5">
        {/* Quick Focus Chips + Mobile Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-[#7a6544] mr-0.5">
              빠른 선택
            </span>
            {QUICK_FOCUS_CHIPS.map((chip) => {
              const active = selectedId === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() =>
                    setSelectedId((prev) => (prev === chip.id ? null : chip.id))
                  }
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#8a6a38] text-[#fffaf0] border-[#8a6a38] shadow-xs'
                      : 'bg-[#faf4e8] text-[#5b4326] border-[#d8cab0] hover:bg-[#efe3cb]'
                  }`}
                >
                  ✦ {chip.label}
                </button>
              );
            })}
            {selectedId && (
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="px-2 py-1 rounded-lg text-[11px] text-[#6b5e4f] hover:text-[#2a241e] hover:bg-[#f2e8d5] transition-colors cursor-pointer"
              >
                선택 해제
              </button>
            )}
          </div>

          {/* Mobile (< 640px) List View Toggle */}
          <button
            type="button"
            onClick={() => {
              setMobileListMode((prev) => {
                const next = !prev;
                if (next && !selectedId) {
                  setSelectedId('npc-serena');
                }
                return next;
              });
            }}
            className={`sm:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              mobileListMode
                ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e]'
                : 'bg-[#faf4e8] text-[#4c3a25] border-[#cbb794]'
            }`}
          >
            {mobileListMode ? (
              <>
                <MapIcon className="w-3.5 h-3.5" />
                <span>관계도 맵으로 보기</span>
              </>
            ) : (
              <>
                <List className="w-3.5 h-3.5" />
                <span>목록으로 보기</span>
              </>
            )}
          </button>
        </div>

        {/* Relation Type Filter Chips */}
        <div
          className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#e8decb]"
          role="group"
          aria-label="관계 종류 필터"
        >
          <span className="text-[11px] font-semibold text-[#7a6544] mr-0.5">
            관계 선
          </span>
          {FILTER_CHIPS.map((chip) => {
            const active = activeFilter === chip.id;
            const meta =
              chip.id === 'all' ? null : RELATION_TYPE_META[chip.id];
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveFilter(chip.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2a241e] text-[#fbf7ee] border-[#2a241e]'
                    : 'bg-white text-[#4c4237] border-[#d8cab0] hover:bg-[#f5ecdb]'
                }`}
              >
                {meta && (
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: meta.stroke }}
                  />
                )}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MOBILE LIST MODE (<640px only when toggled on) */}
      {mobileListMode && (
        <div className="sm:hidden space-y-3 rounded-2xl border border-[#d8cab0] bg-[#fbf6ea] p-4">
          <div className="space-y-1.5">
            <label
              htmlFor="mobile-relation-character-select"
              className="block text-xs font-semibold text-[#5b4326]"
            >
              인물 선택
            </label>
            <select
              id="mobile-relation-character-select"
              value={effectiveDetailId ?? 'npc-serena'}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full rounded-lg border border-[#cbb794] bg-white px-3 py-2 text-sm text-[#2a241e] focus:outline-none focus:ring-2 focus:ring-[#9a7b46]"
            >
              {HOUSE_NPCS.map((group) => {
                const house = HOUSES.find((h) => h.key === group.house)!;
                if (group.members.length === 0) return null;
                return (
                  <optgroup key={group.house} label={house.name}>
                    {group.members.map((m) => (
                      <option key={`${group.house}-${m.id}`} value={m.id}>
                        {m.name} {m.principalId ? '✦' : ''}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </div>

          {selectedNode && (
            <div className="space-y-3 pt-1">
              <div
                className="rounded-xl border p-3.5 flex items-center justify-between gap-3"
                style={{
                  backgroundColor: selectedNode.paperColor,
                  borderColor: selectedNode.accentColor,
                }}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold opacity-80" style={{ color: selectedNode.primaryColor }}>
                    {selectedNode.houseName}
                  </div>
                  <div className="font-story text-base font-bold text-[#2a241e] truncate">
                    {selectedNode.name}{' '}
                    {selectedNode.isPrincipal && (
                      <span className="text-[#c9a259]">✦</span>
                    )}
                  </div>
                  <div className="text-xs text-[#5b4e40] truncate">
                    {selectedNode.meta}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenDetailProfile(selectedNode)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#fffaf0] shrink-0 cursor-pointer"
                  style={{ backgroundColor: selectedNode.primaryColor }}
                >
                  <span>상세 프로필</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="text-xs font-semibold text-[#6b5e4f]">
                관계 목록 ({selectedCharacterRelations.length}건)
              </div>
              {renderRelationList(selectedNode, selectedCharacterRelations)}
            </div>
          )}
        </div>
      )}

      {/* MAIN MAP + SIDE DETAIL PANEL (hidden on <640px only when mobileListMode is ON) */}
      <div className={mobileListMode ? 'hidden sm:block space-y-4' : 'space-y-4'}>
        <div
          className={`grid gap-4 items-start ${
            selectedId ? 'lg:grid-cols-[minmax(0,1fr)_280px]' : 'grid-cols-1'
          }`}
        >
          {/* SVG Relationship Map Canvas */}
          <div className="relative rounded-2xl border-2 border-[#cbb794] bg-[#f7efdf] overflow-hidden shadow-inner">
            {/* Top-Right Zoom / Pan Controls */}
            <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1 rounded-lg border border-[#cbb794] bg-[#faf4e8]/95 backdrop-blur-xs p-1 shadow-xs">
              <button
                type="button"
                onClick={handleZoomOut}
                className="p-1.5 rounded hover:bg-[#e9dcc2] text-[#4c3a25] transition-colors cursor-pointer"
                aria-label="축소"
                title="축소"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-code text-[10px] text-[#6b5e4f] w-9 text-center select-none">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                className="p-1.5 rounded hover:bg-[#e9dcc2] text-[#4c3a25] transition-colors cursor-pointer"
                aria-label="확대"
                title="확대"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleResetView}
                className="p-1.5 rounded hover:bg-[#e9dcc2] text-[#4c3a25] transition-colors cursor-pointer border-l border-[#dfd2ba] pl-2 ml-0.5"
                aria-label="전체 화면에 맞춤"
                title="화면에 맞춤"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Subtle Instruction Badge (Top-Left) */}
            <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none hidden sm:flex items-center gap-1.5 rounded-md bg-[#faf4e8]/90 border border-[#dfd2ba] px-2.5 py-1 text-[10px] text-[#6b5e4f]">
              <span>인물 클릭으로 관계 집중 · 드래그 이동 · 선에 마우스를 올려 설명 확인</span>
            </div>

            <svg
              ref={svgRef}
              viewBox={`${vbX} ${vbY} ${vbWidth} ${vbHeight}`}
              className={`w-full h-auto block select-none touch-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              role="img"
              aria-label="등장인물 관계도"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onClick={() => {
                if (dragRef.current.moved) return;
                setSelectedId(null);
              }}
            >
              <defs>
                <radialGradient id="rel-parchment-bg" cx="50%" cy="46%" r="65%">
                  <stop offset="0%" stopColor="#fdf9f0" />
                  <stop offset="70%" stopColor="#f5ecda" />
                  <stop offset="100%" stopColor="#ebe0c7" />
                </radialGradient>
                <filter id="rel-node-shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#2a241e" floodOpacity="0.18" />
                </filter>
                {nodes.map((node) => {
                  const r = node.isPrincipal ? PRINCIPAL_RADIUS : BASE_RADIUS;
                  return (
                    <clipPath key={`clip-${node.id}`} id={`clip-${node.id}`}>
                      <circle cx={node.x} cy={node.y} r={r - 2} />
                    </clipPath>
                  );
                })}
              </defs>

              {/* Parchment Backdrop */}
              <rect
                x={0}
                y={0}
                width={SVG_WIDTH}
                height={SVG_HEIGHT}
                fill="url(#rel-parchment-bg)"
              />

              {/* Subtle Compass / Divider Watermark */}
              <g opacity="0.14" stroke="#9a7b46" fill="none">
                <line x1="24" y1="418" x2="1216" y2="418" strokeDasharray="4 6" strokeWidth="1" />
                <circle cx="620" cy="418" r="18" strokeWidth="1" />
                <path d="M620 396 L620 440 M598 418 L642 418" strokeWidth="1" />
              </g>

              {/* 8 House Region Containers */}
              <g>
                {HOUSE_ZONES.map((zone) => {
                  const house = HOUSES.find((h) => h.key === zone.house)!;
                  return (
                    <g key={zone.house}>
                      <rect
                        x={zone.x}
                        y={zone.y}
                        width={zone.w}
                        height={zone.h}
                        rx={16}
                        fill={house.paperColor}
                        fillOpacity={0.78}
                        stroke={house.primaryColor}
                        strokeOpacity={0.28}
                        strokeWidth={1.5}
                      />
                      {/* Heraldic Crest Icon */}
                      <svg
                        x={zone.x + 12}
                        y={zone.y + 9}
                        width={20}
                        height={24}
                        overflow="visible"
                      >
                        <HeraldicCrest house={zone.house} className="w-full h-full" />
                      </svg>
                      {/* House Label */}
                      <text
                        x={zone.x + 38}
                        y={zone.y + 26}
                        fill={house.primaryColor}
                        fontSize={13}
                        fontWeight={700}
                        opacity={0.9}
                      >
                        {zone.title}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Relationship Edges Layer */}
              <g>
                {edgeGeometries.map(({ rel, d }) => {
                  const meta = RELATION_TYPE_META[rel.type];
                  const isHovered = hoveredEdgeId === rel.id;
                  const isConnected = selectedId ? connectedEdgeIds.has(rel.id) : true;
                  const opacity = isHovered ? 1 : selectedId ? (isConnected ? 0.95 : 0.16) : 0.78;
                  const strokeWidth = isHovered
                    ? meta.strokeWidth + 1.5
                    : selectedId && isConnected
                    ? meta.strokeWidth + 0.6
                    : meta.strokeWidth;

                  return (
                    <g
                      key={rel.id}
                      onMouseEnter={() => setHoveredEdgeId(rel.id)}
                      onMouseLeave={() =>
                        setHoveredEdgeId((prev) => (prev === rel.id ? null : prev))
                      }
                    >
                      <path
                        d={d}
                        fill="none"
                        stroke={meta.stroke}
                        strokeWidth={strokeWidth}
                        strokeDasharray={meta.dashArray}
                        strokeLinecap="round"
                        opacity={opacity}
                        className="transition-opacity duration-200"
                      />
                      {/* Invisible wide hit target for easy hover */}
                      <path
                        d={d}
                        fill="none"
                        stroke="transparent"
                        strokeWidth={14}
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (dragRef.current.moved) return;
                          setHoveredEdgeId(rel.id);
                        }}
                      />
                    </g>
                  );
                })}
              </g>

              {/* Character Nodes Layer */}
              <g>
                {nodes.map((node) => {
                  const r = node.isPrincipal ? PRINCIPAL_RADIUS : BASE_RADIUS;
                  const isSelected = selectedId === node.id;
                  const isHighlighted = selectedId
                    ? connectedNodeIds.has(node.id)
                    : true;
                  const nodeOpacity = isHighlighted ? 1 : 0.2;
                  const showImage =
                    Boolean(node.primaryImage) && !failedImages[node.id];

                  return (
                    <g
                      key={node.id}
                      opacity={nodeOpacity}
                      className="cursor-pointer transition-opacity duration-200"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (dragRef.current.moved) return;
                        setSelectedId((prev) => (prev === node.id ? null : node.id));
                      }}
                    >
                      {/* Outer Selection Ring */}
                      {isSelected && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={r + 6}
                          fill="none"
                          stroke="#c9a259"
                          strokeWidth={3}
                          strokeDasharray="5 3"
                        />
                      )}

                      {/* Base Medallion Circle */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={r}
                        fill={node.primaryColor}
                        filter="url(#rel-node-shadow)"
                      />

                      {/* Portrait or Initial Fallback */}
                      {showImage ? (
                        <image
                          href={node.primaryImage}
                          x={node.x - r}
                          y={node.y - r}
                          width={r * 2}
                          height={r * 2}
                          clipPath={`url(#clip-${node.id})`}
                          preserveAspectRatio="xMidYMin slice"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [node.id]: true }))
                          }
                        />
                      ) : (
                        <g>
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={r - 4}
                            fill="none"
                            stroke={node.accentColor}
                            strokeOpacity={0.5}
                            strokeWidth={1.2}
                          />
                          <text
                            x={node.x}
                            y={node.y + (node.isPrincipal ? 8 : 6)}
                            textAnchor="middle"
                            fill="#f8ecd2"
                            fontSize={node.isPrincipal ? 22 : 17}
                            fontWeight={700}
                            fontFamily="Georgia, serif"
                          >
                            {node.initial}
                          </text>
                        </g>
                      )}

                      {/* House Primary Color Border Ring */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={r}
                        fill="none"
                        stroke={isSelected ? '#c9a259' : node.primaryColor}
                        strokeWidth={node.isPrincipal ? 3.5 : 2.8}
                      />

                      {/* Principal 5 Star Badge (✦) */}
                      {node.isPrincipal && (
                        <g transform={`translate(${node.x + r - 6}, ${node.y - r + 6})`}>
                          <circle
                            cx={0}
                            cy={0}
                            r={10}
                            fill="#2a241e"
                            stroke="#d8be86"
                            strokeWidth={1.5}
                          />
                          <text
                            x={0}
                            y={4}
                            textAnchor="middle"
                            fill="#f2d68d"
                            fontSize={12}
                            fontWeight={700}
                          >
                            ✦
                          </text>
                        </g>
                      )}

                      {/* Dual-House Crest Badge (에버하르트 후작가 출신 표시) */}
                      {node.id === 'npc-sylvester' && (
                        <g transform={`translate(${node.x + r - 6}, ${node.y - r - 6})`}>
                          <title>에버하르트 후작가 장남 · 북부대공가 소속</title>
                          <circle
                            cx={11}
                            cy={13}
                            r={12}
                            fill="#faf4e8"
                            stroke="#4c3865"
                            strokeWidth={1.2}
                            opacity={0.96}
                          />
                          <svg x={2.5} y={2} width={17} height={21} viewBox="0 0 17 21">
                            <HeraldicCrest house="eberhardt" className="w-full h-full" />
                          </svg>
                        </g>
                      )}

                      {/* Character Name Label */}
                      <text
                        x={node.x}
                        y={node.y + r + 16}
                        textAnchor="middle"
                        fill="#2a241e"
                        fontSize={node.isPrincipal ? 13.5 : 12}
                        fontWeight={node.isPrincipal || isSelected ? 700 : 600}
                        stroke="#faf4e8"
                        strokeWidth={4}
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        {node.shortName}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Selected Character Connected Edge Short Labels */}
              {selectedId && (
                <g pointerEvents="none">
                  {edgeGeometries
                    .filter(
                      ({ rel }) =>
                        connectedEdgeIds.has(rel.id) && rel.id !== hoveredEdgeId
                    )
                    .map(({ rel, midX, midY }) => {
                      const meta = RELATION_TYPE_META[rel.type];
                      const label = meta.shortLabel;
                      const pillW = label.length * 11 + 14;
                      return (
                        <g key={`lbl-${rel.id}`} transform={`translate(${midX}, ${midY})`}>
                          <rect
                            x={-pillW / 2}
                            y={-10}
                            width={pillW}
                            height={20}
                            rx={6}
                            fill={meta.badgeBg}
                            stroke={meta.badgeBorder}
                            strokeWidth={1.2}
                          />
                          <text
                            x={0}
                            y={4}
                            textAnchor="middle"
                            fill={meta.badgeText}
                            fontSize={10.5}
                            fontWeight={700}
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}
                </g>
              )}

              {/* Hovered Edge Full Description Tooltip (Always On Top) */}
              {hoveredEdgeItem && (() => {
                const { rel, s, t, midX, midY } = hoveredEdgeItem;
                const meta = RELATION_TYPE_META[rel.type];
                const headerLine = `${s.shortName} — ${t.shortName} · ${meta.label}`;
                const descLine = rel.desc;
                const maxChars = Math.max(headerLine.length, descLine.length);
                const boxW = Math.min(340, Math.max(175, maxChars * 9.2 + 24));
                const boxH = 46;
                const clampedX = Math.max(
                  boxW / 2 + 10,
                  Math.min(SVG_WIDTH - boxW / 2 - 10, midX)
                );
                const clampedY = Math.max(
                  boxH / 2 + 10,
                  Math.min(SVG_HEIGHT - boxH / 2 - 10, midY - 18)
                );

                return (
                  <g
                    pointerEvents="none"
                    transform={`translate(${clampedX}, ${clampedY})`}
                  >
                    <rect
                      x={-boxW / 2}
                      y={-boxH / 2}
                      width={boxW}
                      height={boxH}
                      rx={8}
                      fill="#231e19"
                      fillOpacity={0.95}
                      stroke={meta.stroke}
                      strokeWidth={1.6}
                    />
                    <text
                      x={0}
                      y={-5}
                      textAnchor="middle"
                      fill="#e5cf9c"
                      fontSize={11}
                      fontWeight={700}
                    >
                      {headerLine}
                    </text>
                    <text
                      x={0}
                      y={13}
                      textAnchor="middle"
                      fill="#f9f3e6"
                      fontSize={11.5}
                    >
                      {descLine}
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>

          {/* Right Side Detail Panel (Desktop: right column, Mobile: below map) */}
          {selectedId && selectedNode && (
            <aside
              aria-label={`${selectedNode.name} 관계 상세`}
              className="rounded-2xl border-2 bg-[#fbf6ea] overflow-hidden shadow-sm animate-page-in"
              style={{ borderColor: selectedNode.accentColor }}
            >
              {/* Panel Header */}
              <div
                className="px-4 py-3.5 text-[#fff4de] flex items-start justify-between gap-2"
                style={{ backgroundColor: selectedNode.primaryColor }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#e5cf9c]/80 shrink-0 bg-black/20 flex items-center justify-center">
                    {selectedNode.primaryImage && !failedImages[selectedNode.id] ? (
                      <img
                        src={selectedNode.primaryImage}
                        alt={selectedNode.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-story text-base font-bold text-[#f8ecd2]">
                        {selectedNode.initial}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] opacity-80 truncate">
                      {selectedNode.houseName}
                    </div>
                    <h4 className="font-story text-base font-bold leading-snug truncate flex items-center gap-1">
                      <span className="truncate">{selectedNode.name}</span>
                      {selectedNode.isPrincipal && (
                        <span className="text-[#f2d68d] text-xs shrink-0">✦</span>
                      )}
                    </h4>
                    <div className="text-[11px] opacity-85 truncate">
                      {selectedNode.meta}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="p-1 rounded-md bg-white/10 hover:bg-white/25 text-[#fff4de] transition-colors shrink-0 cursor-pointer"
                  aria-label="선택 닫기"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Panel Body */}
              <div className="p-3.5 space-y-3">
                <button
                  type="button"
                  onClick={() => handleOpenDetailProfile(selectedNode)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#fffaf0] transition-opacity hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: selectedNode.primaryColor }}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>
                    {selectedNode.isPrincipal
                      ? '상세 프로필 (03 주요 인물)'
                      : '상세 프로필'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center justify-between text-xs text-[#6b5e4f] pt-1 border-t border-[#e4d8c1]">
                  <span className="font-semibold text-[#4c3a25]">
                    연결된 관계 ({selectedCharacterRelations.length}건)
                  </span>
                  <span className="text-[10px]">상대 이름 클릭 시 이동</span>
                </div>

                <div className="max-h-[420px] overflow-y-auto codex-scroll pr-0.5">
                  {renderRelationList(selectedNode, selectedCharacterRelations)}
                </div>
              </div>
            </aside>
          )}
        </div>

        {/* Always-Visible Legend Below Map */}
        <div className="rounded-xl border border-[#d8cab0] bg-white/80 px-4 py-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#7a6544]">
            <span className="font-semibold">
              관계선 범례 · LEGEND (총 {CHARACTER_RELATIONS.length}개)
            </span>
            <span>✦ 표시는 주역 5인 (클릭 후 상세 프로필로 이동 가능)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {RELATION_LEGEND_ORDER.map((type) => {
              const meta = RELATION_TYPE_META[type];
              return (
                <div
                  key={type}
                  className="flex items-center gap-2 text-xs text-[#2a241e]"
                >
                  <svg
                    width={28}
                    height={10}
                    viewBox="0 0 28 10"
                    className="shrink-0"
                    aria-hidden="true"
                  >
                    <line
                      x1={1}
                      y1={5}
                      x2={27}
                      y2={5}
                      stroke={meta.stroke}
                      strokeWidth={meta.strokeWidth}
                      strokeDasharray={meta.dashArray}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="font-medium whitespace-nowrap">{meta.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
