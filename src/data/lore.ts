export type ChapterId =
  | 'overview'
  | 'prologue'
  | 'role'
  | 'main-characters'
  | 'grey'
  | 'world'
  | 'communication'
  | 'characters'
  | 'starts'
  | 'guide';

export type GuideTab = 'status' | 'commands' | 'tips';

export type CharactersTab = 'list' | 'map';

export type HouseKey =
  | 'arden'
  | 'eisenhart'
  | 'valentia'
  | 'rosenberg'
  | 'eberhardt'
  | 'bern'
  | 'monterre'
  | 'lowell';

export type CastId = 'lucian' | 'kaiser' | 'leon' | 'elina' | 'serena';

export interface ChapterMeta {
  id: ChapterId;
  num: string;
  title: string;
  enTitle: string;
  subtitle: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'overview', num: '00', title: '설정집 안내', enTitle: 'CODEX OVERVIEW', subtitle: '《황태자의 눈부신 봄》 인터랙티브 설정집' },
  { id: 'prologue', num: '01', title: '프롤로그', enTitle: 'WRONG BOOK.', subtitle: '잘못 펼쳐 버린 첫 페이지' },
  { id: 'role', num: '02', title: '당신의 역할', enTitle: 'THE VILLAINESS', subtitle: '두 가지 배역 · 악녀 빙의 / 자유 설정' },
  { id: 'main-characters', num: '03', title: '주요 인물', enTitle: 'THE PRINCIPAL CAST', subtitle: '주역 인물 · 원작 여주인공과 악녀 상세 프로필' },
  { id: 'grey', num: '04', title: '그레이', enTitle: 'GREY', subtitle: 'Not your hero. Not your savior.' },
  { id: 'world', num: '05', title: '세계관', enTitle: 'ETHERIA & ARDEN', subtitle: '에테리아 대륙 · 아르덴 제국 · 황력 728년' },
  { id: 'communication', num: '06', title: '통신·전서조', enTitle: 'LETTERS & WINGS', subtitle: '제국의 연락 방식 · 전서조 도감' },
  { id: 'characters', num: '07', title: '등장인물', enTitle: 'CHARACTERS', subtitle: '가문별 인물록 · 인물 도감' },
  { id: 'starts', num: '08', title: '원작·시작설정', enTitle: 'THE FIRST PAGE', subtitle: '원작 소설 · 두 가지 시작 설정' },
  { id: 'guide', num: '09', title: '플레이 가이드', enTitle: 'HOW TO READ', subtitle: '상태창 읽는 법 · 단축어 · 진행 팁' },
];

export interface HouseInfo {
  key: HouseKey | 'lumen';
  name: string;
  enName: string;
  crestName: string;
  keywords: string;
  motto: string;
  summary: string;
  primaryColor: string;
  accentColor: string;
  paperColor: string;
}

