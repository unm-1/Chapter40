import { useState } from 'react';
import {
  Anchor,
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronRight,
  Compass,
  Crown,
  Droplets,
  Flame,
  Globe,
  Landmark,
  MapPin,
  Moon,
  Mountain,
  Shield,
  Snowflake,
  Sparkles,
  Sun,
  Wheat,
  Wind,
  X,
} from 'lucide-react';
import { HOUSES, type ChapterId, type HouseKey } from '../../data/lore';
import { HeraldicCrest } from '../HeraldicCrest';
import { InteractiveAtlasMap } from '../InteractiveAtlasMap';
import { ChapterHeader, GreyNote } from './ChapterShared';

type WorldTab = 'atlas' | 'houses' | 'arcana' | 'society';

interface WorldChapterProps {
  onNavigate: (chapter: ChapterId) => void;
}

const WORLD_TABS: { id: WorldTab; label: string; icon: typeof Shield }[] = [
  { id: 'atlas', label: '대륙 지도 · 영토', icon: Compass },
  { id: 'houses', label: '여덟 가문과 세력', icon: Shield },
  { id: 'arcana', label: '마력과 마법', icon: Sparkles },
  { id: 'society', label: '신분 · 문화 · 신앙 · 장소', icon: Landmark },
];

const MAGIC_AFFINITIES = [
  { name: '화염', icon: Flame, color: 'text-[#b54434]' },
  { name: '수류', icon: Droplets, color: 'text-[#2b628c]' },
  { name: '풍류', icon: Wind, color: 'text-[#3c7a6b]' },
  { name: '대지', icon: Mountain, color: 'text-[#6e5539]' },
  { name: '광휘', icon: Sun, color: 'text-[#b38528]' },
  { name: '음영', icon: Moon, color: 'text-[#4f3d6b]' },
  { name: '무속성', icon: Sparkles, color: 'text-[#5b564e]' },
];

const RANKS = ['견습', '초급', '중급', '상급', '대마법사'];

const ANNUAL_EVENTS = [
  { month: '1월', title: '황태자 탄신 연회(17일)', attendees: '황실과 중앙 귀족' },
  { month: '2월', title: '북부 대공 상경', attendees: '카이제르와 북부 측근' },
  { month: '3월', title: '건국제', attendees: '전 귀족, 루멘 축복 미사, 기사 시합' },
  { month: '4월', title: '사교 시즌', attendees: '살롱과 오페라, 영애·영식들' },
  { month: '5월', title: '루멘 자선', attendees: '엘리나, 황후, 리디아' },
  { month: '6월', title: '유리온실 정원 연회', attendees: '황녀들, 에버하르트' },
  { month: '7월', title: '별궁 피서', attendees: '황족' },
  { month: '8월', title: '영지 순시', attendees: '북부성, 서부 곡창' },
  { month: '9월', title: '수확·예산 회의', attendees: '가주들과 재무대신' },
  { month: '10월', title: '사냥대회', attendees: '기사단' },
  { month: '11월', title: '외국 사절 · 마도구 박람회', attendees: '몽테르, 에버하르트' },
  { month: '12월', title: '광휘제', attendees: '루멘 대성전, 전원' },
];

