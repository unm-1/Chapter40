import { useState } from 'react';
import { ArrowRight, Check, Copy, Search } from 'lucide-react';
import type { ChapterId } from '../../data/lore';

type CommandId =
  | '/그레이'
  | '/전서조'
  | '/초대장'
  | '/재산'
  | '/신문'
  | '/소식'
  | '/마법상점';

const COMMAND_LIST: CommandId[] = [
  '/그레이',
  '/전서조',
  '/초대장',
  '/재산',
  '/신문',
  '/소식',
  '/마법상점',
];

function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.className = 'fixed opacity-0 pointer-events-none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function CommandPromptBar({ query }: { query: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(query);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="px-3.5 pt-4 pb-1">
      <div className="flex items-center gap-2 bg-[#fffdf8] border border-[#bba888] rounded-3xl pl-3.5 pr-2 py-1.5">
        <Search className="w-3.5 h-3.5 text-[#9b815b] shrink-0" aria-hidden="true" />
        <span className="flex-1 text-[#3d3328] text-[13px] leading-normal break-words py-1">
          {query}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`"${query}" 복사`}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-ui font-medium transition-colors shrink-0 cursor-pointer border ${
            copied
              ? 'bg-[#2a3b31] text-[#f5efe2] border-[#2a3b31]'
              : 'bg-[#f4ebd8] text-[#583d2f] border-[#ccb99a] hover:bg-[#e9dcc1]'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" />
              <span>복사됨</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>복사</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function OutputBox({ label, content }: { label: string; content: string }) {
  return (
    <div className="my-2.5 mb-3.5 border border-[#51483e] rounded-[7px] overflow-hidden bg-[#262421] text-[#eee7d8]">
      <div className="bg-[#39342e] text-[#cdbb9b] px-3.5 py-1.5 text-[11px] tracking-[0.06em] border-b border-[#51483e]">
        {label}
      </div>
      <pre className="m-0 px-3.5 py-3.5 whitespace-pre-wrap break-words font-code text-[12px] leading-[1.65] text-[#eee7d8] bg-[#262421]">
        {content}
      </pre>
    </div>
  );
}

interface CommandGuideSectionProps {
  onNavigate?: (chapter: ChapterId) => void;
}

export function CommandGuideSection({ onNavigate }: CommandGuideSectionProps) {
  const [activeCmd, setActiveCmd] = useState<CommandId>('/그레이');

  return (
    <section
      aria-label="단축어 사용 안내"
      className="max-w-[660px] mx-auto p-3.5 sm:p-4 bg-[#eee5d5] text-[#48372a] font-story rounded-2xl border border-[#cbb794]"
    >
      {/* Header */}
      <div className="text-center py-6 px-2 border-t-[3px] border-b-[3px] border-double border-[#ad9065]">
        <div className="text-[#947347] text-[11px] tracking-[0.22em]">
          CHAPTER 40 · READER&apos;S GUIDE
        </div>
        <h3 className="text-[24px] sm:text-[26px] font-bold text-[#583d2f] my-2">
          ❦ 단축어 사용 안내 ❦
        </h3>
        <p className="text-xs leading-[1.8] text-[#7e6a52]">
          검색창에 표시된 문구를 채팅창에 입력해 보세요.
          <br />
          아래는 연출 및 출력 형식의 예시입니다.
        </p>
      </div>

      {/* 7 Command Selector Chips */}
      <div
        role="tablist"
        aria-label="단축어 선택"
        className="flex flex-wrap items-center justify-center gap-1.5 mt-4 mb-1"
      >
        {COMMAND_LIST.map((cmd) => {
          const isActive = activeCmd === cmd;
          return (
            <button
              key={cmd}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCmd(cmd)}
              className={`px-3 py-1.5 rounded-lg text-xs font-ui font-semibold transition-all cursor-pointer border ${
                isActive
                  ? 'bg-[#51392b] text-[#fbf6eb] border-[#51392b] shadow-sm'
                  : 'bg-[#fbf6eb] text-[#583d2f] border-[#c4ae88] hover:bg-[#e9dcc2]'
              }`}
            >
              {cmd}
            </button>
          );
        })}
      </div>

      {/* COMMAND · 01 /그레이 */}
      {activeCmd === '/그레이' && (
        <article className="my-4 border border-[#b9a17a] bg-[#fbf6eb] rounded-[9px] overflow-hidden shadow-sm animate-page-in">
          <div className="px-4 py-3.5 border-b border-[#ccb99a] bg-[#ede2cd]">
            <div className="text-[10px] tracking-[0.16em] text-[#947347]">COMMAND · 01</div>
            <div className="text-xl font-bold text-[#51392b] my-1">/그레이</div>
            <p className="text-xs leading-[1.6] text-[#75634e]">
              내레이터 그레이에게 말을 걸거나 원작 소설의 인물·회차·사건을 물어봅니다. 직접 논평을 켜고 끌 수도 있습니다.
              <br />
              ※ 그레이의 목소리가 들리는 배역에서만 사용할 수 있습니다.
            </p>
          </div>

          <CommandPromptBar query="/그레이 루루는 정말 믿을 만한 새야?" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <p className="mb-3 text-sm leading-[1.85] text-[#4e4338] italic">
              그레이는 대답하기에 앞서, 창가에 놓인 은제 티스푼을 슬쩍 언급했다.
            </p>
            <p className="mb-3 text-sm leading-[1.85] text-[#6a4a32] italic">
              ❛자기야. 혈통은 훌륭하지. 가격도 훌륭했고. 다만 그 티스푼이 어제 어디에 있었는지 생각해 볼 필요가 있겠는데?❜
            </p>
            <p className="mb-3 text-sm leading-[1.85] text-[#4e4338] italic">
              물론 발렌티아 가문의 명예를 위해 그 질문에는 대답하지 않기로 했다.
            </p>
          </div>

          <CommandPromptBar query="/그레이 원작 6화에는 무슨 일이 있었어?" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <p className="mb-3 text-sm leading-[1.85] text-[#6a4a32] italic">
              ❛아, 여섯 번째 장. 우리 작가님께서 무도회장에 운명적인 만남을 준비해 두셨지.❜
            </p>
            <p className="mb-3 text-sm leading-[1.85] text-[#6a4a32] italic">
              ❛원작 6~10화는 무도회야. 루시안과 엘리나가 처음 만나는 대목이지. 물론 지금도 똑같이 일어난다는 보장은 없어. 자기가 이미 책장을 꽤 어질러 놓았거든.❜
            </p>
          </div>

          <CommandPromptBar query="/그레이 OFF" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <p className="mb-3 text-sm leading-[1.85] text-[#6a4a32] italic">
              ❛알겠어, 입 다물게. 대신 서술은 계속 내 몫이야.❜
            </p>
            <p className="mb-1 text-xs leading-[1.7] text-[#8a7458]">
              ※ OFF여도 그레이 시선의 서술은 유지되고, 직접 대화·논평만 멈춥니다. /그레이 ON으로 다시 켭니다.
            </p>
          </div>
        </article>
      )}

      {/* COMMAND · 02 /전서조 */}
      {activeCmd === '/전서조' && (
        <article className="my-4 border border-[#b9a17a] bg-[#fbf6eb] rounded-[9px] overflow-hidden shadow-sm animate-page-in">
          <div className="px-4 py-3.5 border-b border-[#ccb99a] bg-[#ede2cd]">
            <div className="text-[10px] tracking-[0.16em] text-[#947347]">COMMAND · 02</div>
            <div className="text-xl font-bold text-[#51392b] my-1">/전서조</div>
            <p className="text-xs leading-[1.6] text-[#75634e]">
              내 전서조로 쪽지를 보내면 잠시 전서조의 시점으로 배달 과정이 펼쳐집니다. 답신은 거리와 상대의 일정에 따라 나중에 도착합니다.
              <br />
              ※ 내 전서조가 있어야 보낼 수 있습니다.
            </p>
            {onNavigate && (
              <div className="mt-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('communication')}
                  className="inline-flex items-center gap-1 text-xs font-ui font-semibold text-[#583d2f] hover:text-[#8a6a38] underline underline-offset-4 cursor-pointer"
                >
                  <span>전서조 도감 보기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <CommandPromptBar query="/전서조 [루시안: 내일 오후에 차 한 잔 어떠세요?]" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <OutputBox label="전서조" content="🕊《내일 오후에 차 한 잔 어떠세요?》_S.V" />
            <p className="mb-3 text-sm leading-[1.85] text-[#4e4338] italic">
              ❦ 루루의 시점 · 황궁으로 향하는 길
            </p>
            <p className="mb-3 text-sm leading-[1.85] text-[#4e4338] italic">
              루루는 공작저의 지붕을 넘어 황궁으로 날아갔다. 얼마 지나지 않아 빵집의 따뜻한 굴뚝이 눈에 들어왔다. 순백의 매는 지붕 위에 내려앉았다.
            </p>
            <p className="mb-3 text-sm leading-[1.85] text-[#4e4338] italic">
              배달부에게도 점심시간은 필요했다. 고용주와 합의한 적은 없었지만.
            </p>
            <p className="mb-3 text-sm leading-[1.85] text-[#4e4338] italic">
              ❦ 발렌티아 공작저
            </p>
            <p className="mb-1 text-sm leading-[1.75] text-[#332b24]">
              <strong className="text-[#715039]">밀라｜</strong> ❝아가씨, 루루가 아직 돌아오지 않았습니다.❞
            </p>
          </div>
        </article>
      )}

      {/* COMMAND · 03 /초대장 */}
      {activeCmd === '/초대장' && (
        <article className="my-4 border border-[#b9a17a] bg-[#fbf6eb] rounded-[9px] overflow-hidden shadow-sm animate-page-in">
          <div className="px-4 py-3.5 border-b border-[#ccb99a] bg-[#ede2cd]">
            <div className="text-[10px] tracking-[0.16em] text-[#947347]">COMMAND · 03</div>
            <div className="text-xl font-bold text-[#51392b] my-1">/초대장</div>
            <p className="text-xs leading-[1.6] text-[#75634e]">
              지금 받을 수 있는 사교 행사 초대장 3~5장을 확인합니다. 날짜·신분·평판·인맥에 따라 달라지며, 참석 여부는 직접 정합니다.
            </p>
          </div>

          <CommandPromptBar query="/초대장" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <OutputBox
              label="초대장"
              content={`❦ 장미의 오후 ❦
주최 │ 세실리아 베른
일시 │ 728.01.20 / 14:00
장소 │ 베른 백작저 온실
복장 │ 파스텔 계열 사교복
참석 │ 중앙 귀족 영애들

겨울에도 피어나는 장미와 함께
귀하와 즐거운 오후를 보내고 싶습니다.

             세실리아 베른`}
            />
            <OutputBox
              label="초대장"
              content={`❦ 겨울의 실내 음악회 ❦
주최 │ 비비안 몽테르
일시 │ 728.01.22 / 18:00
장소 │ 몽테르 수도 별저
복장 │ 이브닝드레스·정장
참석 │ 레온, 리디아, 초청 귀족

바다 건너온 선율을 함께 감상하는
뜻깊은 저녁에 귀하를 초대합니다.

             비비안 몽테르`}
            />
            <OutputBox
              label="초대장"
              content={`❦ 황후의 자선 바자회 ❦
주최 │ 아델라이드 황후
일시 │ 728.01.25 / 11:00
장소 │ 황궁 동관 회랑
복장 │ 단정한 사교복
참석 │ 황족 및 초청 귀족

어린이와 빈민을 돕기 위한 자리에
귀하께서도 함께해 주시길 바랍니다.

             황실 의전관리국`}
            />
          </div>
        </article>
      )}

      {/* COMMAND · 04 /재산 */}
      {activeCmd === '/재산' && (
        <article className="my-4 border border-[#b9a17a] bg-[#fbf6eb] rounded-[9px] overflow-hidden shadow-sm animate-page-in">
          <div className="px-4 py-3.5 border-b border-[#ccb99a] bg-[#ede2cd]">
            <div className="text-[10px] tracking-[0.16em] text-[#947347]">COMMAND · 04</div>
            <div className="text-xl font-bold text-[#51392b] my-1">/재산</div>
            <p className="text-xs leading-[1.6] text-[#75634e]">
              나 또는 지정한 인물의 자산과 최근 거래 5건을 확인합니다. 개인 재산과 가문 재산은 구분되며, 모르는 금액은 [미상]으로 표시됩니다.
            </p>
          </div>

          <CommandPromptBar query="/재산 라파엘" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <OutputBox
              label="자산장부"
              content={`❦ 라파엘 발렌티아의 자산 장부 ❦
━━━━━━━━━━
💰 현금: 120금화 90은화
🏦 예치금: 1,800금화
💎 자산: 개인 서재·승용마·장신구
📈 정기수입: 월 30금화
📉 고정지출: 월 5금화
📜 채무: 없음
━━━━━━━━━━
[최근 거래]
01.12│개인 영지 관리 수당
금액│+30금화
결제│발렌티아 가문

01.13│서점·경제학 서적
금액│−1금화 20은화
결제│라파엘

01.14│마구점·승마용품
금액│−3금화 50은화
결제│라파엘

01.16│찻집·다과
금액│−40은화
결제│라파엘

01.17│보석상·선물용 브로치
금액│−4금화
결제│라파엘
━━━━━━━━━━
현재잔액: 120금화 90은화`}
            />
          </div>
        </article>
      )}

      {/* COMMAND · 05 /신문 */}
      {activeCmd === '/신문' && (
        <article className="my-4 border border-[#b9a17a] bg-[#fbf6eb] rounded-[9px] overflow-hidden shadow-sm animate-page-in">
          <div className="px-4 py-3.5 border-b border-[#ccb99a] bg-[#ede2cd]">
            <div className="text-[10px] tracking-[0.16em] text-[#947347]">COMMAND · 05</div>
            <div className="text-xl font-bold text-[#51392b] my-1">/신문</div>
            <p className="text-xs leading-[1.6] text-[#75634e]">
              제국의 정치·경제·사교와 구인, 경매, 신전 등 공개된 소식 5~7건을 읽습니다. 오보나 편향된 기사가 섞일 수 있습니다.
            </p>
          </div>

          <CommandPromptBar query="/신문" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <OutputBox
              label="신문"
              content={`♜ ARDEN DAILY ♜
황력 728.01.18
━━━━━━━━━━
【정치】 황태자 탄신 연회 성료
황궁에서 열린 탄신 연회에 각지의 귀족과 사절이 참석했다.
【경제】 남부 항구에 수입 직물 입고
몽테르 상단의 선박이 벨로아산 직물과 향신료를 들여왔다.
【지역】 북부 광산서 은청색 마석 발견
소량 채굴된 광석은 정밀 감정을 앞두고 있다.
━━━━━━━━━━
◇ 구인·의뢰 ◇
마법 연구 보조원 모집
조건: 기초 마법학·문헌 독해
보수: 월 80은화
문의: 황립마법연구원
◇ 상점·경매 ◇
외국산 오르골 / 시작가 8금화
장소: 에델하임 중앙 경매장
◇ 신전·문화 ◇
겨울 무료 진료 및 구호 행사
01.20 / 10:00 / 수도 대신전 앞
━━━━━━━━━━`}
            />
          </div>
        </article>
      )}

      {/* COMMAND · 06 /소식 */}
      {activeCmd === '/소식' && (
        <article className="my-4 border border-[#b9a17a] bg-[#fbf6eb] rounded-[9px] overflow-hidden shadow-sm animate-page-in">
          <div className="px-4 py-3.5 border-b border-[#ccb99a] bg-[#ede2cd]">
            <div className="text-[10px] tracking-[0.16em] text-[#947347]">COMMAND · 06</div>
            <div className="text-xl font-bold text-[#51392b] my-1">/소식</div>
            <p className="text-xs leading-[1.6] text-[#75634e]">
              사교계, 시장, 영지, 신전에서 떠도는 소문 5~7건을 듣습니다. 사실·과장·오해·거짓이 섞여 있습니다.
            </p>
          </div>

          <CommandPromptBar query="/소식" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <OutputBox
              label="소문"
              content={`❦ 속삭이는 이야기들 ❦
━━━━━━━━━━
🥂 사교계
“요즘은 은빛 자수가 들어간 장갑이 유행이라더군요.” 출처│드레스 상점의 재봉사
🧺 시장거리
“항구 상단에서 외국어에 능한 직원을 찾는다던데.” 출처│시장 상인
⚒ 영지·광산
“북부 광부가 밤에 빛나는 돌을 주웠대요.” 출처│수도에 도착한 운송업자
🕯 신전
“젊은 신관이 길 잃은 아이들을 위한 야간 교실을 연답니다.” 출처│신전 방문객
🗝 은밀한 이야기
“어느 귀족이 익명으로 고대 지도 한 장을 사들였다네요.” 출처│경매장 직원의 전언
━━━━━━━━━━`}
            />
          </div>
        </article>
      )}

      {/* COMMAND · 07 /마법상점 */}
      {activeCmd === '/마법상점' && (
        <article className="my-4 border border-[#b9a17a] bg-[#fbf6eb] rounded-[9px] overflow-hidden shadow-sm animate-page-in">
          <div className="px-4 py-3.5 border-b border-[#ccb99a] bg-[#ede2cd]">
            <div className="text-[10px] tracking-[0.16em] text-[#947347]">COMMAND · 07</div>
            <div className="text-xl font-bold text-[#51392b] my-1">/마법상점</div>
            <p className="text-xs leading-[1.6] text-[#75634e]">
              오늘의 입고품 5종을 확인합니다. 등급은 ⚪보통 · 🟢고급 · 🔵희귀 · 🟣극희귀 · ❔미감정. 가품이나 과장 광고에 주의하세요. 숨은 효과는 사용하거나 감정한 뒤에 드러납니다.
            </p>
          </div>

          <CommandPromptBar query="/마법상점" />
          <div className="px-4 pt-3 pb-4">
            <div className="text-[10px] tracking-[0.12em] text-[#a08762] mb-3">
              ❦ OUTPUT EXAMPLE · 출력 예시
            </div>
            <OutputBox
              label="마법상점"
              content={`✦ MYSTIC EMPORIUM ✦
황력 728.01.18
━━━━━━━━━━
① ⚪ 온기를 품은 찻잔
설명│차의 온도를 따뜻하게 유지합니다.
가격│3금화
재고│8개
특이사항│마석 교체 필요

② 🟢 사랑의 묘약
설명│운명의 사랑을 불러온다는 전설의 묘약!
가격│2금화
재고│3병
특이사항│제조자 및 효능 미확인

③ 🔵 설원의 푸른 마석
설명│빙결 마법 효율을 보조합니다.
가격│35금화
재고│1개
특이사항│감정서 포함

④ ⚪ 길잡이 나침반
설명│가까운 도로의 방향을 가리킵니다.
가격│8금화
재고│4개
특이사항│마력 교란 지역 사용 불가

⑤ ❔ 주인 없는 은반지
설명│오래된 상자에서 발견된 물건입니다.
가격│5금화
재고│1개
특이사항│밤에 미약하게 발광
━━━━━━━━━━
💰 소지금: 미상
✧ 상인의 한마디:
“묘약은요, 환불이 어렵습니다.”`}
            />
          </div>
        </article>
      )}

      {/* Footer Notes */}
      <div className="text-center border-t border-[#bca47c] mt-6 pt-4 px-2 text-[11px] leading-[1.75] text-[#806b51]">
        ❦ MR. GREY&apos;S NOTES ❦
        <br />
        /초대장 · /재산 · /신문 · /소식 · /마법상점은 1턴 동안 이야기를 멈추고 결과만 보여 줍니다. 등장인물은 이 내용을 알지 못합니다.
        <br />
        화폐: 1금화 = 100은화 = 10,000동화. 마도구는 1~50금화.
        <br />
        예시의 사건·가격·재산·일정은 실제 플레이에 따라 달라집니다.
        <br />
        일부 화면은 본문만 발췌한 것으로, 실제 RP에서는 헤더와 상태창이 유지됩니다.
      </div>
    </section>
  );
}