export const HOUSES: HouseInfo[] = [
  {
    key: 'arden',
    name: '아르덴 황실',
    enName: 'ARDEN',
    crestName: '황금태양과 왕관',
    keywords: '황권 · 질서 · 정통성',
    motto: '왕관의 무게를 잊지 말라',
    summary: '제국의 중앙 통치와 대외 관계를 관장한다. 황제와 황태자를 중심으로 국정을 운영하며 발렌티아와의 정략약혼으로 정치적 균형을 유지한다.',
    primaryColor: '#192f49',
    accentColor: '#c9a259',
    paperColor: '#e9eef4',
  },
  {
    key: 'eisenhart',
    name: '아이젠하르트 대공가',
    enName: 'EISENHART',
    crestName: '설산과 검은 늑대',
    keywords: '독립 · 인내 · 맹세',
    motto: '겨울은 약속을 잊지 않는다',
    summary: '아이스펠을 중심으로 북부를 통치한다. 북부군과 흑랑기사단, 마석 자원을 보유하며 곡물은 외부에 의존한다.',
    primaryColor: '#242932',
    accentColor: '#a7b6c3',
    paperColor: '#eaedf0',
  },
  {
    key: 'valentia',
    name: '발렌티아 공작가',
    enName: 'VALENTIA',
    crestName: '황금장미',
    keywords: '부 · 번영 · 혈통',
    motto: '뿌리 깊은 장미는 시들지 않는다',
    summary: '벨렌 평야에서 제국 곡물의 약 30%를 공급하는 보수파 가문. 716년 정략약혼으로 황실과 협력한다. 파혼에는 당사자 의사·양가 협의·황실 승인·대체 협약이 필요하다.',
    primaryColor: '#66283d',
    accentColor: '#c49a53',
    paperColor: '#f5eae8',
  },
  {
    key: 'rosenberg',
    name: '로젠베르크 후작가',
    enName: 'ROSENBERG',
    crestName: '붉은 장미와 교차검',
    keywords: '충성 · 명예 · 수호',
    motto: '검은 명예를 배반하지 않는다',
    summary: '노르하임 국경 방위와 황실 군사에 중요한 역할을 한다. 에드윈과 카일이 황태자를 보좌한다.',
    primaryColor: '#425869',
    accentColor: '#a9b9ca',
    paperColor: '#eaf0f3',
  },
  {
    key: 'eberhardt',
    name: '에버하르트 후작가',
    enName: 'EBERHARDT',
    crestName: '은빛 마석',
    keywords: '지식 · 탐구 · 중립',
    motto: '지식은 가장 오래된 권력이다',
    summary: '마석 감정, 고대술식과 마도구 연구를 후원하며 자원 독점을 경계한다.',
    primaryColor: '#4c3865',
    accentColor: '#b4b9cd',
    paperColor: '#efeaf5',
  },
  {
    key: 'bern',
    name: '베른 백작가',
    enName: 'BERN',
    crestName: '황금 저울',
    keywords: '자본 · 거래 · 권력',
    motto: '기회는 기다리는 자의 것이 아니다',
    summary: '재무대신 오스카를 중심으로 제국 재정, 곡물 유통과 상단에 영향력을 행사한다.',
    primaryColor: '#23483b',
    accentColor: '#c4a052',
    paperColor: '#e8f0ec',
  },
  {
    key: 'monterre',
    name: '몽테르 백작가',
    enName: 'MONTERRE',
    crestName: '황금 범선',
    keywords: '교역 · 개척 · 자유',
    motto: '바다는 신분을 묻지 않는다',
    summary: '해운과 대외 교역, 운송을 담당한다. 세드릭은 협상, 레온은 상단, 비비안은 외교 사교계를 맡으며 베른을 견제한다.',
    primaryColor: '#203b58',
    accentColor: '#c8a354',
    paperColor: '#e7f0f2',
  },
  {
    key: 'lowell',
    name: '로웰 남작가',
    enName: 'LOWELL',
    crestName: '하얀 들꽃',
    keywords: '생명 · 성실 · 희망',
    motto: '작은 생명도 귀하다',
    summary: '한때의 영화를 잃은 지방 남작가. 엘리나는 약초와 자선 활동에 관심을 두며 가문 재건을 바란다.',
    primaryColor: '#5c6e4d',
    accentColor: '#c5c7a8',
    paperColor: '#eff2ea',
  },
];

export interface PrincipalCastMember {
  id: CastId;
  house: HouseKey;
  firstName: string;
  lastName: string;
  koName: string;
  roleTitle: string;
  tagline: string;
  quote?: string;
  image?: string;
  initial: string;
  facts: { label: string; value: string }[];
  bio: string;
  tiles: { title: string; lines: string[] }[];
  warning?: string;
  expandables?: { title: string; badge: string; paragraphs: string[] }[];
  ruleNote?: string;
  greyNote: string[];
}

