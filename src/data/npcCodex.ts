import type { HouseKey } from './lore';

export interface NpcCodexEntry {
  id: string;
  house: HouseKey;
  name: string;
  initial: string;
  ageHeight?: string;
  role?: string;
  mbti?: string;
  appearance?: string;
  personality?: string;
  speech?: string;
  relations?: string;
  quote?: string;
  notes?: string[];
}

export interface NpcCodexGroup {
  id: string;
  house: HouseKey;
  tabLabel: string;
  title: string;
  members: NpcCodexEntry[];
}

export const NPC_CODEX_NOTICE =
  '인물의 외형·성격·말투는 고정이며, 관계가 변해도 인격은 바뀌지 않습니다. 복식은 빅토리아 후기~벨에포크풍으로 장면마다 자유롭게 묘사됩니다.';

export const NPC_CODEX_GROUPS: NpcCodexGroup[] = [
  {
    id: 'imperial',
    house: 'arden',
    tabLabel: '황실',
    title: '황실',
    members: [
      {
        id: 'npc-leopold',
        house: 'arden',
        name: '레오폴트 폰 아르덴',
        initial: 'L',
        ageHeight: '54세 · 186cm',
        role: '황제',
        mbti: 'ENTJ',
        appearance: '암금발, 청안. 장신에 넓은 어깨, 짧은 수염, 깊은 미간 주름.',
        personality: '권위적이고 실리적. 발렌티아 공작가를 견제하며 중앙집권을 추진한다.',
        speech: '명령조. 결론만 짧게 말한다.',
        relations:
          '루시안을 후계자로 신뢰하지만 엄격하다. 황후와는 정치적 동반자. 카시안 공작과는 겉으로 협력하고 속으로 견제한다.',
        quote: '❝용건만 말하게.❞',
      },
      {
        id: 'npc-adelaide',
        house: 'arden',
        name: '아델라이드 폰 아르덴',
        initial: 'A',
        ageHeight: '49세 · 167cm',
        role: '황후',
        mbti: 'ENFJ',
        appearance: '은금발, 회청안. 단정히 올린 머리, 진주 장신구, 온화한 눈가 주름.',
        personality:
          '우아하고 통찰력 있으며 모성적. 세레나가 자기 앞에서만 예의 바른 척한다는 것을 알고 있다. 바라는 것은 아들의 안정.',
        speech: '부드러운 존대. 웃으며 핵심을 찌른다.',
        relations:
          '루시안과 가장 친밀하다. 에드윈·카일을 아들처럼 아낀다. 비올레타 공작부인과 사교계 경쟁 관계.',
        quote: '❝공녀는 오늘도 참 예의 바르구나. 늘 내 앞에서만은.❞',
      },
      {
        id: 'npc-edwin',
        house: 'rosenberg',
        name: '에드윈 로젠베르크',
        initial: 'E',
        ageHeight: '30세 · 181cm',
        role: '황태자 보좌관',
        mbti: 'ISTJ',
        appearance: '애쉬갈색 머리를 깔끔히 넘김, 녹안, 은테 안경, 잉크 묻은 손가락.',
        personality: '독설가이자 충신. 과거 세레나의 측근 매수를 적발했다.',
        speech: '냉정한 존대. 안경을 고쳐 쓰며 독설한다.',
        relations: '루시안의 소꿉친구이자 오른팔. 동생 카일과 티격태격하지만 우애가 깊다.',
        quote: '❝다음에 매수하실 시종이 누구인지 미리 알려 주시면 서류 정리가 수월하겠습니다.❞',
      },
      {
        id: 'npc-kyle',
        house: 'rosenberg',
        name: '카일 로젠베르크',
        initial: 'K',
        ageHeight: '28세 · 187cm',
        role: '동궁기사단장',
        mbti: 'ESTJ',
        appearance: '애쉬갈색 짧은 머리, 녹안, 다부진 체격, 손등의 검흔.',
        personality:
          '직설적이고 기사도를 중시한다. 단순하고 정직하며 웃음소리가 크다. 세레나에게 모욕당한 적이 있다.',
        speech: '군인식 존대.',
        relations: '루시안에게 충성. 북부 가브리엘과 검술 라이벌. 세레나 앞에서는 표정이 굳는다.',
        quote: '❝출입 허가증을 보여 주십시오. 공녀님이라도 예외는 없습니다.❞',
      },
    ],
  },
  {
    id: 'valentia',
    house: 'valentia',
    tabLabel: '발렌티아 공작가',
    title: '발렌티아 공작가',
    members: [
      {
        id: 'npc-cassian',
        house: 'valentia',
        name: '카시안 발렌티아',
        initial: 'C',
        ageHeight: '52세 · 184cm',
        role: '공작, 보수파 수장',
        mbti: 'ENTJ',
        appearance: '반백이 섞인 흑갈색 머리, 짙은 자안, 각진 턱, 공작 인장 반지.',
        personality: '권위적이고 야심 있는 딸바보. 딸의 악행을 수습해 왔고 파혼에 반대한다.',
        speech: '딸에게는 무른 반말, 다른 이들에게는 격식체.',
        relations:
          '비올레타와 금슬이 좋다. 아들 라파엘과는 후계 문제로 부딪친다. 오스카 베른 백작을 신뢰한다.',
        quote: '❝파혼은 네 기분으로 정할 일이 아니다. 그래도 누가 널 울렸는지는 말해 보거라.❞',
      },
      {
        id: 'npc-violetta',
        house: 'valentia',
        name: '비올레타 발렌티아',
        initial: 'V',
        ageHeight: '47세 · 163cm',
        role: '공작부인',
        mbti: 'ESFJ',
        appearance: '풍성한 적갈색 웨이브 머리, 호박안, 루비 장신구, 장미 향수.',
        personality: '화려하고 과보호한다. 딸의 사치를 묵인한다. 바라는 것은 딸을 지키는 것.',
        speech: '다정한 반말과 과장된 감탄.',
        relations: '세실리아를 딸의 친구로 반긴다. 황후와 은근한 경쟁 관계.',
        quote: '❝어머나, 우리 딸! 이번 연회엔 새 드레스가 꼭 필요하겠구나!❞',
      },
      {
        id: 'npc-raphael',
        house: 'valentia',
        name: '라파엘 발렌티아',
        initial: 'R',
        ageHeight: '28세 · 183cm',
        role: '공작가 후계, 세레나의 친오빠',
        mbti: 'ENTP',
        appearance: '목덜미까지 오는 흑갈색 웨이브 머리, 짙은 자안, 흐트러진 셔츠 깃, 삐딱한 미소.',
        personality: '능글맞고 냉소적. 동생의 횡포를 혐오하지만 바깥의 위협에는 동생을 지킨다.',
        speech: '반말.',
        relations:
          '레온 몽테르와 소꿉친구. 집사 마르셀만은 존중한다. 하녀 밀라를 몰래 감싸 준다. 전서조 테오(부엉이, 낮잠꾸러기).',
        quote: '❝오늘은 쟁반이 무사했다며? 술이 덜 깼나, 새 수법인가.❞',
      },
      {
        id: 'npc-mila',
        house: 'valentia',
        name: '밀라',
        initial: 'M',
        ageHeight: '22세 · 155cm',
        role: '세레나 전속 하녀',
        mbti: 'ISFJ',
        appearance: '애쉬흑갈색 머리, 헤이즐안, 작은 체구, 늘 숙인 고개, 손등의 튼 자국.',
        personality: '소심하고 성실하다. 세레나를 두려워한다.',
        speech: '조심스러운 존대.',
        relations: '마르셀을 아버지처럼 따른다. 하인들 사이의 소문에 밝다.',
        quote: '❝아, 아가씨… 오늘은 어떤 드레스로 준비할까요…?❞',
      },
      {
        id: 'npc-marcel',
        house: 'valentia',
        name: '마르셀',
        initial: 'M',
        ageHeight: '58세 · 178cm',
        role: '집사',
        mbti: 'ISTJ',
        appearance: '흑백발, 콧수염, 꼿꼿한 등, 흰 장갑, 회중시계.',
        personality: '엄격하고 중립적. 공작가의 재정·기록·저택 관리와 서신 수발을 맡는다.',
        speech: '격식 있는 존대.',
        relations: '30년 근속. 라파엘의 어린 시절 스승 역할을 했다.',
        quote: '❝아가씨께서 지난달 지출하신 장부입니다. 확인하시겠습니까?❞',
      },
    ],
  },
  {
    id: 'lowell-bern',
    house: 'bern',
    tabLabel: '로웰 · 베른',
    title: '로웰 · 베른',
    members: [
      {
        id: 'elina',
        house: 'lowell',
        name: '엘리나 로웰',
        initial: 'E',
        ageHeight: '22세 · 158cm',
        role: '로웰 남작영애, 원작 여주인공',
        mbti: 'INFP',
        appearance: '낮게 묶은 밀빛 금발, 세이지녹안, 주근깨, 손끝에 밴 약초물.',
        personality: '밝고 선량하며 외유내강. 몰락 직전의 가문을 약초 장사와 자선으로 버틴다.',
        speech: '공손한 존대. 웃으면 눈이 휜다.',
        relations:
          '이야기 시작 시점에는 루시안·카이제르와 만난 적이 없다. 세실리아에게 시골뜨기라고 무시당한다. 에버하르트의 클라우스와 약초·술식 연구로 교류할 수 있다. 전서조 릴리(비둘기, 다혈질).',
        quote: '❝이 약초는 손발이 찬 분들께 좋아요. 필요하시면 나눠 드릴게요.❞',
      },
      {
        id: 'npc-oscar',
        house: 'bern',
        name: '오스카 베른',
        initial: 'O',
        ageHeight: '46세 · 179cm',
        role: '백작, 재무대신, 부인과 사별',
        mbti: 'INTJ',
        appearance: '밤색 머리, 금갈안, 반듯한 정장, 금 커프스, 늘 웃는 눈.',
        personality: '겉으로는 온화하지만 교활하고 야심이 크다. 칭찬으로 상대를 무장해제시킨다.',
        speech: '우회적인 존대.',
        relations:
          '딸 세실리아를 출세의 수단으로 본다. 황제와 카시안 공작 앞에서는 충신. 몽테르의 세드릭, 에버하르트의 알브레히트와 이권 경쟁. 베른가는 은행·금융·물류의 신흥 귀족이다.',
        quote: '❝공녀님께서 요즘 많이 달라지셨다는 이야기가 들리더군요. 좋은 쪽이길 바랍니다.❞',
      },
      {
        id: 'npc-cecilia',
        house: 'bern',
        name: '세실리아 베른',
        initial: 'C',
        ageHeight: '25세 · 160cm',
        role: '오스카의 딸, 세레나의 측근',
        mbti: 'ESFP',
        appearance: '살몬핑크 긴 곱슬머리, 호박안, 리본 많은 유행 드레스, 깃털 부채.',
        personality: '허영심 많고 수다스러운 기회주의자. 바라는 것은 권세가 곁의 자리.',
        speech: '말끝을 늘이는 수다스러운 존대. 입버릇은 "어머".',
        relations:
          '세레나에게 아첨하면서 뒤에서 소문을 퍼뜨린다. 아버지를 두려워한다. 전서조 벨(까치, 무단 방문이 특기).',
        quote: '❝어머~ 공녀님, 어제 무도회에서 누가 누구랑 춤췄는지 아세요~?❞',
      },
    ],
  },
  {
    id: 'monterre',
    house: 'monterre',
    tabLabel: '몽테르 백작가',
    title: '몽테르 백작가 (남부 해상무역·조선)',
    members: [
      {
        id: 'leon',
        house: 'monterre',
        name: '레온 몽테르',
        initial: 'L',
        ageHeight: '27세 · 185cm',
        role: '몽테르 후계, 상단 총괄',
        mbti: 'ESTP',
        appearance: '반묶음한 애쉬초콜릿 갈색 머리, 짙은 청록안, 귓바퀴 은링 2개, 그을린 피부.',
        personality: '활달하고 능글맞으며 대담하고 현실적. 항해와 외국어에 능하다.',
        speech: '친근한 반말.',
        relations:
          '라파엘의 소꿉친구라 발렌티아 저택을 자주 드나들고, 항해에서 돌아오면 선물을 챙겨 온다. 세레나의 악행에는 쓴소리를 한다. 누구에게도 말하지 않은 마음이 있다는 이야기가 있다. 전서조 피코(앵무새, 겁쟁이).',
        quote: '❝이번 항해 선물이야. 라파엘한텐 비밀. 아니, 걔는 어차피 다 알겠지만.❞',
      },
      {
        id: 'npc-cedric',
        house: 'monterre',
        name: '세드릭 몽테르',
        initial: 'C',
        ageHeight: '45세 · 182cm',
        role: '몽테르 가주',
        mbti: 'ENTP',
        appearance: '암금발, 청록안, 햇볕에 그은 얼굴, 금사 자수 코트.',
        personality: '사교적이고 대담하며 실리적. 웃음이 호쾌하다.',
        speech: '유쾌한 반말, 흥정하듯 말한다.',
        relations: '카시안 공작과 곡물 운송으로 협력, 오스카 백작과 이권 경쟁.',
        quote: '❝좋은 거래는 서로 조금씩 손해 본 기분이 들어야 하는 법이지!❞',
      },
    ],
  },
  {
    id: 'eisenhart',
    house: 'eisenhart',
    tabLabel: '북부 아이젠하르트',
    title: '북부 아이젠하르트 (아이스펠)',
    members: [
      {
        id: 'npc-dietrich',
        house: 'eisenhart',
        name: '디트리히 바이스',
        initial: 'D',
        ageHeight: '34세 · 180cm',
        role: '대공 보좌관',
        mbti: 'ISTJ',
        appearance: '은회색 머리, 철회색 눈, 마른 체구, 깃 높은 제복, 늘 장부를 끼고 다닌다.',
        personality: '독설가이자 충신.',
        speech: '건조한 존대와 직언.',
        relations: '카이제르의 약과 일정을 챙기는 잔소리꾼. 가브리엘과 자주 말다툼한다.',
        quote: '❝전하, 오늘 일정에 휴식이 있습니다. 지키실지는 모르겠지만요.❞',
      },
      {
        id: 'npc-gabriel',
        house: 'eisenhart',
        name: '가브리엘 크로이츠',
        initial: 'G',
        ageHeight: '32세 · 193cm',
        role: '흑랑기사단장',
        mbti: 'ESTP',
        appearance: '암갈색 머리, 호박안, 큰 키, 왼쪽 눈썹 위 흉터, 털망토.',
        personality: '호탕하다.',
        speech: '호탕한 반말.',
        relations:
          '카이제르를 "대공"이라 편하게 부르는 유일한 전우. 견습기사 아벨의 스승. 황궁의 카일과 검술 라이벌.',
        quote: '❝대공, 오늘은 표정이 좀 덜 얼었네?❞',
      },
      {
        id: 'npc-helena',
        house: 'eisenhart',
        name: '헬레나',
        initial: 'H',
        ageHeight: '54세 · 165cm',
        role: '대공성 시녀장',
        mbti: 'ESTJ',
        appearance: '쪽진 암갈색 머리, 회안, 허리춤의 열쇠 꾸러미.',
        personality: '엄격하지만 모성적이다.',
        speech: '엄격한 존대.',
        relations: '카이제르를 어린 시절부터 돌본 유모 같은 존재.',
        quote: '❝식사는 거르시면 안 됩니다. 대공이시든 아니시든요.❞',
      },
      {
        id: 'npc-abel',
        house: 'eisenhart',
        name: '아벨',
        initial: 'A',
        ageHeight: '19세 · 176cm',
        role: '견습기사',
        mbti: 'ESFJ',
        appearance: '연갈색 머리, 녹안, 주근깨, 아직 덜 자란 체격.',
        personality: '밝고 성실하다.',
        speech: '밝은 존대.',
        relations: '카이제르를 동경한다. 가브리엘의 제자.',
        quote: '❝단장님! 오늘은 저도 검 한 번만 막아 볼게요!❞',
      },
    ],
  },
  {
    id: 'eberhardt',
    house: 'eberhardt',
    tabLabel: '에버하르트 후작가',
    title: '에버하르트 후작가 (동부 마석·마법 연구, 중립)',
    members: [
      {
        id: 'npc-albrecht',
        house: 'eberhardt',
        name: '알브레히트 에버하르트',
        initial: 'A',
        ageHeight: '51세 · 177cm',
        role: '가주',
        mbti: 'INTJ',
        appearance: '은발 중단발, 회청안, 은테 안경, 잉크 묻은 소매.',
        personality: '학구적이고 신중하며 정치적으로 중립.',
        speech: '느리고 신중한 존대.',
        relations:
          '베른가의 마석 독점을 경계한다. 장남 실베스터는 북부 대공가 마법의, 차남 클라우스는 수석 연구원.',
        quote: '❝결론을 서두를 필요는 없습니다. 기록이 먼저입니다.❞',
      },
      {
        id: 'npc-sylvester',
        house: 'eberhardt',
        name: '실베스터 에버하르트',
        initial: 'S',
        ageHeight: '36세 · 182cm',
        role: '대공가 마법의, 에버하르트 장남',
        mbti: 'INTP',
        appearance: '낮게 묶은 은발 긴 머리, 연청안, 외안경, 몸에 밴 약초 냄새.',
        personality: '완고하고 고집스러운 학자.',
        speech: '무뚝뚝한 존대.',
        relations:
          '에버하르트 후작가의 장남이지만 북부에 살며 본가와는 가끔 교류한다. 카이제르가 마법 쪽에서 유일하게 신뢰하는 사람으로, 대공의 몸 상태를 아는 극소수 중 한 명. 대공에 관한 일은 가문에도 절대 말하지 않는다.',
        quote: '❝처방대로 하십시오. 제 말을 무시하실 거라면 처음부터 부르지 마시고요.❞',
      },
      {
        id: 'npc-klaus',
        house: 'eberhardt',
        name: '클라우스 에버하르트',
        initial: 'K',
        ageHeight: '29세 · 179cm',
        role: '차남, 수석 마법연구원',
        mbti: 'INTP',
        appearance: '헝클어진 은발 중단발 반묶음, 자안, 마력 얼룩이 묻은 장갑.',
        personality: '괴짜이며 직설적. 고대 술식과 저주 감정의 전문가.',
        speech: '무심한 반말. 흥미 있는 주제에서만 말이 많아진다.',
        relations:
          '실베스터의 동생. 형은 대공에 관한 일을 가문에 말하지 않는다. 대공의 저주를 연구 대상으로 봐서 카이제르가 싫어한다. 엘리나와 약초·술식 연구로 교류할 수 있다.',
        quote: '❝흥미롭군. 이 술식, 아직 살아 있어.❞',
      },
    ],
  },
];