export function WorldChapter({ onNavigate }: WorldChapterProps) {
  const [tab, setTab] = useState<WorldTab>('atlas');
  const [selectedHouse, setSelectedHouse] = useState<HouseKey>('arden');
  const [mapZoomOpen, setMapZoomOpen] = useState(false);

  const activeHouse = HOUSES.find((h) => h.key === selectedHouse) ?? HOUSES[0];

  return (
    <div className="space-y-6">
      <ChapterHeader
        folio="05 / THE WORLD"
        title="ETHERIA & ARDEN"
        subtitle="에테리아 대륙 · 아르덴 제국 · 황력 728년 · 수도 에델하임"
        icon={<Globe className="w-3.5 h-3.5" />}
      />

      <p className="text-sm sm:text-base leading-relaxed text-[#2a241e]">
        에테리아 대륙의 아르덴 제국. 황실과 대영지를 보유한 귀족 가문들이 정치적 균형을 이루며, 북부대공령 또한 독자적인 군사력을 갖추고 있다. 근세~19세기 유럽풍의 문화, 정략혼과 신분제, 희소한 마법과 태양신 루멘의 신앙이 공존한다.
      </p>

      {/* Clean Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-[#d8cab0] pb-3" role="tablist">
        {WORLD_TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-[#2a241e] text-[#fbf7ee] shadow-sm'
                  : 'bg-white/60 text-[#5a4e40] border border-[#d8cab0] hover:bg-[#f3ead7]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Eight Great Houses */}
      {tab === 'houses' && (
        <div className="space-y-5 animate-page-in">
          <div className="rounded-2xl border border-[#d8cab0] bg-gradient-to-b from-[#fffdf7] to-[#efe3ca] p-4 sm:p-5">
            <div className="text-center text-[11px] font-code tracking-[0.18em] uppercase text-[#8a6a38] mb-4">
              THE GREAT HOUSES · 제국의 여덟 문장 (문장을 눌러 가문 정보 보기)
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {HOUSES.map((h) => {
                const isSelected = h.key === selectedHouse;
                return (
                  <button
                    key={h.key}
                    type="button"
                    onClick={() => setSelectedHouse(h.key as HouseKey)}
                    className={`flex flex-col items-center p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#2a241e] text-[#fbf7ee] border-[#9a7b46] shadow-md -translate-y-0.5'
                        : 'bg-white/65 border-transparent hover:border-[#cbb894] hover:bg-white'
                    }`}
                  >
                    <HeraldicCrest
                      house={h.key as HouseKey}
                      className="w-10 h-12 sm:w-12 sm:h-15"
                    />
                    <span className="mt-1.5 text-[11px] font-semibold leading-tight text-center">
                      {h.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected House Dossier */}
          <div
            key={activeHouse.key}
            className="rounded-2xl border p-5 sm:p-6 space-y-4 animate-page-in"
            style={{
              backgroundColor: activeHouse.paperColor,
              borderColor: activeHouse.accentColor,
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="shrink-0 flex items-center justify-center">
                <HeraldicCrest
                  house={activeHouse.key as HouseKey}
                  className="w-20 h-24 drop-shadow"
                  label={`${activeHouse.name} 문장`}
                />
              </div>
              <div className="space-y-1 flex-1 min-w-0">
                <div className="text-[11px] font-code tracking-widest uppercase text-[#6b5e4f]">
                  {activeHouse.enName} · {activeHouse.keywords}
                </div>
                <h3
                  className="font-story text-2xl font-bold"
                  style={{ color: activeHouse.primaryColor }}
                >
                  {activeHouse.name}
                </h3>
                <div className="text-xs font-medium text-[#5c4f41]">
                  문장: {activeHouse.crestName}
                </div>
                <p className="font-story italic text-sm text-[#4c4237] pt-1">
                  ❝ {activeHouse.motto} ❞
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#2a241e] pt-1 border-t border-black/10">
              {activeHouse.summary}
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onNavigate('characters')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline cursor-pointer"
                style={{ color: activeHouse.primaryColor }}
              >
                <span>가문별 인물록에서 소속 인물 보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Lumen Temple Card */}
          <div className="rounded-xl border border-[#e0d4b3] bg-[#f7f0dd] p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-[#867349] text-[#fbf5e7]">
                <Sun className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm text-[#5d4d2c]">
                  루멘 신전 (제9세력)
                </div>
                <div className="text-xs text-[#6e5f44]">
                  독립 신권 · 혼인 · 장례 · 대관 · 치료 · 자선
                </div>
              </div>
            </div>
          </div>

          <GreyNote label="Grey · political notes">
            <p>세력이 아홉이나 되는데 연애만 하겠다고? 뭐, 네 선택이지.</p>
          </GreyNote>
        </div>
      )}

      {/* Tab 1: Interactive RPG Atlas & Flying Avian Messengers */}
      {tab === 'atlas' && (
        <div className="space-y-5 animate-page-in">
          <InteractiveAtlasMap
            selectedHouse={selectedHouse}
            onSelectHouse={setSelectedHouse}
            onNavigate={onNavigate}
            onOpenZoom={() => setMapZoomOpen(true)}
          />

          {/* Key Regional Highlights */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/70 flex items-start gap-3">
              <Crown className="w-5 h-5 text-[#192f49] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm">황실과 수도 · 에델하임</div>
                <div className="text-xs text-[#6b5e4f] mt-0.5">
                  제국의 수도 · 황궁 · 정무와 외교의 중심
                </div>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/70 flex items-start gap-3">
              <Snowflake className="w-5 h-5 text-[#303d4a] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm">북부 대공령 · 아이스펠</div>
                <div className="text-xs text-[#6b5e4f] mt-0.5">
                  아이젠하르트 대공령 · 북부군과 아이젠 고원 마석·철광 자원
                </div>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/70 flex items-start gap-3">
              <Wheat className="w-5 h-5 text-[#66283d] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm">농업·국경 영지</div>
                <div className="text-xs text-[#6b5e4f] mt-0.5">
                  벨렌 평야(발렌티아 곡물 영지) · 노르하임(로젠베르크 국경)
                </div>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/70 flex items-start gap-3">
              <Anchor className="w-5 h-5 text-[#203b58] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm">무역·연구·기타 영지</div>
                <div className="text-xs text-[#6b5e4f] mt-0.5">
                  몽테르 해운 · 에버하르트 마법 연구 · 베른 백작령 · 로웰 남작령
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/60 space-y-2">
            <div className="text-xs font-semibold tracking-wider text-[#8a6a38]">
              NEIGHBOURING STATES · 주변 국가 및 세력
            </div>
            <p className="text-sm text-[#2a241e]">
              아르덴 제국 외 대륙 내 주요 국가: 노르덴 · 벨로아 · 아스테르 · 세레니아 · 루멘 신전령
            </p>
          </div>

          <GreyNote label="Grey · atlas notes">
            <p>대륙이 이렇게 넓은데 우리 악녀님은 왜 황태자 일정표만 보고 사셨을까?</p>
          </GreyNote>
        </div>
      )}

      {/* Tab 3: Arcana */}
      {tab === 'arcana' && (
        <div className="space-y-5 animate-page-in">
          <p className="text-sm sm:text-base leading-relaxed text-[#2a241e]">
            마법은 타고난 마나 그릇과 수년의 술식 연구가 있어야 쓸 수 있다. 일반인은 마법을 쓰지 못하고, 비싼 마도구나 묘약으로만 마법을 접한다. 마법을 다루는 사람은 마법사, 기사, 신관뿐이며, 마법은 모든 문제를 해결하는 만능의 힘이 아니다.
          </p>

          <div className="rounded-xl border border-[#d8cab0] bg-white/70 p-5 space-y-4">
            <div className="text-xs font-semibold tracking-wider text-[#8a6a38]">
              MAGIC AFFINITIES · 7대 마법 속성
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {MAGIC_AFFINITIES.map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.name}
                    className="p-3 rounded-xl border border-[#e2d6be] bg-[#faf4e8] flex flex-col items-center text-center gap-1.5"
                  >
                    <Icon className={`w-5 h-5 ${m.color}`} />
                    <span className="text-xs font-semibold text-[#2a241e]">
                      {m.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#d8cab0] bg-white/70 p-5 space-y-3">
            <div className="text-xs font-semibold tracking-wider text-[#8a6a38]">
              MAGIC RANKS · 위계 단계
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#2a241e]">
              {RANKS.map((rank, i) => (
                <div key={rank} className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-[#f2e8d2] border border-[#d8cab0]">
                    {rank}
                  </span>
                  {i < RANKS.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-[#9a7b46]" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/65">
              <div className="text-xs font-semibold text-[#6b5e4f]">마력핵 · 회로</div>
              <div className="text-sm text-[#2a241e] mt-1 leading-relaxed">
                마력과 그 흐름에 관한 신체·술식 체계
              </div>
            </div>
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/65">
              <div className="text-xs font-semibold text-[#6b5e4f]">마석 · 마도구</div>
              <div className="text-sm text-[#2a241e] mt-1 leading-relaxed">
                마력을 활용하는 핵심 자원과 도구
              </div>
            </div>
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/65">
              <div className="text-xs font-semibold text-[#6b5e4f]">마법관리국</div>
              <div className="text-sm text-[#2a241e] mt-1 leading-relaxed">
                제국의 마법 관련 공식 행정 기관
              </div>
            </div>
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/65">
              <div className="text-xs font-semibold text-[#6b5e4f]">기사와 오러</div>
              <div className="text-sm text-[#2a241e] mt-1 leading-relaxed">
                기사 대부분은 검술과 체력으로 싸운다. 기사단장급 소수만 몸과 검에 마나를 두르는 오러를 쓴다.
              </div>
            </div>
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/65">
              <div className="text-xs font-semibold text-[#6b5e4f]">루멘 신관</div>
              <div className="text-sm text-[#2a241e] mt-1 leading-relaxed">
                태양신 루멘의 신관은 신성력으로 치유와 축복을 돕는다. 기적을 일으키거나 저주를 풀지는 못한다.
              </div>
            </div>
            <div className="p-4 rounded-xl border border-[#d8cab0] bg-white/65">
              <div className="text-xs font-semibold text-[#6b5e4f]">마도구가 비싼 이유</div>
              <div className="text-sm text-[#2a241e] mt-1 leading-relaxed">
                마법사가 손으로 회로를 새겨 만들고, 마석은 쓸수록 닳는다. 그래서 마도구는 부유층의 사치품이고 가품도 흔하다.
              </div>
            </div>
          </div>

          <p className="text-xs text-[#8f3d35] font-medium">
            ※ 독심 · 소생 · 빙의 자동 감지는 불가능합니다.
          </p>

          <GreyNote label="Grey · arcana notes">
            <p>마법이 있다고 뭐든 해결되진 않아. 그랬으면 180화까지 쓸 필요도 없었겠지.</p>
          </GreyNote>
        </div>
      )}

      {/* Tab 4: Etiquette, Culture, Faith, Locations */}
      {tab === 'society' && (
        <div className="space-y-5 animate-page-in">
          {/* Etiquette */}
          <div className="rounded-xl border border-[#d8cab0] bg-white/70 p-5 space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sm text-[#2a241e]">
              <Crown className="w-4 h-4 text-[#9a7b46]" />
              <span>신분과 호칭 · ETIQUETTE</span>
            </div>
            <p className="text-xs sm:text-sm text-[#5b4e40]">
              황제·황후 → 황태자·황족 → 대공 → 공작 → 후작 → 백작 → 자작 → 남작 → 평민 (대공은 북부대공령의 가주 지위)
            </p>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm pt-1">
              {[
                ['폐하', '황제 · 황후'],
                ['전하', '황태자 · 황족 · 대공'],
                ['각하', '공작'],
                ['공자 · 공녀', '공작의 자녀'],
                ['영식 · 영애', '기타 귀족의 자녀'],
                ['아가씨', '사용인이 공녀를 부르는 호칭'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between py-1.5 border-b border-dotted border-[#d8cab0]"
                >
                  <span className="font-semibold text-[#5b4326]">{k}</span>
                  <span className="text-[#2a241e]">{v}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#6b5e4f]">
              황궁 출입과 알현에는 허가가 필요합니다. 약혼은 혼인이나 애정의 의무를 의미하지 않습니다.
            </p>
          </div>

          {/* Culture & Faith */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#d8cab0] bg-white/70 p-5 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#2a241e]">
                <Building2 className="w-4 h-4 text-[#9a7b46]" />
                <span>문화와 생활 · DAILY LIFE</span>
              </div>
              <p className="text-sm text-[#2a241e] leading-relaxed">
                무도회, 티파티, 살롱, 오페라, 사냥, 건국제와 자선 행사. 마차와 편지, 신문, 회중시계가 있는 시대. 마력등 같은 마도구는 부유층의 사치품이다. 귀족 여성도 재산을 소유하거나 상속할 수 있습니다. 마법은 치료·통신·보호 등에 제한적으로 쓰이며 재능과 훈련이 필요합니다.
              </p>
              <p className="text-xs text-[#6b5e4f] pt-1">
                화폐: 1금화 = 100은화 = 10,000동화. 마도구는 1~50금화.
              </p>
            </div>

            <div className="rounded-xl border border-[#e0d4b3] bg-[#f7f0dd] p-5 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#5d4d2c]">
                <Sun className="w-4 h-4 text-[#b38528]" />
                <span>신앙과 종교 · 태양신 루멘</span>
              </div>
              <p className="text-xs text-[#6e5f44]">
                경전 《광휘서》 · 원형 태양 문장
              </p>
              <p className="text-sm text-[#2a241e] leading-relaxed">
                루멘 신전은 혼인·장례·대관·치료·자선에 관여한다. 황권과 종교권은 구별되며 루멘 신전령이 존재한다. 북부 고신앙, 해양신앙, 정령신앙도 전해지며 실재 여부는 단정할 수 없다.
              </p>
            </div>
          </div>

          {/* Annual Events Calendar */}
          <div className="rounded-xl border border-[#d8cab0] bg-white/70 p-5 space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sm text-[#2a241e]">
              <CalendarDays className="w-4 h-4 text-[#9a7b46]" />
              <span>연간 행사 달력 · ANNUAL EVENTS</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {ANNUAL_EVENTS.map((ev) => (
                <div
                  key={ev.month}
                  className="p-3 rounded-lg bg-[#faf4e8] border border-[#e5dac3] space-y-1"
                >
                  <div className="font-code text-[11px] font-semibold text-[#8a6a38]">
                    {ev.month}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#2a241e] leading-snug">
                    {ev.title}
                  </div>
                  <div className="text-[11px] text-[#5b4e40] leading-relaxed">
                    {ev.attendees}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#6b5e4f] pt-0.5">
              행사는 해마다 한 번씩 열립니다. 참석은 신분과 관계에 따라 달라지며, 모든 인물이 매번 등장하지는 않습니다.
            </p>
          </div>

          {/* Locations */}
          <div className="rounded-xl border border-[#d8cab0] bg-white/70 p-5 space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sm text-[#2a241e]">
              <MapPin className="w-4 h-4 text-[#8f3d35]" />
              <span>주요 장소 · LOCATIONS</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {[
                ['황궁', '알현실 · 귀족회의실 · 연회장 · 황후궁'],
                ['동궁전', '루시안의 집무실 · 서재 · 응접실 · 정원 · 훈련장'],
                ['공작저', '당신의 침실 · 드레스룸 · 온실 · 도서관 · 가족식당'],
                ['에델하임', '부티크 · 보석상 · 카페 · 오페라 · 시장 · 은행'],
                ['그 외', '황실 유리온실 · 루멘대성전 · 사냥터 · 별궁 · 영지와 마을'],
                ['북부', '아이스펠 · 아이젠하르트 대공령'],
              ].map(([place, desc]) => (
                <div
                  key={place}
                  className="p-3 rounded-lg bg-[#faf4e8] border border-[#e5dac3]"
                >
                  <div className="font-semibold text-xs text-[#8a6a38]">
                    {place}
                  </div>
                  <div className="text-xs sm:text-sm text-[#2a241e] mt-0.5">
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <GreyNote>
            <p>차 한 잔에 음모가 세 개야. 이래서 내가 귀족사회를 좋아한다니까.</p>
          </GreyNote>
        </div>
      )}

      {/* Interactive Map Lightbox Modal */}
      {mapZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-3 sm:p-5 flex items-center justify-center"
          onClick={() => setMapZoomOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] overflow-y-auto codex-scroll bg-[#f7efe0] rounded-2xl border-2 border-[#9a7b46] p-3 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#d8cab0]">
              <div className="font-story text-lg sm:text-xl font-bold text-[#2a241e]">
                에테리아 대륙 상세 지도 · 가문 &amp; 전서조 관측
              </div>
              <button
                type="button"
                onClick={() => setMapZoomOpen(false)}
                aria-label="지도 닫기"
                className="p-2 rounded-full bg-[#2a241e] text-[#fbf7ee] hover:bg-[#3f372e] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <InteractiveAtlasMap
              selectedHouse={selectedHouse}
              onSelectHouse={setSelectedHouse}
              onNavigate={(ch) => {
                setMapZoomOpen(false);
                onNavigate(ch);
              }}
              compact
            />
          </div>
        </div>
      )}
    </div>
  );
}