export const PRINCIPAL_CAST: PrincipalCastMember[] = [
  {
    id: 'lucian',
    house: 'arden',
    firstName: 'LUCIAN',
    lastName: 'VON ARDEN',
    koName: '루시안 폰 아르덴',
    roleTitle: '황태자',
    tagline: '제국의 유일한 적통 후계자',
    quote: '❝ 공녀. 이번에는 또 무슨 용건이십니까. ❞',
    image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/LU_01.webp',
    initial: 'L',
    facts: [
      { label: '생일', value: '702.01.17' },
      { label: '나이·키', value: '25세 · 188cm (1월 17일 26세)' },
      { label: '신분', value: '아르덴 제국 황태자' },
      { label: '성격', value: 'INTJ · 1w9' },
      { label: '향기', value: '시더우드 · 베르가모트' },
    ],
    bio: '백금빛 머리카락과 맑은 벽안. 냉정하고 절제된 성품을 지닌 제국의 유일한 적통 후계자. 황태자의 의무에는 충실하지만, 12년간 이어진 약혼 관계에는 이미 지쳐 있다.',
    tiles: [
      { title: '취미 · 특기', lines: ['독서 · 승마 · 산책', '정무 · 외교 · 검술'] },
      { title: '싫어하는 것', lines: ['아첨 · 소란 · 진한 향수', '약자를 모욕하는 행동'] },
    ],
    warning: '※ 복숭아 알레르기가 있습니다.',
    greyNote: [
      '외모 ★★★★★ · 재력 ★★★★★ / 권력 ★★★★★ · 감정 표현 ★☆☆☆☆',
      '아무래도 작가가 능력치 분배를 잘못한 모양이야.',
    ],
  },
  {
    id: 'kaiser',
    house: 'eisenhart',
    firstName: 'KAISER',
    lastName: 'VON EISENHART',
    koName: '카이제르 폰 아이젠하르트',
    roleTitle: '북부대공',
    tagline: '북부의 대공 · 겨울을 닮은 남자',
    image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/K_01.webp',
    initial: 'K',
    facts: [
      { label: '생일', value: '698.01.09' },
      { label: '나이·키', value: '30세 · 192cm' },
      { label: '신분', value: '북부대공 · 아이젠하르트 가주' },
      { label: '거점', value: '아이스펠' },
    ],
    bio: '검은 머리와 붉은 눈, 창백한 피부. 북부군과 흑랑기사단을 이끄는 대공이자 상급 빙결 전투마법의 사용자다. 괴팍하고 까칠하며 타인과 쉽게 가까워지지 않는다.',
    tiles: [
      { title: '권력과 능력', lines: ['북부군 · 흑랑기사단', '검술 · 빙결 전투마법'] },
      { title: '성향', lines: ['냉담 · 완고 · 순애', '마음을 내어주기까지 오래 걸린다.'] },
    ],
    expandables: [
      {
        title: '흑빙의 저주',
        badge: 'THE BLACK ICE',
        paragraphs: ['마력을 사용할수록 생명을 침식하는 저주. 자세한 원인과 해결법은 이야기 속에서 확인할 수 있습니다.'],
      },
      {
        title: '원작에서의 배역',
        badge: 'THE SECOND LEAD',
        paragraphs: [
          '원작에서 로웰 영애에게 마음을 품었던 인물. 사랑에 빠지기 어렵지만, 한 번 사랑하면 자신의 목숨까지 내놓을 만큼 헌신적이다. 현재의 관계와 결말은 정해져 있지 않다.',
        ],
      },
    ],
    greyNote: [
      '신사 숙녀 여러분, 북부의 대공 전하십니다. 매력적이지. 동상에 걸리는 걸 좋아한다면 말이야.',
      '전쟁은 잘하는데 연애는 글쎄. 작가가 또 능력치 분배를 잘못했나 봐.',
    ],
  },
  {
    id: 'leon',
    house: 'monterre',
    firstName: 'LEON',
    lastName: 'MONTERRE',
    koName: '레온 몽테르',
    roleTitle: '백작가 후계자',
    tagline: '라파엘의 친구 · 바다를 아는 남자',
    image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/RM_01.webp',
    initial: 'L',
    facts: [
      { label: '나이', value: '27세' },
      { label: '신분', value: '몽테르 백작가 후계자' },
      { label: '직책', value: '상단 총괄' },
      { label: '성격', value: 'ESTP · 7w8' },
      { label: '전서조', value: '피코' },
    ],
    bio: '애쉬초콜릿 갈색 머리(반묶음), 청록색 눈, 귓바퀴 은링 2개. 활달하고 모험심이 강하며 현실적인 성품의 소유자. 항해와 외국어, 무역에 능하며 해외 인맥이 넓다. 라파엘과 오랜 친구 사이로 발렌티아 공작저에도 자주 드나든다.',
    tiles: [
      { title: '일상과 특기', lines: ['항해 · 해외 교역 · 외국어', '해외 체류가 잦으며 본인의 일과 일정이 있다.'] },
      { title: '오랜 인연', lines: ['라파엘의 친구', '친구를 만나러 온다는 명목으로 발렌티아에 들르곤 한다.'] },
    ],
    expandables: [
      {
        title: '오랜 짝사랑',
        badge: 'RELATIONSHIP',
        paragraphs: [
          '오래전부터 발렌티아 공녀를 짝사랑했으나, 그녀에게는 황태자라는 약혼자가 있었다. 그녀의 오랜 습관과 취향을 잘 알고 있어 큰 변화를 누구보다 세밀하게 알아차리지만, 오래 품은 애정 때문에 쉽게 의심하려 하지 않는다.',
          '기본 악녀 빙의에서는 그 마음이 공녀 배역을 맡은 당신에게 이어진다. 자유 설정에서는 세레나를 향한 마음이며 당신에게 자동으로 이전되지 않는다. 감정과 관계는 실제 교류에 따라 변화할 수 있다.',
        ],
      },
    ],
    greyNote: ['친구를 보러 온다면서 친구 동생의 취향은 왜 그렇게 잘 아는 걸까?'],
  },
  {
    id: 'elina',
    house: 'lowell',
    firstName: 'ELINA',
    lastName: 'LOWELL',
    koName: '엘리나 로웰',
    roleTitle: '원작 여주인공',
    tagline: '몰락한 남작가의 영애 · 원작의 여자주인공',
    image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/LW_01.webp',
    initial: 'E',
    facts: [
      { label: '나이', value: '22세 (728년 기준)' },
      { label: '신분', value: '로웰 남작가 영애' },
      { label: '원작 역할', value: '《황태자의 눈부신 봄》 여주인공' },
      { label: '전서조', value: '릴리 (흰비둘기)' },
    ],
    bio: '선량하고 소박하며 강한 정의감을 지닌 영애. 한때의 영화를 잃은 지방 남작가 출신이지만 약초와 자선 활동에 깊은 관심을 두며 가문의 재건을 바란다. 원작에서는 신분과 정치적 장벽을 넘어 황태자 루시안과 사랑을 완성해 가는 여자주인공이다.',
    tiles: [
      { title: '성품 · 관심사', lines: ['약초 · 루멘 신전 자선 활동', '선량함 · 소박함 · 강단 있는 정의감'] },
      { title: '가문 · 전서조', lines: ['로웰 남작가 (작은 생명도 귀하다)', '다혈질 흰비둘기 릴리의 주인'] },
    ],
    expandables: [
      {
        title: '원작에서의 이야기',
        badge: 'THE HEROINE',
        paragraphs: [
          '소설 《황태자의 눈부신 봄》의 여자주인공으로, 몰락한 남작가의 영애로서 황태자 루시안과 사랑을 이루며 북부대공 카이제르 역시 원작에서 그녀에게 마음을 품었던 인물이다.',
          '현재의 이야기에서는 당신의 선택과 행동에 따라 원작의 흐름과 인물들의 관계가 달라질 수 있다.',
        ],
      },
    ],
    greyNote: [
      '원작 여주인공. 레이스가 적다고 서사 비중까지 적은 건 아니야.',
      '모든 여주인공에게는 자신의 봄이 찾아온대. 이번 판엔 봄이 언제 올지 나도 궁금해지네.',
    ],
  },
  {
    id: 'serena',
    house: 'valentia',
    firstName: 'SERENA',
    lastName: 'VALENTIA',
    koName: '세레나 발렌티아',
    roleTitle: '원작 악녀',
    tagline: '황태자의 약혼녀 · 원작의 악녀',
    initial: 'S',
    facts: [
      { label: '출생', value: '704년' },
      { label: '나이·키', value: '24세 · 168cm (728년 기준)' },
      { label: '신분', value: '발렌티아 공작가 막내·유일한 딸' },
      { label: '성격', value: 'ESFP · 3w4' },
      { label: '전서조', value: '루루' },
    ],
    bio: '허리까지 내려오는 긴 와인색 웨이브 머리, 자안, 백옥 같은 피부와 치켜 올라간 눈매. 화려하고 고혹적인 인상의 공녀. 사치스럽고 오만하며 황태자와의 약혼 및 황태자비의 자리에 집착해 왔다.',
    tiles: [
      { title: '원작의 행적', lines: ['12년간의 약혼 · 사교계의 악명', '황태자에 대한 집착, 사치와 하인·영애에게 보인 횡포.'] },
      { title: '자유 설정에서의 세레나', lines: ['독립 NPC', '경험에 따라 감정과 행동, 결말도 달라질 수 있다.'] },
    ],
    ruleNote: '이 프로필의 이름·외형·나이·성격은 자유 설정에서 독립 NPC로 등장하는 세레나의 고정 정보입니다. 기본 악녀 빙의에서는 플레이어의 설정을 우선하며 세레나가 별도로 등장하지 않습니다.',
    greyNote: ['참 화려한 배역이지. 부와 미모, 악명까지 전부 갖추셨거든. 수명만 빼고.'],
  },
];

