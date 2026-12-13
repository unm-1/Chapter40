export type RelationType =
  | 'family'
  | 'loyal'
  | 'friend'
  | 'rival'
  | 'tension'
  | 'potential';

export interface CharacterRelation {
  id: string;
  source: string;
  target: string;
  type: RelationType;
  desc: string;
}

export interface RelationTypeMeta {
  type: RelationType;
  label: string;
  shortLabel: string;
  stroke: string;
  strokeWidth: number;
  dashArray?: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
}

export const RELATION_TYPE_META: Record<RelationType, RelationTypeMeta> = {
  family: {
    type: 'family',
    label: '가족',
    shortLabel: '가족',
    stroke: '#b8892d',
    strokeWidth: 3.1,
    badgeBg: '#fbf2dc',
    badgeText: '#825d15',
    badgeBorder: '#dcc07d',
  },
  loyal: {
    type: 'loyal',
    label: '충성·주종',
    shortLabel: '충성',
    stroke: '#254a78',
    strokeWidth: 2.3,
    badgeBg: '#e8eff7',
    badgeText: '#1e3e66',
    badgeBorder: '#adc3dc',
  },
  friend: {
    type: 'friend',
    label: '우호·친분',
    shortLabel: '우호',
    stroke: '#2d7a4d',
    strokeWidth: 2.3,
    badgeBg: '#e7f4ec',
    badgeText: '#215c3a',
    badgeBorder: '#a8d3b9',
  },
  rival: {
    type: 'rival',
    label: '경쟁·견제',
    shortLabel: '경쟁',
    stroke: '#cf6a1e',
    strokeWidth: 2.3,
    dashArray: '7 4',
    badgeBg: '#fcf0e4',
    badgeText: '#9c4c12',
    badgeBorder: '#e6b88e',
  },
  tension: {
    type: 'tension',
    label: '불화·경계',
    shortLabel: '불화',
    stroke: '#b83535',
    strokeWidth: 2.3,
    dashArray: '5 4',
    badgeBg: '#faeaea',
    badgeText: '#8f2626',
    badgeBorder: '#dfa5a5',
  },
  potential: {
    type: 'potential',
    label: '미접촉·가능성',
    shortLabel: '미접촉',
    stroke: '#7e776c',
    strokeWidth: 1.6,
    dashArray: '3 4',
    badgeBg: '#f1eee8',
    badgeText: '#5e584e',
    badgeBorder: '#cbc4b8',
  },
};

export const RELATION_LEGEND_ORDER: RelationType[] = [
  'family',
  'loyal',
  'friend',
  'rival',
  'tension',
  'potential',
];