export const GREY_QA = [
  { q: '너 잘생겼어?', a: '당연히 잘생겼지. 반박할 증거가 없잖아.' },
  { q: '나 어떻게 살아남아?', a: '일단 원작대로 살지만 않으면 가능성은 있겠지. 너, 원작을 모르잖아? 오히려 잘됐네.' },
  { q: '넌 내 편이야?', a: '난 네 편이야. 대충, 아마도, 얼추 그렇다고 봐야지.' },
  { q: '황태자랑 연애할 때도 보고 있어?', a: '당연히 보고 있었지. 음소거를 했지, 채널을 돌린 건 아니거든.' },
  { q: '너는 왜 날 도와줘?', a: '재미있으니까. 네가 무사하면 더 좋고. 기왕이면.' },
  { q: '40화 이후에는 어떻게 돼?', a: '그건 나도 궁금해. 우리 41화까지 가볼까?' },
  { q: '북부대공은 어떤 사람이야?', a: '얼굴은 훌륭하고 성질은 아주 훌륭하게 나쁘지. 추운 곳에서 살면 감정 표현도 얼어붙나 봐.' },
  { q: '나 진짜 악당이야?', a: '악명은 제법 대단하지. 실적은 글쎄. 진짜 악당들한테 명함 내밀기엔 좀 민망할걸?' },
  { q: '그레이, 춤출래?', a: '영광입니다, 독자님. 비유적으로 말이야. 난 다리가 없거든.' },
];

export interface BirdInfo {
  id: string;
  house: HouseKey;
  name: string;
  species: string;
  owner: string;
  tag: string;
  description: string;
  extra?: string;
  note: string;
  image?: string;
  initial: string;
  featured?: boolean;
}

export const BIRDS: BirdInfo[] = [
  {
    id: 'lulu',
    house: 'valentia',
    name: '루루',
    species: '암컷 설은매',
    owner: '발렌티아 공녀 (기본: 당신 / 자유: 세레나)',
    tag: '북부 설산 희귀 명문 혈통 · 극고가',
    description:
      '순백의 깃털, 은회색 날개 끝, 옅은 하늘색 눈. 고양이처럼 도도하고 변덕스러운 사고뭉치. 발렌티아 공녀에게만 애교를 부리고 접촉을 허락하며, 다른 사람이 손을 내밀면 쪼기도 한다. 악녀 빙의 전후에도 주인을 자연스럽게 따른다. 자유 설정에서는 세레나의 소유이며 자동 계승되지 않는다.',
    extra: '낮잠·간식·반짝이는 물건을 좋아한다. 쪽지 분실·탈취·무단 체류·배달 거부 및 수집 후 보상 요구.',
    note: '혈통서에 조상의 업적은 빼곡한데 직업윤리는 유전되지 않았나 봐.',
    image: 'https://raw.githubusercontent.com/unm-1/l/refs/heads/main/P_L.webp',
    initial: '루',
    featured: true,
  },
  {
    id: 'argent',
    house: 'arden',
    name: '아르젠트',
    species: '흰매',
    owner: '루시안',
    tag: '애교쟁이',
    description: '손길과 관심을 좋아하고 수신자의 어깨에서 내려오지 않기도 한다.',
    note: '황태자에게 없는 친화력을 이쪽이 전부 가져갔군.',
    image: 'https://raw.githubusercontent.com/unm-1/l/refs/heads/main/P_A.webp',
    initial: '아',
  },
  {
    id: 'nox',
    house: 'eisenhart',
    name: '녹스',
    species: '큰까마귀',
    owner: '카이제르',
    tag: '수다쟁이',
    description: '인간의 말을 흉내 내며 먹이를 받기 전에는 쪽지를 내주지 않기도 한다.',
    note: '호두 한 알이 대공의 명령보다 우선이라니.',
    image: 'https://raw.githubusercontent.com/unm-1/l/refs/heads/main/P_N.webp',
    initial: '녹',
  },
  {
    id: 'theo',
    house: 'valentia',
    name: '테오',
    species: '수리부엉이',
    owner: '라파엘',
    tag: '귀차니즘',
    description: '배달 중에도 낮잠을 자거나 마음에 드는 곳에서 쉬어 간다.',
    note: '비행 능력이 아니라 근로 의욕의 문제야.',
    image: 'https://raw.githubusercontent.com/unm-1/l/refs/heads/main/P_T.webp',
    initial: '테',
  },
  {
    id: 'lily',
    house: 'lowell',
    name: '릴리',
    species: '흰비둘기',
    owner: '엘리나',
    tag: '다혈질',
    description: '영역의식이 강해 낯선 사람에게 날개로 공격하기도 한다.',
    note: '평화의 상징에 어울리는 외형이지. 외형만.',
    image: 'https://raw.githubusercontent.com/unm-1/l/refs/heads/main/P_R.webp',
    initial: '릴',
  },
  {
    id: 'bell',
    house: 'bern',
    name: '벨',
    species: '까치',
    owner: '세실리아',
    tag: '지나친 사교성',
    description: '호기심이 많고 배달 도중 다른 저택에 들르는 습관이 있다.',
    note: '사교계의 인맥 관리가 배송보다 중요하신가 봐.',
    image: 'https://raw.githubusercontent.com/unm-1/l/refs/heads/main/P_B.webp',
    initial: '벨',
  },
  {
    id: 'pico',
    house: 'monterre',
    name: '피코',
    species: '앵무새',
    owner: '레온',
    tag: '겁쟁이',
    description: '덩치 큰 새를 무서워하고 겁이 많다. 위협을 느끼면 레온의 뒤에 숨거나 어깨 뒤로 몸을 피한다. 주인의 모험심과는 정반대의 성격.',
    note: '주인은 바다도 건너는데, 이쪽은 매 한 마리 때문에 항로를 바꾸네.',
    initial: '피',
  },
];