export const CHARACTER_RELATIONS: CharacterRelation[] = [
  // 황실·로젠베르크
  {
    id: 'rel-leopold-lucian',
    source: 'npc-leopold',
    target: 'npc-lucian',
    type: 'family',
    desc: '부자. 후계자로 신뢰하지만 엄격함',
  },
  {
    id: 'rel-adelaide-lucian',
    source: 'npc-adelaide',
    target: 'npc-lucian',
    type: 'family',
    desc: '모자. 가장 친밀함',
  },
  {
    id: 'rel-leopold-adelaide',
    source: 'npc-leopold',
    target: 'npc-adelaide',
    type: 'family',
    desc: '부부이자 정치적 동반자',
  },
  {
    id: 'rel-lucian-edwin',
    source: 'npc-lucian',
    target: 'npc-edwin',
    type: 'loyal',
    desc: '소꿉친구이자 오른팔',
  },
  {
    id: 'rel-lucian-kyle',
    source: 'npc-lucian',
    target: 'npc-kyle',
    type: 'loyal',
    desc: '동궁기사단장, 충성',
  },
  {
    id: 'rel-edwin-kyle',
    source: 'npc-edwin',
    target: 'npc-kyle',
    type: 'family',
    desc: '형제. 티격태격하지만 우애 깊음',
  },
  {
    id: 'rel-adelaide-edwin',
    source: 'npc-adelaide',
    target: 'npc-edwin',
    type: 'friend',
    desc: '아들처럼 아낌',
  },
  {
    id: 'rel-adelaide-kyle',
    source: 'npc-adelaide',
    target: 'npc-kyle',
    type: 'friend',
    desc: '아들처럼 아낌',
  },
  {
    id: 'rel-leopold-cassian',
    source: 'npc-leopold',
    target: 'npc-cassian',
    type: 'rival',
    desc: '겉으로는 협력, 속으로는 견제',
  },
  {
    id: 'rel-adelaide-violetta',
    source: 'npc-adelaide',
    target: 'npc-violetta',
    type: 'rival',
    desc: '사교계 경쟁',
  },

  // 발렌티아
  {
    id: 'rel-cassian-violetta',
    source: 'npc-cassian',
    target: 'npc-violetta',
    type: 'family',
    desc: '부부. 금슬 좋음',
  },
  {
    id: 'rel-cassian-serena',
    source: 'npc-cassian',
    target: 'npc-serena',
    type: 'family',
    desc: '딸바보. 악행을 수습해 옴',
  },
  {
    id: 'rel-violetta-serena',
    source: 'npc-violetta',
    target: 'npc-serena',
    type: 'family',
    desc: '과보호. 사치를 묵인',
  },
  {
    id: 'rel-raphael-serena',
    source: 'npc-raphael',
    target: 'npc-serena',
    type: 'family',
    desc: '남매. 횡포는 혐오하지만 바깥 위협엔 보호',
  },
  {
    id: 'rel-cassian-raphael',
    source: 'npc-cassian',
    target: 'npc-raphael',
    type: 'family',
    desc: '부자. 후계 문제로 충돌',
  },
  {
    id: 'rel-raphael-marcel',
    source: 'npc-raphael',
    target: 'npc-marcel',
    type: 'friend',
    desc: '어린 시절 스승, 유일하게 존중',
  },
  {
    id: 'rel-raphael-mila',
    source: 'npc-raphael',
    target: 'npc-mila',
    type: 'friend',
    desc: '몰래 감싸 줌',
  },
  {
    id: 'rel-mila-marcel',
    source: 'npc-mila',
    target: 'npc-marcel',
    type: 'friend',
    desc: '아버지처럼 따름',
  },
  {
    id: 'rel-mila-serena',
    source: 'npc-mila',
    target: 'npc-serena',
    type: 'tension',
    desc: '전속 하녀. 아가씨를 두려워함',
  },
  {
    id: 'rel-marcel-cassian',
    source: 'npc-marcel',
    target: 'npc-cassian',
    type: 'loyal',
    desc: '30년 근속 집사',
  },

  // 세레나 주변
  {
    id: 'rel-lucian-serena',
    source: 'npc-lucian',
    target: 'npc-serena',
    type: 'tension',
    desc: '12년 정략 약혼. 현재 냉담·불신',
  },
  {
    id: 'rel-adelaide-serena',
    source: 'npc-adelaide',
    target: 'npc-serena',
    type: 'tension',
    desc: '세레나의 위선을 알고 있음',
  },
  {
    id: 'rel-edwin-serena',
    source: 'npc-edwin',
    target: 'npc-serena',
    type: 'tension',
    desc: '측근 매수를 적발함',
  },
  {
    id: 'rel-kyle-serena',
    source: 'npc-kyle',
    target: 'npc-serena',
    type: 'tension',
    desc: '모욕당한 적 있음',
  },
  {
    id: 'rel-kaiser-serena',
    source: 'npc-kaiser',
    target: 'npc-serena',
    type: 'potential',
    desc: '미접촉. 악평만 알고 경계',
  },
  {
    id: 'rel-cecilia-serena',
    source: 'npc-cecilia',
    target: 'npc-serena',
    type: 'friend',
    desc: '아첨하는 측근(뒤에서 소문을 퍼뜨림)',
  },
  {
    id: 'rel-leon-serena',
    source: 'npc-leon',
    target: 'npc-serena',
    type: 'friend',
    desc: '라파엘 덕에 오랜 지인. 선물을 챙기고 악행엔 쓴소리',
  },

  // 두 주역
  {
    id: 'rel-lucian-kaiser',
    source: 'npc-lucian',
    target: 'npc-kaiser',
    type: 'rival',
    desc: '서로 협력하며 경계',
  },

  // 북부
  {
    id: 'rel-kaiser-dietrich',
    source: 'npc-kaiser',
    target: 'npc-dietrich',
    type: 'loyal',
    desc: '보좌관. 약과 일정을 챙기는 잔소리꾼',
  },
  {
    id: 'rel-kaiser-gabriel',
    source: 'npc-kaiser',
    target: 'npc-gabriel',
    type: 'friend',
    desc: '전우. "대공"이라 편하게 부름',
  },
  {
    id: 'rel-kaiser-sylvester',
    source: 'npc-kaiser',
    target: 'npc-sylvester',
    type: 'loyal',
    desc: '주치 마법의. 서로 신뢰',
  },
  {
    id: 'rel-kaiser-helena',
    source: 'npc-kaiser',
    target: 'npc-helena',
    type: 'loyal',
    desc: '어린 시절부터 돌본 유모 같은 존재',
  },
  {
    id: 'rel-kaiser-abel',
    source: 'npc-kaiser',
    target: 'npc-abel',
    type: 'loyal',
    desc: '대공을 동경하는 견습기사',
  },
  {
    id: 'rel-gabriel-abel',
    source: 'npc-gabriel',
    target: 'npc-abel',
    type: 'friend',
    desc: '스승과 제자',
  },
  {
    id: 'rel-gabriel-dietrich',
    source: 'npc-gabriel',
    target: 'npc-dietrich',
    type: 'rival',
    desc: '툭하면 말다툼',
  },
  {
    id: 'rel-gabriel-kyle',
    source: 'npc-gabriel',
    target: 'npc-kyle',
    type: 'rival',
    desc: '검술 라이벌',
  },

  // 베른·로웰
  {
    id: 'rel-oscar-cecilia',
    source: 'npc-oscar',
    target: 'npc-cecilia',
    type: 'family',
    desc: '부녀. 딸은 아버지를 두려워함',
  },
  {
    id: 'rel-cassian-oscar',
    source: 'npc-cassian',
    target: 'npc-oscar',
    type: 'friend',
    desc: '카시안이 신뢰함',
  },
  {
    id: 'rel-cecilia-elina',
    source: 'npc-cecilia',
    target: 'npc-elina',
    type: 'tension',
    desc: '시골뜨기라며 무시',
  },
  {
    id: 'rel-lucian-elina',
    source: 'npc-lucian',
    target: 'npc-elina',
    type: 'potential',
    desc: '시작 시점엔 미접촉',
  },
  {
    id: 'rel-kaiser-elina',
    source: 'npc-kaiser',
    target: 'npc-elina',
    type: 'potential',
    desc: '시작 시점엔 미접촉',
  },

  // 몽테르
  {
    id: 'rel-cedric-leon',
    source: 'npc-cedric',
    target: 'npc-leon',
    type: 'family',
    desc: '부자',
  },
  {
    id: 'rel-cedric-vivian',
    source: 'npc-cedric',
    target: 'npc-vivian',
    type: 'family',
    desc: '부녀',
  },
  {
    id: 'rel-leon-vivian',
    source: 'npc-leon',
    target: 'npc-vivian',
    type: 'family',
    desc: '남매. 동생이 오빠를 놀림',
  },
  {
    id: 'rel-raphael-leon',
    source: 'npc-raphael',
    target: 'npc-leon',
    type: 'friend',
    desc: '소꿉친구',
  },
  {
    id: 'rel-cedric-cassian',
    source: 'npc-cedric',
    target: 'npc-cassian',
    type: 'friend',
    desc: '곡물 운송 협력',
  },
  {
    id: 'rel-cedric-oscar',
    source: 'npc-cedric',
    target: 'npc-oscar',
    type: 'rival',
    desc: '이권 경쟁',
  },
  {
    id: 'rel-vivian-cecilia',
    source: 'npc-vivian',
    target: 'npc-cecilia',
    type: 'rival',
    desc: '사교계 앙숙',
  },

  // 에버하르트
  {
    id: 'rel-klaus-lydia',
    source: 'npc-klaus',
    target: 'npc-lydia',
    type: 'family',
    desc: '남매',
  },
  {
    id: 'rel-albrecht-oscar',
    source: 'npc-albrecht',
    target: 'npc-oscar',
    type: 'rival',
    desc: '베른의 마석 독점을 경계',
  },
  {
    id: 'rel-klaus-kaiser',
    source: 'npc-klaus',
    target: 'npc-kaiser',
    type: 'tension',
    desc: '저주를 연구 대상으로 봐서 카이제르가 싫어함',
  },
  {
    id: 'rel-klaus-elina',
    source: 'npc-klaus',
    target: 'npc-elina',
    type: 'potential',
    desc: '약초·술식 연구로 교류 가능',
  },
];