export interface NpcEntry {
  id: string;
  name: string;
  meta: string;
  description: string;
  note?: string;
  image?: string;
  initial: string;
  principalId?: CastId;
}

export interface HouseNpcGroup {
  house: HouseKey;
  label: string;
  houseNote?: string;
  members: NpcEntry[];
}

export const HOUSE_NPCS: HouseNpcGroup[] = [
  {
    house: 'arden',
    label: 'ARDEN · 황실',
    houseNote: '왕관은 무겁고 예절은 길지.',
    members: [
      {
        id: 'npc-lucian',
        name: '루시안 폰 아르덴',
        meta: '25세 (1월 17일 26세) · 황태자',
        description: '제국의 유일한 적통 후계자. 냉정하고 절제된 성품.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/LU_01.webp',
        initial: 'L',
        principalId: 'lucian',
      },
      {
        id: 'npc-leopold',
        name: '레오폴트 폰 아르덴',
        meta: '54세 · 황제 · 루시안의 부친',
        description: '권위적이고 실리적인 군주. 황실의 안정을 우선한다.',
        note: '황제답게 말 한마디로 가족회의를 국정회의로 만들어.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/AR_01.webp',
        initial: 'L',
      },
      {
        id: 'npc-adelaide',
        name: '아델라이드 폰 아르덴',
        meta: '49세 · 황후 · 루시안의 모친',
        description: '우아하고 통찰력 있는 사교계의 중심.',
        note: '우아함 만점. 눈치도 만점. 거짓말은 다른 데서 하자.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/AR_02.webp',
        initial: 'A',
      },
      {
        id: 'npc-princesses',
        name: '황녀 3명',
        meta: '황제의 딸 · 루시안의 자매',
        description: '이름·외형은 이야기 속에서 처음 등장할 때 정해집니다. 자유 설정에서 배역으로 고를 수 있습니다.',
        initial: '?',
      },
    ],
  },
  {
    house: 'eisenhart',
    label: 'EISENHART · 북부대공가',
    members: [
      {
        id: 'npc-kaiser',
        name: '카이제르 폰 아이젠하르트',
        meta: '30세 · 북부대공',
        description: '북부의 가주이자 빙결 전투마법의 사용자.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/K_01.webp',
        initial: 'K',
        principalId: 'kaiser',
      },
      {
        id: 'npc-dietrich',
        name: '디트리히 바이스',
        meta: '34세 · 대공 보좌관',
        description: '독설에 능하며 대공에게 충성하는 보좌관.',
        note: '저 성질머리를 보좌한다는 것만으로도 경력란이 화려해.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/DV_01.webp',
        initial: 'D',
      },
      {
        id: 'npc-gabriel',
        name: '가브리엘 크로이츠',
        meta: '32세 · 흑랑기사단장',
        description: '호탕한 무인. 카이제르의 전우.',
        note: '북부에도 웃으면서 말하는 사람이 있었네.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/GC_01.webp',
        initial: 'G',
      },
      {
        id: 'npc-sylvester',
        name: '실베스터',
        meta: '36세 · 마법의',
        description: '은발 긴 머리 낮은 포니테일, 연청안, 외안경. 완고한 전문가로 대공의 진료를 담당한다.',
        note: '환자와 의사가 둘 다 고집불통이라니.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/SV_01.webp',
        initial: 'S',
      },
      {
        id: 'npc-helena',
        name: '헬레나',
        meta: '54세 · 시녀장',
        description: '엄격하고 모성적이며 저택의 생활을 관리한다.',
        note: '북부에서 제일 무서운 건 훈련장이 아닐 수도 있어.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/HN_01.webp',
        initial: 'H',
      },
      {
        id: 'npc-abel',
        name: '아벨',
        meta: '19세 · 견습기사',
        description: '밝고 성실한 견습기사.',
        note: '북부의 드문 긍정적인 인재.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/AB_01.webp',
        initial: 'A',
      },
    ],
  },
  {
    house: 'valentia',
    label: 'VALENTIA · 공작가',
    houseNote: '돈도 많고 가족애도 넘치네. 적당히라는 단어는 없나 봐.',
    members: [
      {
        id: 'npc-serena',
        name: '세레나 발렌티아',
        meta: '24세 · 공녀 · 자유 설정에서 독립 NPC',
        description: '원작의 악녀. 기본 악녀 빙의에서는 플레이어가 이 배역을 맡는다.',
        initial: 'S',
        principalId: 'serena',
      },
      {
        id: 'npc-cassian',
        name: '카시안 발렌티아',
        meta: '52세 · 공작 · 세레나의 부친',
        description: '권위적인 공작이자 지독한 딸바보.',
        note: '딸 바보와 권력자의 공존. 아주 편리한 조합이지.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/VT_01.webp',
        initial: 'C',
      },
      {
        id: 'npc-violetta',
        name: '비올레타 발렌티아',
        meta: '47세 · 공작부인 · 세레나의 모친',
        description: '화려한 사교계의 귀부인. 딸을 과보호한다.',
        note: '사교계의 여왕. 딸 걱정만큼은 황실 예산급이야.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/VT_02.webp',
        initial: 'V',
      },
      {
        id: 'npc-raphael',
        name: '라파엘 발렌티아',
        meta: '28세 · 공작가 후계자 · 세레나의 오라버니',
        description: '능글맞고 현실적이다. 동생의 변화에 예민하다.',
        note: '오라버니의 애정 표현은 대체로 빈정거림이야. 참 독특하지.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/VT_03.webp',
        initial: 'R',
      },
      {
        id: 'npc-mila',
        name: '밀라',
        meta: '22세 · 전속 하녀',
        description: '성실하지만 공녀의 눈치를 살피는 전속 하녀.',
        note: '칭찬 한마디에도 놀라네. 이전 배역이 일을 참 잘했나 봐.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/ML_01.webp',
        initial: 'M',
      },
      {
        id: 'npc-marcel',
        name: '마르셀',
        meta: '58세 · 집사',
        description: '세레나의 성장을 지켜본 엄격한 집사.',
        note: '장부는 거짓말을 안 해. 집사는 더더욱.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/MS_01.webp',
        initial: 'M',
      },
    ],
  },
  {
    house: 'rosenberg',
    label: 'ROSENBERG · 후작가',
    houseNote: '서류와 검. 형제가 일을 아주 깔끔하게 나눴어.',
    members: [
      {
        id: 'npc-edwin',
        name: '에드윈 로젠베르크',
        meta: '30세 · 황태자 보좌관',
        description: '사무적이고 독설에 능하다. 황태자에게 충성한다.',
        note: '황태자보다 일정표에 먼저 허락을 받아야 할 것 같네.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/RB_01.webp',
        initial: 'E',
      },
      {
        id: 'npc-kyle',
        name: '카일 로젠베르크',
        meta: '28세 · 동궁기사단장 · 에드윈의 동생',
        description: '직설적이고 정직한 기사.',
        note: '말보다 검이 빠를 것 같은데, 의외로 말도 직설적이야.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/RB_02.webp',
        initial: 'K',
      },
    ],
  },
  {
    house: 'lowell',
    label: 'LOWELL · 남작가',
    houseNote: '가문 규모와 이야기 비중은 별개랍니다.',
    members: [
      {
        id: 'npc-elina',
        name: '엘리나 로웰',
        meta: '22세 · 남작영애 · 원작 여주인공',
        description: '선량하고 소박하며 강한 정의감을 지닌 영애.',
        note: '원작 여주인공. 레이스가 적다고 서사 비중까지 적은 건 아니야.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/LW_01.webp',
        initial: 'E',
        principalId: 'elina',
      },
    ],
  },
  {
    house: 'bern',
    label: 'BERN · 백작가',
    houseNote: '금화와 티타임. 귀족사회란 참 효율적이야.',
    members: [
      {
        id: 'npc-cecilia',
        name: '세실리아 베른',
        meta: '25세 · 백작영애 · 사교계 측근',
        description: '사교적이며 소문에 밝은 영애.',
        note: '차보다 소문이 먼저 식는 법은 없지.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/BE_02.webp',
        initial: 'C',
      },
      {
        id: 'npc-oscar',
        name: '오스카 베른',
        meta: '46세 · 백작 · 재무대신',
        description: '온화한 인상의 신중한 정치가.',
        note: '정중한 재무대신. 숫자 이야기를 시작하면 차가 식을 것 같아.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/BE_01.webp',
        initial: 'O',
      },
    ],
  },
  {
    house: 'eberhardt',
    label: 'EBERHARDT · 후작가',
    members: [
      {
        id: 'npc-albrecht',
        name: '알브레히트 에버하르트',
        meta: '51세 · 후작 · 가주',
        description: '학구적이고 신중한 중립파. 마석 연구를 후원한다.',
        note: '귀족이 연구비를 지원한다고? 제법 건전한 취미네.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/AE_01.webp',
        initial: 'A',
      },
      {
        id: 'npc-klaus',
        name: '클라우스 에버하르트',
        meta: '29세 · 후계자 · 수석마법연구원',
        description: '고대술식과 저주, 마석 감정을 연구하는 괴짜.',
        note: '연구실에서 밤을 새우는 사람은 어느 세계에나 있군.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/CE_01.webp',
        initial: 'K',
      },
      {
        id: 'npc-lydia',
        name: '리디아 에버하르트',
        meta: '24세 · 후작영애 · 마도구연구원',
        description: '쾌활하고 독립적이며 마도구 보급에 관심이 많다.',
        note: '호기심은 좋은 자질이지. 사고가 나기 전까지는.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/RE_01.webp',
        initial: 'L',
      },
    ],
  },
  {
    house: 'monterre',
    label: 'MONTERRE · 백작가',
    members: [
      {
        id: 'npc-cedric',
        name: '세드릭 몽테르',
        meta: '45세 · 백작 · 가주',
        description: '사교적이고 대담한 실리주의자. 해운과 협상에 능하다.',
        note: '인사말부터 협상 조건까지 자연스럽게 이어지네.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/SM_01.webp',
        initial: 'C',
      },
      {
        id: 'npc-leon',
        name: '레온 몽테르',
        meta: '27세 · 후계자 · 상단 총괄',
        description: '활달한 상단 총괄. 라파엘의 오랜 친구로 발렌티아 공작저에 자주 드나든다. 항해와 외국어에 능하고 해외 인맥이 넓다.',
        note: '이 제국에 수도 밖 세상이 있다는 걸 아는 사람이네.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/RM_01.webp',
        initial: 'L',
        principalId: 'leon',
      },
      {
        id: 'npc-vivian',
        name: '비비안 몽테르',
        meta: '23세 · 백작영애',
        description: '세련되고 재치 있는 외교 사교계 인물. 세실리아와 경쟁 관계.',
        note: '티파티에서 외교가 시작되는군.',
        image: 'https://raw.githubusercontent.com/unm-1/GR_I/refs/heads/main/VM_01.webp',
        initial: 'V',
      },
    ],
  },
];

export const ORIGINAL_BOOKMARKS = [
  { range: '01–05', title: '화려한 제국의 일상', desc: '건국제를 준비하는 황실과 귀족들. 오랜 약혼 관계와 사교계의 평판이 이야기의 출발점이다.' },
  { range: '06–10', title: '무도회', desc: '화려한 연회장에 제국의 귀족들이 모인다. 새로운 만남과 사교계의 시선이 교차한다.' },
  { range: '11–20', title: '자선과 티파티', desc: '신전의 자선 활동과 귀족들의 사교 모임. 사람들의 말과 행동이 평판에 영향을 미친다.' },
  { range: '21–30', title: '약혼과 가문의 이해관계', desc: '개인의 감정과 귀족 사회의 의무가 얽힌다. 황실과 공작가의 관계 역시 중요한 이야기의 축이다.' },
  { range: '31–39', title: '봉인된 페이지', desc: '핵심 사건과 결말은 플레이를 통해 직접 확인해 주세요.', variant: 'sealed' as const },
  { range: '40', title: '악녀의 원작 결말', desc: '원작에서 악녀는 40화에 목숨을 잃는다. 그 이유와 과정은 비공개. 이번 이야기가 같은 결말을 맞는다는 뜻은 아니다.', variant: 'final' as const },
];
